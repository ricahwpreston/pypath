import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <main className="page">
      <h1>Page not found</h1>
      <p>This address doesn't match any page in PyPath. It may have been a typo or an old link.</p>
      <p>
        <Link to="/">Go to Today</Link>
      </p>
    </main>
  )
}
