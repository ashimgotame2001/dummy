import { Link } from 'react-router-dom'
import RomanticLayout from '../components/RomanticLayout'
import './Welcome.css'

export default function Welcome() {
  return (
    <RomanticLayout className="welcome-layout">
      <div className="welcome-content">
        <p className="welcome-tagline">Something special is waiting for you</p>
        <h1 className="welcome-title">For my one and only</h1>
        <p className="welcome-sub">
          I made this little journey just for you.
          <br />
          Will you walk through it with me?
        </p>
        <Link to="/letter" className="btn-romantic btn-welcome">
          Open my heart
        </Link>
      </div>
    </RomanticLayout>
  )
}
