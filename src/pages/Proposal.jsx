import { useState, useRef, useEffect, useCallback } from 'react'
import { createPortal } from 'react-dom'
import { useNavigate } from 'react-router-dom'
import confetti from 'canvas-confetti'
import RomanticLayout from '../components/RomanticLayout'
import './Proposal.css'

const ROMANTIC_LINES = [
  "You're the one my heart was always looking for.",
  "Every moment with you feels like a love story.",
  "You make my world bloom like spring.",
  "I fall for you more every single day.",
  "With you, forever doesn't feel long enough.",
  "You're the answer to every love song.",
  "My favorite place is wherever you are.",
  "You're the dream I never want to wake up from.",
]

const ESCAPE_RADIUS = 180
const RUN_SPEED = 26
const BUTTON_MARGIN = 50

export default function Proposal() {
  const navigate = useNavigate()
  const [noButtonCenter, setNoButtonCenter] = useState(() => ({ x: 0, y: 0 }))
  const [romanticIndex, setRomanticIndex] = useState(0)
  const mouseRef = useRef({ x: 0, y: 0 })
  const noPosRef = useRef({ x: 0, y: 0 })
  const rafRef = useRef(null)
  const noButtonSlotRef = useRef(null)
  const hasInitialPosition = useRef(false)

  // Set initial No position to align with the placeholder (next to Yes)
  useEffect(() => {
    let cancelled = false
    const measure = () => {
      if (cancelled || !noButtonSlotRef.current || hasInitialPosition.current) return
      const rect = noButtonSlotRef.current.getBoundingClientRect()
      const x = rect.left + rect.width / 2
      const y = rect.top + rect.height / 2
      noPosRef.current = { x, y }
      setNoButtonCenter({ x, y })
      hasInitialPosition.current = true
    }
    const id = requestAnimationFrame(() => requestAnimationFrame(measure))
    return () => {
      cancelled = true
      cancelAnimationFrame(id)
    }
  }, [])

  useEffect(() => {
    const id = setInterval(() => {
      setRomanticIndex((i) => (i + 1) % ROMANTIC_LINES.length)
    }, 4000)
    return () => clearInterval(id)
  }, [])

  useEffect(() => {
    const handleMove = (e) => {
      const x = e.clientX ?? e.touches?.[0]?.clientX ?? 0
      const y = e.clientY ?? e.touches?.[0]?.clientY ?? 0
      mouseRef.current = { x, y }
    }
    const handleTouch = (e) => {
      if (e.touches.length > 0) {
        mouseRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY }
      }
    }
    window.addEventListener('pointermove', handleMove)
    window.addEventListener('touchmove', handleTouch, { passive: true })
    return () => {
      window.removeEventListener('pointermove', handleMove)
      window.removeEventListener('touchmove', handleTouch)
    }
  }, [])

  useEffect(() => {
    function tick() {
      const mx = mouseRef.current.x
      const my = mouseRef.current.y
      const pos = noPosRef.current
      const dx = pos.x - mx
      const dy = pos.y - my
      const dist = Math.hypot(dx, dy)
      if (dist < ESCAPE_RADIUS && dist > 0) {
        const len = Math.hypot(dx, dy) || 1
        const ux = dx / len
        const uy = dy / len
        const strength = 1 - dist / ESCAPE_RADIUS
        const speed = RUN_SPEED * strength
        let newX = pos.x + ux * speed
        let newY = pos.y + uy * speed
        const w = window.innerWidth
        const h = window.innerHeight
        newX = Math.max(BUTTON_MARGIN, Math.min(w - BUTTON_MARGIN, newX))
        newY = Math.max(BUTTON_MARGIN, Math.min(h - BUTTON_MARGIN, newY))
        noPosRef.current = { x: newX, y: newY }
        setNoButtonCenter({ x: newX, y: newY })
      }
      rafRef.current = requestAnimationFrame(tick)
    }
    rafRef.current = requestAnimationFrame(tick)
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [])

  const handleYes = useCallback(() => {
    const duration = 3000
    const end = Date.now() + duration
    const colors = ['#ff6b9d', '#c44569', '#f8b4c4', '#ffa8c5']
    const frame = () => {
      confetti({
        particleCount: 3,
        angle: 60,
        spread: 55,
        origin: { x: 0.3, y: 0.8 },
        colors,
      })
      confetti({
        particleCount: 3,
        angle: 120,
        spread: 55,
        origin: { x: 0.7, y: 0.8 },
        colors,
      })
      if (Date.now() < end) requestAnimationFrame(frame)
    }
    frame()
    setTimeout(() => {
      confetti({
        particleCount: 80,
        spread: 100,
        origin: { y: 0.6 },
        colors,
      })
    }, 400)
    setTimeout(() => navigate('/forever', { replace: true }), 1200)
  }, [navigate])

  return (
    <RomanticLayout className="proposal-layout">
      <div className="proposal-content">
        <h1 className="question">Will you be my Valentine?</h1>
        <p className={`romantic-line ${romanticIndex ? 'fade' : ''}`} key={romanticIndex}>
          {ROMANTIC_LINES[romanticIndex]}
        </p>
        <div className="buttons-wrap">
          <button type="button" className="btn btn-yes" onClick={handleYes}>
            Yes, always
          </button>
          <div
            ref={noButtonSlotRef}
            className="btn btn-no no-button-placeholder"
            aria-hidden
          >
            No
          </div>
          {noButtonCenter.x > 0 && noButtonCenter.y > 0 && createPortal(
            <button
              type="button"
              className="btn btn-no"
              style={{
                left: noButtonCenter.x,
                top: noButtonCenter.y,
                transform: 'translate(-50%, -50%)',
              }}
            >
              No
            </button>,
            document.body
          )}
        </div>
        <p className="hint">(Try clicking No… I dare you.)</p>
      </div>
    </RomanticLayout>
  )
}
