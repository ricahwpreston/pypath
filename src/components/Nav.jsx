import { useEffect } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { applyTheme } from '../theme/theme.js'
import { useProgress } from '../progress/ProgressContext.jsx'
import { loadContent } from '../content/loadContent.js'
import { todaysQueueFor } from '../progress/reviewQueue.js'
import { addDays, localDateString } from '../lib/dates.js'
import './Nav.css'

const LINKS = [
  { to: '/', label: 'Today', end: true },
  { to: '/roadmap', label: 'Roadmap' },
  { to: '/problems', label: 'Problems' },
  { to: '/review', label: 'Review' },
  { to: '/settings', label: 'Settings' },
]

export default function Nav() {
  const { progress, update } = useProgress()
  const theme = progress.settings.theme === 'light' ? 'light' : 'dark'
  const setTheme = (value) => update((p) => ({ ...p, settings: { ...p.settings, theme: value } }))

  useEffect(() => {
    applyTheme(theme)
  }, [theme])

  const next = theme === 'dark' ? 'light' : 'dark'
  const today = localDateString()
  const dueCount = todaysQueueFor(progress, today, loadContent()).items.length
  // A streak is alive if you studied today or yesterday.
  const { last, count } = progress.streak
  const streak = last === today || (last && addDays(last, 1) === today) ? count : 0

  return (
    <header className="site-header">
      <div className="site-header-inner">
        <Link to="/" className="logo">
          <span className="logo-mark" aria-hidden="true">
            py
          </span>
          PyPath
        </Link>
        <nav aria-label="Main" className="main-nav">
          {LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className="nav-link"
              aria-label={link.to === '/review' && dueCount > 0 ? `Review, ${dueCount} due` : undefined}
            >
              {link.label}
              {link.to === '/review' && dueCount > 0 && (
                <span className="nav-count" aria-hidden="true">
                  {dueCount}
                </span>
              )}
            </NavLink>
          ))}
        </nav>
        <div className="nav-end">
          {streak > 0 && <span className="nav-streak">{streak}-day streak</span>}
          <button
            type="button"
            className="theme-toggle"
            aria-label={`Switch to ${next} theme`}
            onClick={() => setTheme(next)}
          >
            {theme === 'dark' ? (
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
              </svg>
            ) : (
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
              </svg>
            )}
          </button>
        </div>
      </div>
    </header>
  )
}
