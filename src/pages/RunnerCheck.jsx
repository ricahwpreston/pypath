import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import { useRunner } from '../runner/useRunner.js'
import { LOADING_MESSAGE } from '../runner/runPython.js'
import NotFound from './NotFound.jsx'

// A bare page for checking that Python works in the browser.
// Only shown while developing, or with ?check=1 in the address.
export default function RunnerCheck() {
  const { search } = useLocation()
  const allowed = import.meta.env.DEV || new URLSearchParams(search).get('check') === '1'
  const { status, run } = useRunner()
  const [code, setCode] = useState('print("hello")')
  const [output, setOutput] = useState('')

  if (!allowed) return <NotFound />

  async function handleRun() {
    setOutput('Running…')
    const result = await run({ mode: 'code', code })
    setOutput(result.stdout + (result.error ? `\n${result.error}` : ''))
  }

  return (
    <main className="page">
      <h1>Runner check</h1>
      <p>{status === 'loading' ? LOADING_MESSAGE : `Python is ${status}.`}</p>
      <label htmlFor="runner-code">Code to run</label>
      <textarea
        id="runner-code"
        rows={6}
        style={{ display: 'block', width: '100%', fontFamily: 'var(--font-code)' }}
        value={code}
        onChange={(e) => setCode(e.target.value)}
      />
      <button type="button" className="btn btn-primary" onClick={handleRun}>
        Run
      </button>
      <pre data-testid="runner-output">{output}</pre>
    </main>
  )
}
