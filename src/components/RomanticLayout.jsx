import { Link, useLocation } from 'react-router-dom'
import FallingPetals from './FallingPetals'
import './RomanticLayout.css'

const PAGES = [
  { path: '/', label: 'Start' },
  { path: '/letter', label: 'Letter' },
  { path: '/memories', label: 'Memories' },
  { path: '/proposal', label: 'Question' },
]

export default function RomanticLayout({ children, className = '', showProgress = true }) {
  const location = useLocation()
  const isSuccess = location.pathname === '/forever'

  return (
    <div className={`romantic-layout ${className} ${isSuccess ? 'success-page' : ''}`}>
      <div className="romantic-bg" aria-hidden />
      <FallingPetals />
      {showProgress && !isSuccess && (
        <nav className="romantic-progress" aria-label="Story progress">
          {PAGES.map(({ path, label }) => (
            <Link
              key={path}
              to={path}
              className={`progress-dot ${location.pathname === path ? 'active' : ''}`}
              title={label}
              aria-current={location.pathname === path ? 'page' : undefined}
            >
              <span className="sr-only">{label}</span>
            </Link>
          ))}
        </nav>
      )}
      <main className="romantic-main">{children}</main>
    </div>
  )
}
