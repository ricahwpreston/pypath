import { useState } from 'react'
import { Link } from 'react-router-dom'
import LessonMarkdownText from './LessonMarkdownText.jsx'
import { gapLabel } from '../progress/reviewQueue.js'

const RATINGS = [
  { rating: 'again', label: 'Again', note: 'I forgot' },
  { rating: 'hard', label: 'Hard', note: 'I remembered, slowly' },
  { rating: 'good', label: 'Good', note: 'I remembered' },
  { rating: 'easy', label: 'Easy', note: 'Too easy' },
]

// One review: a flashcard (front → Show answer → rate) or a problem to re-solve.
export default function ReviewCard({ itemId, item, described, today, onRate }) {
  const [revealed, setRevealed] = useState(false)
  const { lesson } = described

  if (described.kind === 'problem') {
    return (
      <article className="review-card" aria-label="Review item">
        <p className="review-from">From: {lesson.title}</p>
        <h2 className="review-front">Re-solve: {described.problem.title}</h2>
        <p className="review-note">
          Solve it again from a blank start, without looking at your old answer. Passing every test counts as Good.
        </p>
        <Link className="btn btn-review" to={`/problems/${described.problem.id}?review=${encodeURIComponent(itemId)}`}>
          Solve it again
        </Link>
      </article>
    )
  }

  return (
    <article className="review-card" aria-label="Review item">
      <p className="review-from">From: {lesson.title}</p>
      <div className="review-front">
        <LessonMarkdownText>{described.card.front}</LessonMarkdownText>
      </div>
      {!revealed ? (
        <button type="button" className="btn btn-review" onClick={() => setRevealed(true)}>
          Show answer
        </button>
      ) : (
        <>
          <div className="review-back">
            <LessonMarkdownText>{described.card.back}</LessonMarkdownText>
          </div>
          <p className="review-note">How well did you remember it?</p>
          <div className="review-ratings">
            {RATINGS.map(({ rating, label, note }) => (
              <button
                key={rating}
                type="button"
                className={rating === 'good' ? 'btn btn-primary' : 'btn btn-secondary'}
                onClick={() => {
                  setRevealed(false)
                  onRate(rating)
                }}
                title={note}
              >
                {label} · {gapLabel(item, rating, today)}
              </button>
            ))}
          </div>
        </>
      )}
    </article>
  )
}
