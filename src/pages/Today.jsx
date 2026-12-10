import { Link } from 'react-router-dom'
import { loadContent, lessonMeta } from '../content/loadContent.js'
import { useProgress } from '../progress/ProgressContext.jsx'
import { nextLesson, unitMastery } from '../progress/mastery.js'
import MasteryLabel from '../components/MasteryLabel.jsx'
import { localDateString } from '../lib/dates.js'
import { describeItem, nextDueDate, todaysQueueFor } from '../progress/reviewQueue.js'
import Button from '../components/Button.jsx'
import './Today.css'

const lessonUrl = (lesson) => `/learn/${lesson.unitId}/${lesson.slug}`
const two = (n) => String(n).padStart(2, '0')

function greeting(hour) {
  if (hour < 12) return 'Good morning'
  if (hour < 18) return 'Good afternoon'
  return 'Good evening'
}

// The first sentences of "Why this matters", as plain text, for the continue card.
function teaser(lesson) {
  const text = (lesson.sections?.['Why this matters'] || '')
    .split(/\n\s*\n/)[0]
    .replace(/[`*_]/g, '')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/\s+/g, ' ')
    .trim()
  if (text.length <= 220) return text
  const cut = text.slice(0, 220)
  const end = cut.lastIndexOf('. ')
  return end > 80 ? cut.slice(0, end + 1) : `${cut.slice(0, cut.lastIndexOf(' '))}…`
}

export default function Today() {
  const content = loadContent()
  const { progress } = useProgress()
  const name = progress.settings.name?.trim()
  const current = nextLesson(content, progress)
  const now = new Date()
  const today = localDateString()
  const dateLabel = now.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })
  const hello = `${greeting(now.getHours())}${name ? `, ${name}` : ''}.`

  // Lessons finished today plus 1 minute per review done today.
  const minutesToday =
    content
      .allLessons()
      .filter((l) => progress.lessons[l.id]?.completedOn === today)
      .reduce((sum, l) => sum + (l.minutes || 0), 0) + (progress.reviewLog?.[today] || 0)

  const queue = todaysQueueFor(progress, today, content).items.map(([id]) => describeItem(id, content))
  const reviewMinutes = queue.reduce((sum, d) => sum + (d.kind === 'problem' ? 5 : 1), 0)
  const reviewFrom = [...new Set(queue.map((d) => d.lesson.title))]
  const nextReview = nextDueDate(progress, today)

  const isSaturday = now.getDay() === 6
  const goal = (isSaturday ? progress.settings.goalSaturday : progress.settings.goalWeekday) || 60
  const goalPercent = Math.min(100, Math.round((minutesToday / goal) * 100))

  const reviewsCard = (
    <section className="today-card review-card" aria-labelledby="reviews-heading">
      <p className="label">Review</p>
      <h2 id="reviews-heading" className="review-heading">
        {queue.length > 0 ? (
          <>
            <span className="review-number">{queue.length}</span>{' '}
            <span className="review-words">review{queue.length === 1 ? '' : 's'} due</span>
          </>
        ) : (
          'No reviews today'
        )}
      </h2>
      {queue.length > 0 ? (
        <>
          <p className="card-text">
            Cards and problems from {reviewFrom.slice(0, 3).join(', ')}
            {reviewFrom.length > 3 && ` and ${reviewFrom.length - 3} more`}. About {reviewMinutes} minute
            {reviewMinutes === 1 ? '' : 's'}.
          </p>
          <Button variant="review" to="/review" className="card-button">
            Start review
          </Button>
        </>
      ) : (
        <p className="card-text">
          {nextReview ? `Next review: ${nextReview}.` : 'Finished lessons come back here for review.'}
        </p>
      )}
    </section>
  )

  const header = (
    <div className="today-hello">
      <p className="label">{dateLabel}</p>
      <h1>
        {hello} <span className="hello-sub">{current ? 'Pick up where you stopped.' : 'You finished every unit.'}</span>
      </h1>
    </div>
  )

  if (!current) {
    return (
      <main className="page today">
        {header}
        <div className="today-row">
          <section className="today-card continue-card">
            <p className="card-text">You finished every unit in this version.</p>
            <Button to="/problems" className="card-button">
              Practice more problems
            </Button>
          </section>
          {reviewsCard}
        </div>
      </main>
    )
  }

  const unitIndex = content.units.findIndex((u) => u.id === current.unitId)
  const unit = content.units[unitIndex]
  const position = unit.lessons.indexOf(current) + 1
  const doneInUnit = unit.lessons.filter((l) => progress.lessons[l.id]?.completed).length
  const unitPercent = Math.round((doneInUnit / unit.lessons.length) * 100)
  const warmUp = current.practice.practice.find((item) => item.type === 'predict')

  return (
    <main className="page today">
      {header}

      <div className="today-row">
        <section className="today-card continue-card" aria-labelledby="continue-heading">
          <p className="label">
            Unit {unitIndex} · {unit.title} · Lesson {position} of {unit.lessons.length}
          </p>
          <h2 id="continue-heading" className="continue-title">
            {current.title}
          </h2>
          <p className="continue-teaser">{teaser(current)}</p>
          <div className="bar-block">
            <div className="bar-labels">
              <span>
                {doneInUnit} of {unit.lessons.length} lessons done in this unit
              </span>
              <span>about {current.minutes} min</span>
            </div>
            <div
              className="bar"
              role="img"
              aria-label={`Unit progress: ${doneInUnit} of ${unit.lessons.length} lessons`}
            >
              <div className="bar-fill" style={{ width: `${unitPercent}%` }} />
            </div>
          </div>
          <div className="continue-actions">
            <Button to={lessonUrl(current)}>Continue lesson</Button>
            <Link to={`/roadmap#unit-${unit.id}`} className="quiet-link">
              Unit outline
            </Link>
          </div>
        </section>

        {reviewsCard}
      </div>

      <div className="today-row today-lower">
        <section className="today-path" aria-labelledby="path-heading">
          <div className="path-head">
            <h2 id="path-heading">Your path</h2>
            <Link to="/roadmap">Open roadmap</Link>
          </div>
          <ol className="unit-list" aria-label="Your path">
            {content.units.map((u, i) => {
              const done = u.lessons.filter((l) => progress.lessons[l.id]?.completed).length
              const metas = Object.fromEntries(u.lessons.map((l) => [l.id, lessonMeta(l)]))
              const level = unitMastery(
                u.lessons.map((l) => l.id),
                progress,
                metas,
              )
              const here = u.id === unit.id
              return (
                <li
                  key={u.id}
                  className={`unit-row${here ? ' unit-here' : ''}${done === 0 && !here ? ' unit-later' : ''}`}
                >
                  <span className="unit-num">{two(i)}</span>
                  <span className="unit-name">
                    <Link to={`/roadmap#unit-${u.id}`}>{u.title}</Link>
                    {here && <span className="unit-note"> · you are here</span>}
                  </span>
                  <span className="unit-count">
                    {done} of {u.lessons.length} lessons
                  </span>
                  <MasteryLabel level={level} />
                </li>
              )
            })}
          </ol>
        </section>

        <aside className="today-side">
          <section className="today-card" aria-labelledby="goal-heading">
            <h2 id="goal-heading" className="label">
              Today's goal
            </h2>
            <p className="goal-number">
              {minutesToday} <span className="goal-of">of {goal} minutes</span>
            </p>
            <div className="bar" role="img" aria-label={`Today's goal: ${minutesToday} of ${goal} minutes`}>
              <div className="bar-fill" style={{ width: `${goalPercent}%` }} />
            </div>
            <p className="card-text">
              Finishing “{current.title}” adds about {current.minutes} minutes.
            </p>
          </section>

          {warmUp && (
            <section className="today-card" aria-labelledby="warmup-heading">
              <h2 id="warmup-heading" className="label">
                Code you'll see today
              </h2>
              <pre className="warmup-code">
                <code>{warmUp.code.replace(/\n$/, '')}</code>
              </pre>
              <p className="card-text">
                What does it print? <Link to={`${lessonUrl(current)}#practice`}>Answer it in the lesson</Link>.
              </p>
            </section>
          )}
        </aside>
      </div>
    </main>
  )
}
