// Chooses what to review today and records each review.
// Review item ids look like "<lessonId>#card<n>" (a flashcard) or
// "<lessonId>#problem:<problemId>" (re-solve a problem from scratch).

import { addDays } from '../lib/dates.js'
import { applyRating, rateItem } from './leitner.js'

export const DAILY_REVIEW_LIMIT = 20

// Oldest due first; at most DAILY_REVIEW_LIMIT a day, counting ones already done today.
// `isKnown(itemId)` lets the caller skip items whose lesson no longer exists.
export function todaysQueue(progress, today, isKnown = () => true) {
  const due = Object.entries(progress.reviews)
    .filter(([id, item]) => item.due <= today && isKnown(id))
    .sort(([idA, a], [idB, b]) => (a.due === b.due ? idA.localeCompare(idB) : a.due.localeCompare(b.due)))
  const doneToday = progress.reviewLog?.[today] || 0
  const room = Math.max(0, DAILY_REVIEW_LIMIT - doneToday)
  return { items: due.slice(0, room), laterCount: Math.max(0, due.length - room) }
}

export function rateReview(progress, itemId, rating, today) {
  const next = applyRating(progress, itemId, rating, today)
  const log = { ...(next.reviewLog || {}) }
  log[today] = (log[today] || 0) + 1
  return { ...next, reviewLog: log }
}

export function nextDueDate(progress, today) {
  const future = Object.values(progress.reviews)
    .map((item) => item.due)
    .filter((due) => due > today)
    .sort()
  return future[0] ?? null
}

function daysBetween(from, to) {
  let days = 0
  let d = from
  while (d < to && days < 400) {
    d = addDays(d, 1)
    days++
  }
  return days
}

// "tomorrow", "in 7 days": when the item would come back after this rating.
export function gapLabel(item, rating, today) {
  const days = daysBetween(today, rateItem(item, rating, today).due)
  return days === 1 ? 'tomorrow' : `in ${days} days`
}

export function describeItem(itemId, content) {
  const match = /^(.+)#(?:card(\d+)|problem:(.+))$/.exec(itemId)
  if (!match) return null
  const lesson = content.lessonById[match[1]]
  if (!lesson) return null
  if (match[2]) {
    const card = lesson.quiz.flashcards[Number(match[2]) - 1]
    return card ? { kind: 'card', lesson, card } : null
  }
  const problem = content.problemById[match[3]]
  return problem ? { kind: 'problem', lesson, problem } : null
}

// Today's queue, skipping items that no longer match any lesson or problem.
export function todaysQueueFor(progress, today, content) {
  return todaysQueue(progress, today, (id) => describeItem(id, content) !== null)
}
