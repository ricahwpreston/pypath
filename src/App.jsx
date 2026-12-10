import { Routes, Route } from 'react-router-dom'
import Nav from './components/Nav.jsx'
import NotFound from './pages/NotFound.jsx'
import Today from './pages/Today.jsx'
import Roadmap from './pages/Roadmap.jsx'
import Settings from './pages/Settings.jsx'
import Review from './pages/Review.jsx'
import RunnerCheck from './pages/RunnerCheck.jsx'
import Lesson from './pages/Lesson.jsx'
import Problem from './pages/Problem.jsx'
import ProblemsList from './pages/ProblemsList.jsx'
import { ProgressProvider } from './progress/ProgressContext.jsx'

// Every page of the site, and the address (route) that shows it.
export function AppRoutes() {
  return (
    <ProgressProvider>
      <Nav />
      <Routes>
        <Route path="/" element={<Today />} />
        <Route path="/roadmap" element={<Roadmap />} />
        <Route path="/learn/:unitId/:lessonId" element={<Lesson />} />
        <Route path="/problems" element={<ProblemsList />} />
        <Route path="/problems/:problemId" element={<Problem />} />
        <Route path="/review" element={<Review />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/__runner-check" element={<RunnerCheck />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </ProgressProvider>
  )
}
