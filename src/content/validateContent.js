import { REQUIRED_SECTIONS } from './parseLesson.js'
import { PROBLEM_SECTIONS } from './parseProblem.js'

const LADDER_KINDS = ['predict', 'fill', 'fix', 'write']
const DIFFICULTIES = ['easy', 'medium', 'hard']

const PROBLEM_FIELDS = {
  Description: 'description',
  Starter: 'starter',
  Tests: 'tests',
  Hints: 'hints',
  Solution: 'solution',
  Explanation: 'explanation',
}

function isEmpty(value) {
  return Array.isArray(value) ? value.length === 0 : !String(value ?? '').trim()
}

// Checks every lesson and problem against the content rules.
// Returns a list of plain messages; an empty list means everything is fine.
export function validateContent(content) {
  const messages = [...(content.errors || [])]
  const seen = new Map() // id -> path

  function claimId(id, path) {
    if (!id) {
      messages.push(`${path}: missing id`)
      return
    }
    if (seen.has(id)) messages.push(`duplicate id '${id}' in ${seen.get(id)} and ${path}`)
    else seen.set(id, path)
  }

  const practiceProblems = (content.practiceSets ?? []).flatMap((s) => s.problems)
  const allProblemIds = new Set([
    ...content.units.flatMap((u) => u.problems.map((p) => p.id)),
    ...practiceProblems.map((p) => p.id),
  ])

  for (const unit of content.units) {
    for (const lesson of unit.lessons) {
      const { path, sections } = lesson
      claimId(lesson.id, path)
      if (!lesson.title) messages.push(`${path}: missing title`)
      for (const name of REQUIRED_SECTIONS) {
        if (!(name in sections)) messages.push(`${path}: missing section '${name}'`)
      }
      if ('Picture it' in sections && !/```mermaid|!\[[^\]]*\]\([^)]+\)/.test(sections['Picture it'])) {
        messages.push(`${path}: 'Picture it' needs a mermaid diagram or a figure`)
      }
      if ('Step through it' in sections && !/```python step/.test(sections['Step through it'])) {
        messages.push(`${path}: 'Step through it' needs a \`\`\`python step block`)
      }
      if ('Try it' in sections && !/```python run/.test(sections['Try it'])) {
        messages.push(`${path}: 'Try it' needs a \`\`\`python run block`)
      }
      if (!lesson.video?.url) messages.push(`${path}: missing video url`)

      const { questions, flashcards } = lesson.quiz
      if (questions.length < 3 || questions.length > 5) {
        messages.push(`${lesson.quizPath}: needs 3 to 5 questions (has ${questions.length})`)
      }
      questions.forEach((q, i) => {
        if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer >= (q.choices?.length ?? 0)) {
          messages.push(`${lesson.quizPath}: question ${i + 1} answer is not one of its choices`)
        }
      })
      if (flashcards.length < 1) messages.push(`${lesson.quizPath}: needs at least 1 flashcard`)

      const items = lesson.practice.practice
      for (const kind of LADDER_KINDS) {
        if (!items.some((item) => item.type === kind)) {
          messages.push(`${lesson.practicePath}: practice ladder needs at least one '${kind}' item`)
        }
      }
      for (const item of items) {
        if (item.type === 'write' && !allProblemIds.has(item.problem)) {
          messages.push(`${lesson.practicePath}: write item points to unknown problem '${item.problem}'`)
        }
      }
    }

    const count = unit.problems.length
    if (count < 4 || count > 10) messages.push(`units/${unit.id}: needs 4 to 10 problems (has ${count})`)

    for (const problem of unit.problems) {
      claimId(problem.id, problem.path)
      if (!DIFFICULTIES.includes(problem.difficulty)) {
        messages.push(`${problem.path}: difficulty must be easy, medium or hard`)
      }
      for (const name of PROBLEM_SECTIONS) {
        if (isEmpty(problem[PROBLEM_FIELDS[name]])) messages.push(`${problem.path}: missing section '${name}'`)
      }
      checkProblemPattern(problem)
    }
  }

  function checkProblemPattern(problem) {
    if (content.patternById && !content.patternById[problem.pattern]) {
      messages.push(`${problem.path}: pattern '${problem.pattern}' is not in patterns.yaml`)
    }
  }

  // Practice-set problems follow the same rules, and the folder must be a topic from patterns.yaml.
  for (const set of content.practiceSets ?? []) {
    if (content.topics && !content.topics.some((t) => t.id === set.id)) {
      messages.push(`practice/${set.id}: '${set.id}' is not a topic id in patterns.yaml`)
    }
    for (const problem of set.problems) {
      claimId(problem.id, problem.path)
      if (!DIFFICULTIES.includes(problem.difficulty)) {
        messages.push(`${problem.path}: difficulty must be easy, medium or hard`)
      }
      for (const name of PROBLEM_SECTIONS) {
        if (isEmpty(problem[PROBLEM_FIELDS[name]])) messages.push(`${problem.path}: missing section '${name}'`)
      }
      checkProblemPattern(problem)
    }
  }

  // Each pattern's "Learn it" link must point to a real lesson.
  for (const pattern of Object.values(content.patternById ?? {})) {
    if (!pattern.lesson) continue
    const [unitId, slug] = pattern.lesson.split('/')
    const found = content.units.some((u) => u.id === unitId && u.lessons.some((l) => l.slug === slug))
    if (!found) messages.push(`patterns.yaml: '${pattern.id}' links to missing lesson '${pattern.lesson}'`)
  }
  return messages
}
