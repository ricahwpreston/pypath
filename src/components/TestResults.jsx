// Shows how a Submit went: how many tests passed, what failed, and any output.
export default function TestResults({ result }) {
  if (!result) return null
  const results = result.results || []
  const passed = results.filter((r) => r.passed).length
  const allPassed = result.ok && results.length > 0 && passed === results.length

  return (
    <div className="test-results" aria-live="polite">
      {result.error && !results.length ? (
        <p className="test-summary is-wrong">Your code couldn't run.</p>
      ) : (
        <p className={allPassed ? 'test-summary is-right' : 'test-summary is-wrong'}>
          {allPassed ? `All ${results.length} tests passed` : `${passed} of ${results.length} tests passed`}
        </p>
      )}
      {result.error && <pre className="code-output-error">{result.error}</pre>}
      {results.some((r) => !r.passed) && (
        <ul className="test-failures">
          {results
            .filter((r) => !r.passed)
            .map((r) => (
              <li key={r.number}>{r.message}</li>
            ))}
        </ul>
      )}
      {result.stdout && (
        <>
          <p className="code-output-label">Printed</p>
          <pre className="code-output-text">{result.stdout}</pre>
        </>
      )}
    </div>
  )
}

export function allTestsPassed(result) {
  const results = result?.results || []
  return Boolean(result?.ok) && results.length > 0 && results.every((r) => r.passed)
}
