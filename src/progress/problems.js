import { updateProblem, markLadderPassed } from './store.js'
import { newReviewItem } from './leitner.js'

// Records a successful Submit: the problem is solved, and every lesson whose
// practice ladder uses this problem gets that rung marked as passed.
// The first time it's solved, it also becomes a review item ("re-solve from scratch"),
// filed under the first lesson that uses it, or, if no practice ladder uses it,
// under the first lesson of the problem's own unit.
export function recordSolved(progress, problemId, lessons, today, problemUnitId) {
  const current = progress.problems[problemId] || {}
  const firstSolve = current.status !== 'solved'
  const clean = !current.hintsUsed && !current.solutionOpened
  let next = updateProblem(progress, problemId, {
    status: 'solved',
    solvedWithoutHints: Boolean(current.solvedWithoutHints) || clean,
  })
  for (const lesson of lessons) {
    const items = lesson.practice.practice
    items.forEach((item, index) => {
      if (item.type === 'write' && item.problem === problemId) {
        next = markLadderPassed(next, lesson.id, index, items.length)
      }
    })
  }
  const owner =
    lessons.find((l) => l.practice.practice.some((i) => i.type === 'write' && i.problem === problemId)) ??
    lessons.find((l) => l.unitId === problemUnitId)
  const itemId = owner && `${owner.id}#problem:${problemId}`
  if (firstSolve && today && owner && !next.reviews[itemId]) {
    next = { ...next, reviews: { ...next.reviews, [itemId]: newReviewItem(owner.id, today) } }
  }
  return next
}
