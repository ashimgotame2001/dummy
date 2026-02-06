import { Link } from 'react-router-dom'
import RomanticLayout from '../components/RomanticLayout'
import './LoveLetter.css'

const REASONS = [
  "The way you look at me makes me feel like I'm the only person in the room.",
  "Your laugh is my favorite sound in the world.",
  "You make ordinary days feel extraordinary.",
  "I love how you care about the little things that matter to me.",
  "With you, I feel at home no matter where we are.",
  "You believe in me even when I doubt myself.",
  "Every moment with you is a gift I never take for granted.",
  "You're the kind of beautiful that doesn't fade—inside and out.",
]

export default function LoveLetter() {
  return (
    <RomanticLayout>
      <div className="letter-content">
        <p className="letter-intro">A little note for you</p>
        <h2 className="letter-title">Reasons you have my heart</h2>
        <ul className="reasons-list">
          {REASONS.map((reason, i) => (
            <li key={i} className="reason-item" style={{ animationDelay: `${i * 0.08}s` }}>
              <span className="reason-heart" aria-hidden>♥</span>
              {reason}
            </li>
          ))}
        </ul>
        <p className="letter-ps">...and so many more that I could never fit on one page.</p>
        <Link to="/memories" className="btn-romantic btn-next">
          Continue our story
        </Link>
      </div>
    </RomanticLayout>
  )
}
