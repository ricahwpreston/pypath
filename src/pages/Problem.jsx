import { useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { loadContent } from '../content/loadContent.js'
import { useLoaded } from '../content/useLoaded.js'
import PageLoading from '../components/PageLoading.jsx'
import { nextInPattern } from '../content/patterns.js'
import { useProgress } from '../progress/ProgressContext.jsx'
import { updateProblem, touchStreak } from '../progress/store.js'
import { recordSolved } from '../progress/problems.js'
import { rateReview } from '../progress/reviewQueue.js'
import { localDateString } from '../lib/dates.js'
import { useRunner } from '../runner/useRunner.js'
import CodeEditor from '../components/CodeEditor.jsx'
import LessonMarkdownText from '../components/LessonMarkdownText.jsx'
import RunnerStatus from '../components/RunnerStatus.jsx'
import TestResults, { allTestsPassed } from '../components/TestResults.jsx'
import NotFound from './NotFound.jsx'
import './Problem.css'

export const DIFFICULTY_LABELS = { easy: 'Easy', medium: 'Medium', hard: 'Hard' }
export const STATUS_LABELS = { new: 'New', attempted: 'Attempted', solved: 'Solved' }

export default function Problem() {
  const { problemId } = useParams()
  const problem = loadContent().problemById[problemId]
  const { ready, failed } = useLoaded(problem)
  if (!problem) return <NotFound />
  if (!ready) return <PageLoading failed={failed} what="problem" />
  return <ProblemPage key={problem.id} problem={problem} />
}

function ProblemPage({ problem }) {
  const content = loadContent()
  const { progress, update } = useProgress()
  const { status, run, retry } = useRunner()
  const [result, setResult] = useState(null)
  const [busy, setBusy] = useState(false)
  const [confirmStuck, setConfirmStuck] = useState(false)
  const [searchParams] = useSearchParams()
  const reviewId = searchParams.get('review')
  // Review mode: solve again from the starter; nothing here touches your saved answer.
  const reviewMode = Boolean(reviewId && progress.reviews[reviewId])
  const [review, setReview] = useState({
    code: problem.starter,
    hints: 0,
    solution: false,
    rated: false,
    submitted: false,
  })

  const record = progress.problems[problem.id] || {}
  const code = reviewMode ? review.code : (record.code ?? problem.starter)
  const hintsUsed = reviewMode ? review.hints : record.hintsUsed || 0
  const submitted = reviewMode ? review.submitted : record.status === 'attempted' || record.status === 'solved'
  const solutionShown = reviewMode ? review.solution : Boolean(record.solutionOpened)
  const unitIndex = content.units.findIndex((u) => u.id === problem.unitId)
  const [patternUnit, patternSlug] = (content.patternById[problem.pattern]?.lesson || '/').split('/')
  const patternLessonId = content.findLesson(patternUnit, patternSlug)?.id

  const saveRecord = (changes) => update((p) => updateProblem(p, problem.id, changes))
  const rate = (rating) => {
    if (review.rated) return
    setReview((r) => ({ ...r, rated: true }))
    update((p) => rateReview(p, reviewId, rating, localDateString()))
  }
  const save = (changes) => {
    if (!reviewMode) return saveRecord(changes)
    if ('code' in changes) setReview((r) => ({ ...r, code: changes.code }))
    if ('hintsUsed' in changes) setReview((r) => ({ ...r, hints: changes.hintsUsed }))
    if ('solutionOpened' in changes) {
      setReview((r) => ({ ...r, solution: true }))
      rate('again')
    }
    if ('notes' in changes) saveRecord({ notes: changes.notes })
  }

  async function runCode() {
    setBusy(true)
    setResult(await run({ mode: 'code', code }))
    setBusy(false)
  }

  async function submit() {
    setBusy(true)
    const out = await run({ mode: 'tests', code, tests: problem.tests })
    setResult(out)
    setBusy(false)
    const today = localDateString()
    if (reviewMode) {
      setReview((r) => ({ ...r, submitted: true }))
      if (allTestsPassed(out) && !review.solution) rate('good')
      return
    }
    if (allTestsPassed(out)) {
      update((p) =>
        touchStreak(recordSolved(p, problem.id, content.allLessons(), today, problem.unitId, patternLessonId), today),
      )
    } else {
      update((p) => {
        const current = p.problems[problem.id]?.status
        return current === 'solved' ? p : updateProblem(p, problem.id, { status: 'attempted' })
      })
    }
  }

  const isPlainRun = result && !('results' in result)

  return (
    <main className="page problem">
      <p className="lesson-crumb">
        <Link to="/problems">Problems</Link> ·{' '}
        {problem.unitId === null
          ? `Practice set: ${content.practiceSets.find((set) => set.id === problem.setId)?.title ?? problem.setId}`
          : `Unit ${unitIndex} · ${content.units[unitIndex]?.title}`}
      </p>
      <h1 className="problem-title">{problem.title}</h1>
      {reviewMode && (
        <div className="review-banner" role="note">
          <strong>Review: solve it again from scratch</strong>
          <span>
            Your saved answer is kept. Passing every test counts as Good; opening the solution counts as Again.
          </span>
          {review.rated && <Link to="/review">Back to Review</Link>}
        </div>
      )}
      <p className="problem-meta">
        <span>{DIFFICULTY_LABELS[problem.difficulty]}</span>
        <span>
          Pattern:{' '}
          <Link to={`/problems?pattern=${problem.pattern}`}>
            {content.patternById[problem.pattern]?.title ?? problem.pattern}
          </Link>
        </span>
        <span>Status: {STATUS_LABELS[record.status || 'new']}</span>
      </p>

      <div className="problem-columns">
        <section className="problem-left" aria-label="Problem">
          <LessonMarkdownText>{problem.description}</LessonMarkdownText>
          {problem.examples.trim() && (
            <>
              <h2>Examples</h2>
              <LessonMarkdownText>{problem.examples}</LessonMarkdownText>
            </>
          )}
          {problem.similar && (
            <p>
              <a href={problem.similar} target="_blank" rel="noreferrer">
                A similar problem on LeetCode
              </a>{' '}
              for extra practice.
            </p>
          )}

          <h2>Hints</h2>
          {hintsUsed > 0 && (
            <ol className="hint-list">
              {problem.hints.slice(0, hintsUsed).map((hint, i) => (
                <li key={i}>{hint}</li>
              ))}
            </ol>
          )}
          {hintsUsed < problem.hints.length ? (
            <button type="button" className="btn btn-secondary" onClick={() => save({ hintsUsed: hintsUsed + 1 })}>
              Show hint {hintsUsed + 1} of {problem.hints.length}
            </button>
          ) : (
            <p className="quiz-note">That's every hint.</p>
          )}

          <label className="field-label" htmlFor="problem-notes">
            My notes
          </label>
          <textarea
            id="problem-notes"
            className="notes-box"
            rows={4}
            value={record.notes || ''}
            onChange={(e) => save({ notes: e.target.value })}
          />
        </section>

        <section className="problem-right" aria-label="Code and results">
          <CodeEditor
            value={code}
            onChange={(value) => save({ code: value })}
            label="Your solution"
            minHeight="240px"
          />
          <div className="code-block-actions">
            <button type="button" className="btn btn-primary" onClick={submit} disabled={busy || status === 'failed'}>
              Submit
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={runCode}
              disabled={busy || status === 'failed'}
            >
              Run code
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => save({ code: problem.starter })}
              disabled={code === problem.starter}
            >
              Reset
            </button>
          </div>
          <RunnerStatus status={status} onRetry={retry} />
          {isPlainRun ? (
            <div className="code-output" aria-live="polite">
              <p className="code-output-label">Output</p>
              {result.stdout ? (
                <pre className="code-output-text">{result.stdout}</pre>
              ) : (
                <p className="code-output-empty">Nothing was printed.</p>
              )}
              {result.error && <pre className="code-output-error">{result.error}</pre>}
            </div>
          ) : (
            <TestResults result={result} />
          )}

          <h2>Solution</h2>
          {solutionShown ? (
            <>
              <pre className="code-static">
                <code>{problem.solution}</code>
              </pre>
              <LessonMarkdownText>{problem.explanation}</LessonMarkdownText>
            </>
          ) : (
            <div className="solution-actions">
              <button
                type="button"
                className="btn btn-secondary"
                disabled={!submitted && !reviewMode}
                onClick={() => save({ solutionOpened: true })}
              >
                Show solution
              </button>
              {!submitted && !reviewMode && !confirmStuck && (
                <button type="button" className="btn btn-secondary" onClick={() => setConfirmStuck(true)}>
                  I'm stuck
                </button>
              )}
              {!submitted && !reviewMode && <p className="quiz-note">The solution unlocks after your first Submit.</p>}
              {confirmStuck && (
                <div className="stuck-confirm" role="group" aria-label="Show the solution now?">
                  <p>
                    Show the solution now? You can still solve it yourself afterwards, but it won't count as solved
                    without hints.
                  </p>
                  <button type="button" className="btn btn-primary" onClick={() => save({ solutionOpened: true })}>
                    Yes, show it
                  </button>
                  <button type="button" className="btn btn-secondary" onClick={() => setConfirmStuck(false)}>
                    Not yet
                  </button>
                </div>
              )}
            </div>
          )}
        </section>
      </div>
      <PatternNext content={content} problem={problem} />
    </main>
  )
}

// Keeps you on one pattern: a link to the next problem that practises it.
function PatternNext({ content, problem }) {
  const pattern = content.patternById[problem.pattern]
  if (!pattern) return null
  const next = nextInPattern(content, problem.id)
  return (
    <nav className="pattern-next" aria-label="Next problem">
      {next ? (
        <Link className="btn btn-secondary" to={`/problems/${next.id}`}>
          Next in this pattern: {next.title} ({DIFFICULTY_LABELS[next.difficulty]})
        </Link>
      ) : (
        <p>
          This is the last problem in {pattern.title}. <Link to="/problems">Pick the next pattern</Link>
        </p>
      )}
    </nav>
  )
}
