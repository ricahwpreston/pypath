import { Link, useSearchParams } from 'react-router-dom'
import { loadContent } from '../content/loadContent.js'
import { problemsInPattern } from '../content/patterns.js'
import { useProgress } from '../progress/ProgressContext.jsx'
import { DIFFICULTY_LABELS, STATUS_LABELS } from './Problem.jsx'
import './Problem.css'

const FILTERS = ['unit', 'pattern', 'difficulty', 'status']
const LABELS = { unit: 'Unit', pattern: 'Pattern', difficulty: 'Difficulty', status: 'Status' }

// The Problems page: a roadmap of patterns (topics 0–16), each with its problems
// from easy to hard. Filters narrow it down and are kept in the link.
export default function ProblemsList() {
  const content = loadContent()
  const { progress } = useProgress()
  const [params, setParams] = useSearchParams()

  const unitIndex = Object.fromEntries(content.units.map((u, i) => [u.id, i]))
  const statusOf = (problem) => progress.problems[problem.id]?.status || 'new'
  const total = Object.keys(content.problemById).length

  // The choices for each filter. A value in the link that isn't one of these is ignored.
  const options = {
    unit: [...content.units.map((u, i) => [u.id, `${i}. ${u.title}`]), ['practice', 'Practice sets']],
    pattern: Object.keys(content.patternById).map((id) => [id, content.patternById[id].title]),
    difficulty: Object.entries(DIFFICULTY_LABELS),
    status: Object.entries(STATUS_LABELS),
  }
  const chosen = Object.fromEntries(
    FILTERS.map((f) => {
      const value = params.get(f) || ''
      return [f, options[f].some(([v]) => v === value) ? value : '']
    }),
  )
  const filtering = FILTERS.some((f) => chosen[f])

  const matches = (problem) =>
    (!chosen.unit || (chosen.unit === 'practice' ? problem.unitId === null : problem.unitId === chosen.unit)) &&
    (!chosen.pattern || problem.pattern === chosen.pattern) &&
    (!chosen.difficulty || problem.difficulty === chosen.difficulty) &&
    (!chosen.status || statusOf(problem) === chosen.status)

  // Topics → patterns → problems, keeping only what the filters allow.
  const roadmap = content.topics
    .map((topic) => ({
      topic,
      patterns: topic.patterns
        .map((pattern) => {
          const problems = problemsInPattern(content, pattern.id)
          return { pattern, problems, shown: problems.filter(matches) }
        })
        .filter(({ shown }) => !filtering || shown.length > 0),
    }))
    .filter(({ patterns }) => patterns.length > 0)
  const shownCount = roadmap.reduce((n, t) => n + t.patterns.reduce((m, p) => m + p.shown.length, 0), 0)

  function choose(filter, value) {
    const next = new URLSearchParams()
    for (const f of FILTERS) {
      const v = f === filter ? value : chosen[f]
      if (v) next.set(f, v)
    }
    setParams(next)
  }

  return (
    <main className="page problems-list">
      <h1>Problems</h1>
      <p>
        Grouped by pattern, in the order you learn them. Inside each pattern, start with the easy ones. The number after
        each pattern is how many problems to aim for.
      </p>

      <div className="problem-filters">
        {FILTERS.map((f) => (
          <label key={f} className="problem-filter">
            <span className="label">{LABELS[f]}</span>
            <select value={chosen[f]} onChange={(e) => choose(f, e.target.value)}>
              <option value="">All</option>
              {f === 'pattern'
                ? content.topics.map((topic) => (
                    <optgroup key={topic.id} label={`${topic.number}. ${topic.title}`}>
                      {topic.patterns.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.title}
                        </option>
                      ))}
                    </optgroup>
                  ))
                : options[f].map(([value, text]) => (
                    <option key={value} value={value}>
                      {text}
                    </option>
                  ))}
            </select>
          </label>
        ))}
      </div>

      <p className="problems-count" aria-live="polite">
        Showing {shownCount} of {total} problems
      </p>

      {shownCount === 0 ? (
        <div className="problems-empty">
          <p>No problems match these filters.</p>
          <button type="button" className="btn btn-secondary" onClick={() => setParams(new URLSearchParams())}>
            Clear filters
          </button>
        </div>
      ) : (
        roadmap.map(({ topic, patterns }) => (
          <section key={topic.id} className="pattern-topic" aria-labelledby={`topic-${topic.id}`}>
            <h2 id={`topic-${topic.id}`}>
              {topic.number}. {topic.title}
            </h2>
            {patterns.map(({ pattern, problems, shown }) => (
              <PatternBlock
                key={pattern.id}
                pattern={pattern}
                problems={problems}
                shown={shown}
                solved={problems.filter((p) => statusOf(p) === 'solved').length}
                statusOf={statusOf}
                unitIndex={unitIndex}
                content={content}
              />
            ))}
          </section>
        ))
      )}
    </main>
  )
}

function PatternBlock({ pattern, problems, shown, solved, statusOf, unitIndex, content }) {
  const headingId = `pattern-${pattern.id}`
  const [lessonUnit, lessonSlug] = (pattern.lesson || '').split('/')
  const lesson = pattern.lesson ? content.findLesson(lessonUnit, lessonSlug) : null
  const progressText = pattern.target ? `${solved} of ${pattern.target} solved` : `${solved} solved`

  return (
    <section className="pattern-block" aria-labelledby={headingId}>
      <div className="pattern-head">
        <h3 id={headingId}>{pattern.title}</h3>
        {problems.length > 0 && (
          <span className="pattern-progress">
            {progressText} · {problems.length} problem{problems.length === 1 ? '' : 's'}
            {pattern.extra ? ' · extra' : ''}
          </span>
        )}
      </div>
      <p className="pattern-use">
        Use it when: {pattern.use}
        {lesson && (
          <>
            {' '}
            <Link to={`/learn/${lessonUnit}/${lessonSlug}`}>Learn it: {lesson.title}</Link>
          </>
        )}
      </p>
      {problems.length === 0 ? (
        <p className="pattern-coming">Coming in a later phase.</p>
      ) : (
        <div className="table-scroll">
          <table className="problems-table" aria-label={pattern.title}>
            <thead>
              <tr>
                <th scope="col">Problem</th>
                <th scope="col">Difficulty</th>
                <th scope="col">Status</th>
                <th scope="col">Unit</th>
              </tr>
            </thead>
            <tbody>
              {shown.map((problem) => (
                <tr key={problem.id}>
                  <td>
                    <Link to={`/problems/${problem.id}`}>{problem.title}</Link>
                  </td>
                  <td>{DIFFICULTY_LABELS[problem.difficulty]}</td>
                  <td>{STATUS_LABELS[statusOf(problem)]}</td>
                  <td>{whereFrom(problem, content, unitIndex)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  )
}

// "3. Arrays and strings" for a unit problem, "Practice set: Arrays" for a practice-set one.
export function whereFrom(problem, content, unitIndex) {
  if (problem.unitId === null) {
    const set = content.practiceSets.find((s) => s.id === problem.setId)
    return `Practice set: ${set?.title ?? problem.setId}`
  }
  const i = unitIndex[problem.unitId]
  return `${i}. ${content.units[i].title}`
}
