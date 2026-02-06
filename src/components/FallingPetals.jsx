import './FallingPetals.css'

const PETALS = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  left: `${5 + (i * 5.5) % 90}%`,
  delay: `${(i * 0.8) % 12}s`,
  duration: `${14 + (i % 5)}s`,
  size: 6 + (i % 4),
  opacity: 0.15 + (i % 4) * 0.08,
  rotate: (i % 3) * 120,
}))

export default function FallingPetals() {
  return (
    <div className="falling-petals" aria-hidden>
      {PETALS.map((p) => (
        <span
          key={p.id}
          className="petal"
          style={{
            left: p.left,
            animationDelay: p.delay,
            animationDuration: p.duration,
            width: p.size,
            height: p.size * 1.4,
            '--petal-opacity': p.opacity,
            transform: `rotate(${p.rotate}deg)`,
          }}
        />
      ))}
    </div>
  )
}
