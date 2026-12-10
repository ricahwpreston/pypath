import { Link } from 'react-router-dom'
import { loadContent, lessonMeta } from '../content/loadContent.js'
import { useProgress } from '../progress/ProgressContext.jsx'
import { lessonMastery, nextLesson, MASTERY_LABELS } from '../progress/mastery.js'
import { localDateString, addDays } from '../lib/dates.js'
import { describeItem, nextDueDate, todaysQueueFor } from '../progress/reviewQueue.js'
import Button from '../components/Button.jsx'
import './Today.css'

const lessonUrl = (lesson) => `/learn/${lesson.unitId}/${lesson.slug}`

function CheckIcon() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
      <path d="M5 12l5 5 9-10" />
    </svg>
  )
}

export default function Today() {
  const content = loadContent()
  const { progress } = useProgress()
  const name = progress.settings.name?.trim() || 'there'
  const current = nextLesson(content, progress)
  const today = localDateString()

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

  const reviewsCard = (
    <section className="side-card" aria-labelledby="reviews-heading">
      <h2 id="reviews-heading">{queue.length > 0 ? `${queue.length} review${queue.length === 1 ? '' : 's'} due` : 'No reviews today'}</h2>
      {queue.length > 0 ? (
        <>
          <p className="side-note">
            From {reviewFrom.slice(0, 3).join(', ')}
            {reviewFrom.length > 3 && ` and ${reviewFrom.length - 3} more`}. About {reviewMinutes} minute
            {reviewMinutes === 1 ? '' : 's'}.
          </p>
          <Button variant="review" to="/review" className="side-button">
            Start review
          </Button>
        </>
      ) : (
        <p className="side-note">{nextReview ? `Next review: ${nextReview}.` : 'Finished lessons come back here for review.'}</p>
      )}
    </section>
  )
  const isSaturday = new Date().getDay() === 6
  const goal = (isSaturday ? progress.settings.goalSaturday : progress.settings.goalWeekday) || 60
  const goalPercent = Math.min(100, Math.round((minutesToday / goal) * 100))

  // A streak is alive if you studied today or yesterday.
  const { last, count } = progress.streak
  const streak = last === today || (last && addDays(last, 1) === today) ? count : 0

  if (!current) {
    return (
      <main className="page today">
        <div className="today-header">
          <h1>Hi {name}!</h1>
          <p>You finished every unit in this version.</p>
          <Button to="/problems">Practice more problems</Button>
        </div>
        <div className="today-done-side">{reviewsCard}</div>
      </main>
    )
  }

  const unitIndex = content.units.findIndex((u) => u.id === current.unitId)
  const unit = content.units[unitIndex]
  const position = unit.lessons.indexOf(current) + 1
  const warmUp = current.practice.practice.find((item) => item.type === 'predict')

  return (
    <main className="page today">
      <div className="today-columns">
        <section className="today-main" aria-label="Your path">
          <div className="today-header">
            <p className="today-unit">
              Unit {unitIndex} · {unit.title}
            </p>
            <h1>
              Hi {name}, you're on lesson {position} of {unit.lessons.length}
            </h1>
          </div>

          <ol className="path" aria-label={`Unit ${unitIndex} lessons`}>
            {unit.lessons.map((lesson, i) => {
              const level = lessonMastery(lesson.id, progress, lessonMeta(lesson))
              const done = Boolean(progress.lessons[lesson.id]?.completed)
              const isCurrent = lesson === current
              const state = isCurrent ? 'current' : done ? 'done' : 'upcoming'
              return (
                <li key={lesson.id} className={`path-step path-${state}`} data-offset={i % 4}>
                  <span className="path-circle" aria-hidden="true">
                    {done && !isCurrent ? <CheckIcon /> : i + 1}
                  </span>
                  {isCurrent ? (
                    <div className="path-card">
                      <Link to={lessonUrl(lesson)} className="path-title">
                        {i + 1}. {lesson.title}
                      </Link>
                      <span className="path-detail">
                        {MASTERY_LABELS[level]} · about {lesson.minutes} min
                      </span>
                      <Button to={lessonUrl(lesson)}>Continue lesson</Button>
                    </div>
                  ) : (
                    <span className="path-label">
                      <Link to={lessonUrl(lesson)} className="path-title">
                        {i + 1}. {lesson.title}
                      </Link>{' '}
                      <span className="path-detail">· {MASTERY_LABELS[level]}</span>
                    </span>
                  )}
                </li>
              )
            })}
          </ol>
          <Link to="/roadmap" className="today-more">
            See the whole roadmap
          </Link>
        </section>

        <aside className="today-side">
          <section className="side-card" aria-labelledby="goal-heading">
            <h2 id="goal-heading">Today's goal</h2>
            <p className="side-number">
              {minutesToday} of {goal} minutes
            </p>
            <div className="goal-bar" role="img" aria-label={`Today's goal: ${minutesToday} of ${goal} minutes`}>
              <div className="goal-fill" style={{ width: `${goalPercent}%` }} />
            </div>
            <p className="side-note">
              Finishing “{current.title}” adds about {current.minutes} minutes.
              {streak > 0 && ` Streak: ${streak} day${streak === 1 ? '' : 's'}.`}
            </p>
          </section>

          {reviewsCard}

          {warmUp && (
            <section className="side-card side-warmup" aria-labelledby="warmup-heading">
              <h2 id="warmup-heading">Predict the output</h2>
              <pre className="warmup-code">
                <code>{warmUp.code.replace(/\n$/, '')}</code>
              </pre>
              <p className="side-note">
                What does this print? <Link to={`${lessonUrl(current)}#practice`}>Answer it in the lesson</Link>.
              </p>
            </section>
          )}
        </aside>
      </div>
    </main>
  )
}
