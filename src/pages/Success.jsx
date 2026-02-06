import { Link } from 'react-router-dom'
import RomanticLayout from '../components/RomanticLayout'
import './Success.css'

const QUOTES = [
  '"The best thing to hold onto in life is each other."',
  '"You are my today and all of my tomorrows."',
  '"I choose you. And I\'ll choose you over and over."',
]

export default function Success() {
  const quote = QUOTES[Math.floor(Math.random() * QUOTES.length)]

  return (
    <RomanticLayout showProgress={false}>
      <div className="success-content">
        <p className="success-badge">You said yes</p>
        <h1 className="success-title">I knew you would</h1>
        <p className="success-sub">You just made my whole world brighter.</p>
        <p className="success-quote">{quote}</p>
        <span className="heart-big" aria-hidden>💕</span>
        <p className="success-forever">Here&apos;s to forever with you.</p>
        <Link to="/" className="btn-romantic btn-replay">
          Start over
        </Link>
      </div>
    </RomanticLayout>
  )
}
