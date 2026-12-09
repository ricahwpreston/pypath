import { LOADING_MESSAGE, FAILED_MESSAGE } from '../runner/runPython.js'

// Tells you when Python is still loading or couldn't load, with a Retry button.
export default function RunnerStatus({ status, onRetry }) {
  if (status === 'loading') return <p className="runner-status">{LOADING_MESSAGE}</p>
  if (status === 'failed') {
    return (
      <p className="runner-status runner-status-failed">
        {FAILED_MESSAGE}{' '}
        <button type="button" className="btn btn-secondary" onClick={onRetry}>
          Retry
        </button>
      </p>
    )
  }
  return null
}
