import { Link } from 'react-router-dom'
import RomanticLayout from '../components/RomanticLayout'
import './Memories.css'

const MOMENTS = [
  { title: 'Every morning with you', line: '...is a reason to wake up with a smile.' },
  { title: 'Every laugh we share', line: '...becomes a memory I keep forever.' },
  { title: 'Every quiet moment', line: '...feels like the calm I never knew I needed.' },
  { title: 'Every adventure ahead', line: '...I want to take with you by my side.' },
]

export default function Memories() {
  return (
    <RomanticLayout>
      <div className="memories-content">
        <p className="memories-intro">Our story so far</p>
        <h2 className="memories-title">Little moments, big feelings</h2>
        <div className="moments-list">
          {MOMENTS.map((moment, i) => (
            <div key={i} className="moment-card" style={{ animationDelay: `${i * 0.1}s` }}>
              <span className="moment-title">{moment.title}</span>
              <span className="moment-line">{moment.line}</span>
            </div>
          ))}
        </div>
        <p className="memories-closing">And the best chapters are still unwritten.</p>
        <Link to="/proposal" className="btn-romantic btn-next">
          I have a question for you
        </Link>
      </div>
    </RomanticLayout>
  )
}
