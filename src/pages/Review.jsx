import { Link } from 'react-router-dom'
import { loadContent } from '../content/loadContent.js'
import { useProgress } from '../progress/ProgressContext.jsx'
import { describeItem, nextDueDate, rateReview, todaysQueueFor } from '../progress/reviewQueue.js'
import { touchStreak } from '../progress/store.js'
import { localDateString } from '../lib/dates.js'
import ReviewCard from '../components/ReviewCard.jsx'
import './Review.css'

export default function Review() {
  const content = loadContent()
  const { progress, update } = useProgress()
  const today = localDateString()
  const { items, laterCount } = todaysQueueFor(progress, today, content)
  const doneToday = progress.reviewLog?.[today] || 0

  if (items.length === 0) {
    const next = nextDueDate(progress, today)
    return (
      <main className="page review">
        <h1>Review</h1>
        {doneToday > 0 ? (
          <div className="review-empty" role="status">
            <p className="review-big">Done for today. You reviewed {doneToday}.</p>
            {laterCount > 0 && (
              <p>
                {laterCount} more {laterCount === 1 ? 'is' : 'are'} waiting for tomorrow. Small daily sessions work better
                than one long one.
              </p>
            )}
          </div>
        ) : (
          <div className="review-empty">
            <p className="review-big">Nothing to review today.</p>
            <p>{next ? `Next review: ${next}.` : 'Finish a lesson and its flashcards will start coming back here.'}</p>
          </div>
        )}
        <Link to="/">Back to Today</Link>
      </main>
    )
  }

  const [itemId, item] = items[0]
  const described = describeItem(itemId, content)

  return (
    <main className="page review">
      <h1>Review</h1>
      <p className="review-progress">
        {doneToday} done · {items.length} left today
        {laterCount > 0 && ` · ${laterCount} saved for later`}
      </p>
      <ReviewCard
        key={itemId}
        itemId={itemId}
        item={item}
        described={described}
        today={today}
        onRate={(rating) => update((p) => touchStreak(rateReview(p, itemId, rating, today), today))}
      />
    </main>
  )
}
