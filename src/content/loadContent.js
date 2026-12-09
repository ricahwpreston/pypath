import { parse } from 'yaml'
import { parseLesson } from './parseLesson.js'
import { parseProblem } from './parseProblem.js'
import { parseQuiz, parsePractice } from './parseYamlFiles.js'

// Vite reads every content file when the site is built.
// Adding a file in content/ is enough to add a lesson or problem.
const raw = import.meta.glob('/content/**/*.{md,yaml}', { query: '?raw', import: 'default', eager: true })
const figureUrls = import.meta.glob('/content/**/figures/*.svg', { query: '?url', import: 'default', eager: true })

const strip = (path) => path.replace(/^\/content\//, '')

let cached = null

export function loadContent() {
  if (cached) return cached

  const curriculum = parse(raw['/content/curriculum.yaml'] ?? '') ?? { units: [] }
  const units = curriculum.units.map((unitId) => {
    const base = `/content/units/${unitId}`
    const unitInfo = parse(raw[`${base}/unit.yaml`] ?? '') ?? {}

    const lessons = Object.keys(raw)
      .filter((p) => p.startsWith(`${base}/lessons/`) && p.endsWith('.md'))
      .sort()
      .map((path) => {
        const slug = path.slice(`${base}/lessons/`.length, -'.md'.length)
        const stem = `${base}/lessons/${slug}`
        const figures = {}
        for (const [figPath, url] of Object.entries(figureUrls)) {
          if (figPath.startsWith(`${base}/lessons/figures/`)) figures[`figures/${figPath.split('/').pop()}`] = url
        }
        return {
          ...parseLesson(raw[path]),
          unitId,
          slug,
          path: strip(path),
          quizPath: strip(`${stem}.quiz.yaml`),
          practicePath: strip(`${stem}.practice.yaml`),
          quiz: parseQuiz(raw[`${stem}.quiz.yaml`] ?? ''),
          practice: parsePractice(raw[`${stem}.practice.yaml`] ?? ''),
          figures,
        }
      })

    const problems = Object.keys(raw)
      .filter((p) => p.startsWith(`${base}/problems/`) && p.endsWith('.md'))
      .sort()
      .map((path) => ({ ...parseProblem(raw[path]), unitId, path: strip(path) }))

    return { id: unitId, title: unitInfo.title, summary: unitInfo.summary, goals: unitInfo.goals ?? [], lessons, problems }
  })

  const lessonById = {}
  const problemById = {}
  for (const unit of units) {
    for (const lesson of unit.lessons) lessonById[lesson.id] = lesson
    for (const problem of unit.problems) problemById[problem.id] = problem
  }

  cached = {
    units,
    lessonById,
    problemById,
    findLesson: (unitId, slug) => units.find((u) => u.id === unitId)?.lessons.find((l) => l.slug === slug),
    allLessons: () => units.flatMap((u) => u.lessons),
  }
  return cached
}

// What mastery needs to know about a lesson's practice ladder.
export function lessonMeta(lesson) {
  const items = lesson.practice.practice
  return {
    ladderSize: items.length,
    writeProblemIds: items.filter((i) => i.type === 'write').map((i) => i.problem),
  }
}
