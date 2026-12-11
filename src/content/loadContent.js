import { parseLesson } from './parseLesson.js'
import { parseProblem } from './parseProblem.js'
import { parseQuiz, parsePractice, readYaml } from './parseYamlFiles.js'
import { buildPatterns } from './patterns.js'

import { raw as yamlFiles, meta, bodies, figureUrls } from './files.js'

// One list of file paths: the .yaml files plus every .md file (whose index entry is in `meta`).
const raw = { ...yamlFiles }
for (const path of Object.keys(meta)) raw[path] = true

const strip = (path) => path.replace(/^\/content\//, '')

let cached = null

export function loadContent() {
  if (cached) return cached

  const errors = []
  const curriculum = readYaml(raw['/content/curriculum.yaml'] ?? '', 'curriculum.yaml', errors)
  const unitIds = curriculum.units ?? []
  const units = unitIds.map((unitId) => {
    const base = `/content/units/${unitId}`
    const unitInfo = readYaml(raw[`${base}/unit.yaml`] ?? '', strip(`${base}/unit.yaml`), errors)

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
          ...lessonFromMeta(meta[path], strip(path), errors),
          unitId,
          slug,
          path: strip(path),
          quizPath: strip(`${stem}.quiz.yaml`),
          practicePath: strip(`${stem}.practice.yaml`),
          quiz: parseQuiz(raw[`${stem}.quiz.yaml`] ?? '', strip(`${stem}.quiz.yaml`), errors),
          practice: parsePractice(raw[`${stem}.practice.yaml`] ?? '', strip(`${stem}.practice.yaml`), errors),
          figures,
        }
      })

    const problems = Object.keys(raw)
      .filter((p) => p.startsWith(`${base}/problems/`) && p.endsWith('.md'))
      .sort()
      .map((path) => ({ ...problemFromMeta(meta[path], strip(path), errors), unitId, path: strip(path) }))

    return {
      id: unitId,
      title: unitInfo.title,
      summary: unitInfo.summary,
      goals: unitInfo.goals ?? [],
      lessons,
      problems,
    }
  })

  const { topics, patternById } = buildPatterns(readYaml(raw['/content/patterns.yaml'] ?? '', 'patterns.yaml', errors))

  // Practice sets: extra problems for a topic, in content/practice/<topic id>/, with no unit.
  const setIds = new Set(
    Object.keys(raw)
      .filter((p) => p.startsWith('/content/practice/') && p.endsWith('.md'))
      .map((p) => p.split('/')[3]),
  )
  const topicOrder = (id) => {
    const i = topics.findIndex((t) => t.id === id)
    return i === -1 ? topics.length : i
  }
  const practiceSets = [...setIds]
    .sort((a, b) => topicOrder(a) - topicOrder(b) || a.localeCompare(b))
    .map((setId) => ({
      id: setId,
      title: topics.find((t) => t.id === setId)?.title ?? setId,
      problems: Object.keys(raw)
        .filter((p) => p.startsWith(`/content/practice/${setId}/`) && p.endsWith('.md'))
        .sort()
        .map((path) => ({ ...problemFromMeta(meta[path], strip(path), errors), unitId: null, setId, path: strip(path) })),
    }))

  const lessonById = {}
  const problemById = {}
  for (const unit of units) {
    for (const lesson of unit.lessons) lessonById[lesson.id] = lesson
    for (const problem of unit.problems) problemById[problem.id] = problem
  }
  for (const set of practiceSets) for (const problem of set.problems) problemById[problem.id] = problem

  cached = {
    units,
    topics,
    patternById,
    practiceSets,
    allProblems: () => [...units.flatMap((u) => u.problems), ...practiceSets.flatMap((s) => s.problems)],
    errors,
    lessonById,
    problemById,
    findLesson: (unitId, slug) => units.find((u) => u.id === unitId)?.lessons.find((l) => l.slug === slug),
    allLessons: () => units.flatMap((u) => u.lessons),
  }
  return cached
}

// The index entry for a lesson: everything except its sections, which come with loadBody.
function lessonFromMeta({ front, why }, path, errors) {
  const data = readYaml(front, path, errors, 1)
  return { id: data.id, title: data.title, minutes: data.minutes, video: data.video, why, sections: null, loaded: false }
}

function problemFromMeta({ front }, path, errors) {
  const data = readYaml(front, path, errors, 1)
  return {
    id: data.id,
    title: data.title,
    difficulty: data.difficulty,
    pattern: data.pattern,
    function: data.function,
    similar: data.similar,
    loaded: false,
  }
}

// Fetches the full text of a lesson or problem (once) and adds it to the same object.
// Problems have a `difficulty`; lessons don't.
const pending = new Map()
export function loadBody(item) {
  if (item.loaded) return Promise.resolve(item)
  if (!pending.has(item)) {
    const load = bodies[`/content/${item.path}`]
    if (!load) return Promise.reject(new Error(`No file for ${item.path}`))
    pending.set(
      item,
      load().then((text) => {
        // Settings mistakes were already reported when the index was built.
        const full = 'difficulty' in item ? parseProblem(text, item.path, []) : parseLesson(text, item.path, [])
        const { id: _id, title: _title, ...rest } = full
        Object.assign(item, rest, { loaded: true })
        return item
      }, (err) => {
        pending.delete(item) // so opening the page again tries again
        throw err
      }),
    )
  }
  return pending.get(item)
}

// Every lesson and problem, fully loaded. For tests and the content checker.
export async function loadAllBodies() {
  const content = loadContent()
  await Promise.all([...content.allLessons(), ...content.allProblems()].map(loadBody))
  return content
}

// What mastery needs to know about a lesson's practice ladder.
export function lessonMeta(lesson) {
  const items = lesson.practice.practice
  return {
    ladderSize: items.length,
    writeProblemIds: items.filter((i) => i.type === 'write').map((i) => i.problem),
  }
}
