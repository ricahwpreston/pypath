import { updateProblem, markLadderPassed } from './store.js'

// Records a successful Submit: the problem is solved, and every lesson whose
// practice ladder uses this problem gets that rung marked as passed.
export function recordSolved(progress, problemId, lessons) {
  const current = progress.problems[problemId] || {}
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
  return next
}
