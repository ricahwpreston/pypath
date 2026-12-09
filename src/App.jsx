import { Routes, Route } from 'react-router-dom'
import Nav from './components/Nav.jsx'
import NotFound from './pages/NotFound.jsx'
import Placeholder from './pages/Placeholder.jsx'
import RunnerCheck from './pages/RunnerCheck.jsx'

// Every page of the site, and the address (route) that shows it.
export function AppRoutes() {
  return (
    <>
      <Nav />
      <Routes>
        <Route path="/" element={<Placeholder title="Today" />} />
        <Route path="/roadmap" element={<Placeholder title="Roadmap" />} />
        <Route path="/learn/:unitId/:lessonId" element={<Placeholder title="Lesson" />} />
        <Route path="/problems" element={<Placeholder title="Problems" />} />
        <Route path="/problems/:problemId" element={<Placeholder title="Problem" />} />
        <Route path="/settings" element={<Placeholder title="Settings" />} />
        <Route path="/__runner-check" element={<RunnerCheck />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  )
}
