// Works out how well you know each lesson:
// New → Learning → Practicing → Proficient → Mastered.

export const LEVELS = ['new', 'learning', 'practicing', 'proficient', 'mastered']

export const MASTERY_LABELS = {
  new: 'New',
  learning: 'Learning',
  practicing: 'Practicing',
  proficient: 'Proficient',
  mastered: 'Mastered',
}

const QUIZ_PASS = 0.8
const MASTERED_BOX = 3 // the 14-day box

/**
 * @param meta { ladderSize, writeProblemIds } from the lesson's practice file
 */
export function lessonMastery(lessonId, progress, meta) {
  const lesson = progress.lessons[lessonId]
  if (!lesson || !lesson.visited) return 'new'

  const passed = Object.keys(lesson.ladder || {}).length
  const quizOk = (lesson.quizBest || 0) >= QUIZ_PASS
  const practicing = quizOk && passed * 2 >= meta.ladderSize
  if (!practicing) return 'learning'
  if (lesson.needsPractice) return 'practicing'

  const ladderDone = passed >= meta.ladderSize
  const wroteOne = meta.writeProblemIds.some((id) => progress.problems[id]?.solvedWithoutHints)
  if (!ladderDone || !wroteOne) return 'practicing'

  const items = Object.values(progress.reviews).filter((item) => item.lessonId === lessonId)
  if (items.length > 0 && items.every((item) => item.box >= MASTERED_BOX)) return 'mastered'
  return 'proficient'
}

export function unitMastery(lessonIds, progress, metas) {
  let lowest = LEVELS.length - 1
  for (const id of lessonIds) {
    lowest = Math.min(lowest, LEVELS.indexOf(lessonMastery(id, progress, metas[id])))
  }
  return LEVELS[lessonIds.length ? lowest : 0]
}

// The first lesson, in curriculum order, that you haven't completed yet (or null).
export function nextLesson(content, progress) {
  return content.allLessons().find((lesson) => !progress.lessons[lesson.id]?.completed) ?? null
}
