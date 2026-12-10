import { Link, useSearchParams } from 'react-router-dom'
import { loadContent } from '../content/loadContent.js'
import { useProgress } from '../progress/ProgressContext.jsx'
import { DIFFICULTY_LABELS, STATUS_LABELS } from './Problem.jsx'
import './Problem.css'

const FILTERS = ['unit', 'pattern', 'difficulty', 'status']

export default function ProblemsList() {
  const content = loadContent()
  const { progress } = useProgress()
  const [params, setParams] = useSearchParams()

  const rows = content.units.flatMap((unit, unitIndex) =>
    unit.problems.map((problem) => ({
      problem,
      unit,
      unitIndex,
      status: progress.problems[problem.id]?.status || 'new',
    })),
  )

  // The choices for each filter. A value in the link that isn't one of these is ignored.
  const options = {
    unit: content.units.map((u, i) => [u.id, `${i}. ${u.title}`]),
    pattern: [...new Set(rows.map((r) => r.problem.pattern))].sort().map((p) => [p, p.replaceAll('-', ' ')]),
    difficulty: Object.entries(DIFFICULTY_LABELS),
    status: Object.entries(STATUS_LABELS),
  }
  const chosen = Object.fromEntries(
    FILTERS.map((f) => {
      const value = params.get(f) || ''
      return [f, options[f].some(([v]) => v === value) ? value : '']
    }),
  )

  const shown = rows.filter(
    (r) =>
      (!chosen.unit || r.unit.id === chosen.unit) &&
      (!chosen.pattern || r.problem.pattern === chosen.pattern) &&
      (!chosen.difficulty || r.problem.difficulty === chosen.difficulty) &&
      (!chosen.status || r.status === chosen.status),
  )

  function choose(filter, value) {
    const next = new URLSearchParams()
    for (const f of FILTERS) {
      const v = f === filter ? value : chosen[f]
      if (v) next.set(f, v)
    }
    setParams(next)
  }

  const labels = { unit: 'Unit', pattern: 'Pattern', difficulty: 'Difficulty', status: 'Status' }

  return (
    <main className="page problems-list">
      <h1>Problems</h1>
      <p>Every problem in PyPath. Each lesson's practice ladder also links to the ones that fit it.</p>

      <div className="problem-filters">
        {FILTERS.map((f) => (
          <label key={f} className="problem-filter">
            <span className="label">{labels[f]}</span>
            <select value={chosen[f]} onChange={(e) => choose(f, e.target.value)}>
              <option value="">All</option>
              {options[f].map(([value, text]) => (
                <option key={value} value={value}>
                  {text}
                </option>
              ))}
            </select>
          </label>
        ))}
      </div>

      <p className="problems-count" aria-live="polite">
        Showing {shown.length} of {rows.length} problems
      </p>

      {shown.length === 0 ? (
        <div className="problems-empty">
          <p>No problems match these filters.</p>
          <button type="button" className="btn btn-secondary" onClick={() => setParams(new URLSearchParams())}>
            Clear filters
          </button>
        </div>
      ) : (
        <div className="table-scroll">
          <table className="problems-table" aria-label="Problems">
            <thead>
              <tr>
                <th scope="col">Problem</th>
                <th scope="col">Unit</th>
                <th scope="col">Pattern</th>
                <th scope="col">Difficulty</th>
                <th scope="col">Status</th>
              </tr>
            </thead>
            <tbody>
              {shown.map(({ problem, unit, unitIndex, status }) => (
                <tr key={problem.id}>
                  <td>
                    <Link to={`/problems/${problem.id}`}>{problem.title}</Link>
                  </td>
                  <td>
                    {unitIndex}. {unit.title}
                  </td>
                  <td>{problem.pattern.replaceAll('-', ' ')}</td>
                  <td>{DIFFICULTY_LABELS[problem.difficulty]}</td>
                  <td>{STATUS_LABELS[status]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </main>
  )
}
