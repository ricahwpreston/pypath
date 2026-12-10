import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { loadContent, lessonMeta } from '../content/loadContent.js'
import { useProgress } from '../progress/ProgressContext.jsx'
import { lessonMastery, unitMastery, nextLesson } from '../progress/mastery.js'
import MasteryLabel from '../components/MasteryLabel.jsx'
import './Roadmap.css'

export default function Roadmap() {
  const content = loadContent()
  const { progress } = useProgress()
  const upNext = nextLesson(content, progress)
  const { hash } = useLocation()

  // A link like /roadmap#unit-03-arrays-and-strings opens at that unit.
  useEffect(() => {
    if (hash) document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView()
  }, [hash])

  return (
    <main className="page roadmap">
      <h1>Roadmap</h1>
      <p className="roadmap-intro">Every unit in order. Everything is open; the recommended next lesson is marked “Up next”.</p>
      <ol className="roadmap-units">
        {content.units.map((unit, unitIndex) => {
          const metas = Object.fromEntries(unit.lessons.map((l) => [l.id, lessonMeta(l)]))
          const level = unitMastery(
            unit.lessons.map((l) => l.id),
            progress,
            metas,
          )
          const done = unit.lessons.filter((l) => progress.lessons[l.id]?.completed).length
          const headingId = `unit-${unit.id}`
          return (
            <li key={unit.id}>
              <section className="roadmap-unit" aria-labelledby={headingId}>
                <div className="roadmap-unit-head">
                  <h2 id={headingId}>
                    Unit {unitIndex}: {unit.title}
                  </h2>
                  <MasteryLabel level={level} />
                </div>
                {unit.summary && <p className="roadmap-summary">{unit.summary}</p>}
                <p className="roadmap-count">
                  {done} of {unit.lessons.length} lessons · {unit.problems.length} problems
                </p>
                <ol className="roadmap-lessons">
                  {unit.lessons.map((lesson, i) => (
                    <li key={lesson.id} className={lesson === upNext ? 'is-next' : ''}>
                      <span className="roadmap-lesson-number">{i + 1}</span>
                      <Link to={`/learn/${lesson.unitId}/${lesson.slug}`}>{lesson.title}</Link>
                      <span className="roadmap-minutes">{lesson.minutes} min</span>
                      {lesson === upNext && <span className="roadmap-next">Up next</span>}
                      <MasteryLabel level={lessonMastery(lesson.id, progress, metas[lesson.id])} />
                    </li>
                  ))}
                </ol>
              </section>
            </li>
          )
        })}
      </ol>
    </main>
  )
}
