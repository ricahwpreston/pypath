// Everything PyPath remembers about you lives in one object, saved in the
// browser's localStorage under STORAGE_KEY. Functions here never change the
// object they're given; they return an updated copy.

import { addDays } from '../lib/dates.js'

export const STORAGE_KEY = 'pypath-progress'
export const IMPORT_ERROR = "That file isn't a PyPath progress file. Your current progress was kept."
export const STORAGE_BLOCKED = "Your browser is blocking storage, so progress won't be saved after you close this tab."

// Some browsers (private mode, strict privacy settings) throw as soon as you
// touch localStorage. Returns null then, and progress lives in memory only.
export function safeStorage() {
  try {
    const storage = window.localStorage
    storage.getItem(STORAGE_KEY)
    return storage
  } catch {
    return null
  }
}

export function defaultProgress() {
  return {
    version: 1,
    // lessonId -> { visited, quizBest, ladder: {index: true}, completed, completedOn, needsPractice }
    lessons: {},
    // problemId -> { status: "new"|"attempted"|"solved", code, notes, hintsUsed, solutionOpened, solvedWithoutHints }
    problems: {},
    // itemId -> { lessonId, box, due }
    reviews: {},
    // date -> how many reviews were done that day
    reviewLog: {},
    streak: { last: null, count: 0 },
    settings: { theme: 'dark', fontSize: 15, name: '', goalWeekday: 60, goalSaturday: 180 },
  }
}

function isProgress(value) {
  return (
    value !== null &&
    typeof value === 'object' &&
    value.version === 1 &&
    ['lessons', 'problems', 'reviews', 'settings', 'streak'].every(
      (key) => value[key] !== null && typeof value[key] === 'object',
    )
  )
}

function withDefaults(value) {
  const base = defaultProgress()
  return {
    ...base,
    ...value,
    streak: { ...base.streak, ...value.streak },
    settings: { ...base.settings, ...value.settings },
  }
}

export function loadProgress(storage = safeStorage()) {
  if (!storage) return defaultProgress()
  let parsed
  try {
    parsed = JSON.parse(storage.getItem(STORAGE_KEY))
  } catch {
    return defaultProgress()
  }
  if (isProgress(parsed)) return withDefaults(parsed)
  const fallback = defaultProgress()
  if (parsed && typeof parsed.settings === 'object' && parsed.settings !== null) {
    fallback.settings = { ...fallback.settings, ...parsed.settings }
  }
  return fallback
}

export function saveProgress(progress, storage = safeStorage()) {
  if (!storage) return
  try {
    storage.setItem(STORAGE_KEY, JSON.stringify(progress))
  } catch {
    // Storage full or blocked: progress stays in memory for this visit.
  }
}

export function exportProgress(progress) {
  return JSON.stringify(progress, null, 2)
}

export function importProgress(text) {
  let parsed
  try {
    parsed = JSON.parse(text)
  } catch {
    throw new Error(IMPORT_ERROR)
  }
  if (!isProgress(parsed)) throw new Error(IMPORT_ERROR)
  return withDefaults(parsed)
}

export function touchStreak(progress, today) {
  const { last, count } = progress.streak
  let next
  if (last === today) next = { last, count }
  else if (last && addDays(last, 1) === today) next = { last: today, count: count + 1 }
  else next = { last: today, count: 1 }
  return { ...progress, streak: next }
}

export function updateLesson(progress, lessonId, changes) {
  const current = progress.lessons[lessonId] || {}
  return { ...progress, lessons: { ...progress.lessons, [lessonId]: { ...current, ...changes } } }
}

export function updateProblem(progress, problemId, changes) {
  const current = progress.problems[problemId] || { status: 'new', hintsUsed: 0 }
  return { ...progress, problems: { ...progress.problems, [problemId]: { ...current, ...changes } } }
}

export function markLadderPassed(progress, lessonId, index, ladderSize) {
  const lesson = progress.lessons[lessonId] || {}
  const ladder = { ...(lesson.ladder || {}), [index]: true }
  const allPassed = Object.keys(ladder).length >= ladderSize
  return updateLesson(progress, lessonId, {
    ladder,
    needsPractice: allPassed ? false : lesson.needsPractice,
  })
}
