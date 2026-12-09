import { Link } from 'react-router-dom'
import { loadContent } from '../content/loadContent.js'
import { useProgress } from '../progress/ProgressContext.jsx'
import { DIFFICULTY_LABELS, STATUS_LABELS } from './Problem.jsx'
import './Problem.css'

export default function ProblemsList() {
  const content = loadContent()
  const { progress } = useProgress()

  return (
    <main className="page">
      <h1>Problems</h1>
      <p>Every problem in PyPath. Each lesson's practice ladder also links to the ones that fit it.</p>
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
            {content.units.flatMap((unit, unitIndex) =>
              unit.problems.map((problem) => (
                <tr key={problem.id}>
                  <td>
                    <Link to={`/problems/${problem.id}`}>{problem.title}</Link>
                  </td>
                  <td>
                    {unitIndex}. {unit.title}
                  </td>
                  <td>{problem.pattern}</td>
                  <td>{DIFFICULTY_LABELS[problem.difficulty]}</td>
                  <td>{STATUS_LABELS[progress.problems[problem.id]?.status || 'new']}</td>
                </tr>
              )),
            )}
          </tbody>
        </table>
      </div>
    </main>
  )
}
