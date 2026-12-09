import { MASTERY_LABELS } from '../progress/mastery.js'
import './practice.css'

const ICONS = {
  new: <circle cx="12" cy="12" r="8" />,
  learning: <path d="M4 12h16M12 4v16" />,
  practicing: <path d="M4 18l6-6 4 4 6-8" />,
  proficient: <path d="M5 12l5 5 9-10" />,
  mastered: <path d="M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6-5.4-3-5.4 3 1.2-6L3.3 9.3l6.1-.7z" />,
}

// A mastery level, always written in words (the color is extra).
export default function MasteryLabel({ level }) {
  return (
    <span className={`mastery mastery-${level}`} data-testid="mastery-label">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
        {ICONS[level]}
      </svg>
      {MASTERY_LABELS[level]}
    </span>
  )
}
