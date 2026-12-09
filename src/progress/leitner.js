// The review schedule ("Leitner boxes"). Each flashcard sits in a box.
// Remember it and it moves to a later box that comes back less often;
// forget it and it goes back to box 0, tomorrow.

import { addDays } from '../lib/dates.js'
import { updateLesson } from './store.js'

export const INTERVALS = [1, 3, 7, 14, 30, 60]
const LAST_BOX = INTERVALS.length - 1

export function newReviewItem(lessonId, today) {
  return { lessonId, box: 0, due: addDays(today, INTERVALS[0]) }
}

export function rateItem(item, rating, today) {
  let box = item.box
  if (rating === 'again') box = 0
  else if (rating === 'good') box = Math.min(box + 1, LAST_BOX)
  else if (rating === 'easy') box = Math.min(box + 2, LAST_BOX)
  // "hard" keeps the same box.
  return { ...item, box, due: addDays(today, INTERVALS[box]) }
}

export function dueItems(reviews, today) {
  return Object.entries(reviews).filter(([, item]) => item.due <= today)
}

export function applyRating(progress, itemId, rating, today) {
  const item = progress.reviews[itemId]
  let next = { ...progress, reviews: { ...progress.reviews, [itemId]: rateItem(item, rating, today) } }
  if (rating === 'again') next = updateLesson(next, item.lessonId, { needsPractice: true })
  return next
}
