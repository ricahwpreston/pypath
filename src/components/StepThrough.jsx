import { useState } from 'react'
import { useRunner } from '../runner/useRunner.js'
import RunnerStatus from './RunnerStatus.jsx'
import ValueView from './ValueView.jsx'
import './code-blocks.css'

// Runs code one line at a time, like flipping through a flipbook.
export default function StepThrough({ code }) {
  const { status, run, retry } = useRunner()
  const [trace, setTrace] = useState(null)
  const [index, setIndex] = useState(0)
  const [loading, setLoading] = useState(false)

  const lines = code.replace(/\n$/, '').split('\n')

  async function start() {
    setLoading(true)
    const result = await run({ mode: 'trace', code })
    setTrace({ steps: result.steps || [], error: result.error || null, truncated: Boolean(result.truncated) })
    setIndex(0)
    setLoading(false)
  }

  const steps = trace?.steps || []
  const step = steps[index]
  const current = step?.line ?? null
  const isLast = index === steps.length - 1
  const vars = step ? Object.entries(step.vars || {}) : []
  // Only show the call stack when the code calls its own functions.
  const usesCalls = steps.some((st) => (st.stack || []).length > 1)
  const stack = [...(step?.stack || [])].reverse()

  return (
    <div className="code-block step-through">
      <ol className="step-code" aria-label="Code">
        {lines.map((text, i) => {
          const active = trace && current === i + 1
          return (
            <li
              key={i}
              data-testid="step-line"
              className={active ? 'step-code-line is-current' : 'step-code-line'}
              aria-current={active ? 'step' : undefined}
            >
              <span className="step-code-number" aria-hidden="true">
                {active ? '→' : i + 1}
              </span>
              <code>{text || ' '}</code>
            </li>
          )
        })}
      </ol>

      {!trace && (
        <div className="code-block-actions">
          <button type="button" className="btn btn-primary" onClick={start} disabled={loading || status === 'failed'}>
            {loading ? 'Preparing…' : 'Run steps'}
          </button>
          <RunnerStatus status={status} onRetry={retry} />
        </div>
      )}

      {trace && (
        <>
          <div className="step-controls">
            <button type="button" className="btn btn-secondary" onClick={() => setIndex(index - 1)} disabled={index === 0}>
              Previous
            </button>
            <span className="step-counter">
              Step {index + 1} of {steps.length}
            </span>
            <button type="button" className="btn btn-primary" onClick={() => setIndex(index + 1)} disabled={isLast}>
              Next
            </button>
            <button type="button" className="btn btn-secondary" onClick={start}>
              Start over
            </button>
          </div>

          <p className="step-now" aria-live="polite">
            {current ? `Line ${current} runs next` : 'Program finished'}
          </p>

          <div className="step-panels">
            <div className="step-panel">
              <h3 className="step-panel-title">Variables</h3>
              {vars.length === 0 ? (
                <p className="step-empty">No variables yet.</p>
              ) : (
                <table className="step-vars" aria-label="Variables">
                  <tbody>
                    {vars.map(([name, value]) => (
                      <tr key={name}>
                        <th scope="row">{name}</th>
                        <td>
                          <ValueView name={name} value={value} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
            {usesCalls && (
              <div className="step-panel">
                <h3 className="step-panel-title">Call stack</h3>
                {stack.length === 0 ? (
                  <p className="step-empty">No calls running.</p>
                ) : (
                  <ol className="call-stack" aria-label="Call stack">
                    {stack.map((frame, i) => (
                      <li key={i} className={i === 0 ? 'call-frame is-top' : 'call-frame'}>
                        {frame.name === '<module>' ? 'main program' : `${frame.name}()`}, line {frame.line}
                        {i === 0 && <span className="call-now"> · running now</span>}
                      </li>
                    ))}
                  </ol>
                )}
              </div>
            )}
            <div className="step-panel">
              <h3 className="step-panel-title">Printed so far</h3>
              <pre className="code-output-text" data-testid="step-stdout">
                {step?.stdout || ''}
              </pre>
            </div>
          </div>

          {isLast && trace.error && <p className="code-output-error">The program stopped with an error: {trace.error}</p>}
          {isLast && trace.truncated && (
            <p className="step-empty">Stopped after {steps.length} steps. A loop that runs this long is probably endless.</p>
          )}
        </>
      )}
    </div>
  )
}
