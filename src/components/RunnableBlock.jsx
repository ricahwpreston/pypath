import { useState } from 'react'
import CodeEditor from './CodeEditor.jsx'
import RunnerStatus from './RunnerStatus.jsx'
import { useRunner } from '../runner/useRunner.js'
import './code-blocks.css'

// An editable code example with a Run button and its output underneath.
export default function RunnableBlock({ code: rawCode }) {
  const code = rawCode.replace(/\n$/, '')
  const { status, run, retry } = useRunner()
  const [value, setValue] = useState(code)
  const [result, setResult] = useState(null)
  const [running, setRunning] = useState(false)

  async function handleRun() {
    setRunning(true)
    setResult(await run({ mode: 'code', code: value }))
    setRunning(false)
  }

  return (
    <div className="code-block">
      <CodeEditor value={value} onChange={setValue} label="Example code you can edit" />
      <div className="code-block-actions">
        <button type="button" className="btn btn-primary" onClick={handleRun} disabled={running || status === 'failed'}>
          {running ? 'Running…' : 'Run'}
        </button>
        {value !== code && (
          <button type="button" className="btn btn-secondary" onClick={() => setValue(code)}>
            Reset
          </button>
        )}
      </div>
      <RunnerStatus status={status} onRetry={retry} />
      {result && (
        <div className="code-output" aria-live="polite">
          <p className="code-output-label">Output</p>
          {result.stdout && <pre className="code-output-text">{result.stdout}</pre>}
          {!result.stdout && !result.error && <p className="code-output-empty">Nothing was printed.</p>}
          {result.error && <pre className="code-output-error">{result.error}</pre>}
        </div>
      )}
    </div>
  )
}
