import Button from './Button.jsx'

// Shown for a moment while a lesson's or problem's text downloads.
export default function PageLoading({ failed, what }) {
  return (
    <main className="page page-loading" aria-busy={!failed}>
      {failed ? (
        <div role="alert">
          <p>Couldn't load this {what}. Check your connection, then try again.</p>
          <Button type="button" onClick={() => window.location.reload()}>
            Try again
          </Button>
        </div>
      ) : (
        <p className="page-loading-text">Loading {what}…</p>
      )}
    </main>
  )
}
