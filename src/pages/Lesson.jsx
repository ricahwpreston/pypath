import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { loadContent, lessonMeta } from '../content/loadContent.js'
import { useLoaded } from '../content/useLoaded.js'
import PageLoading from '../components/PageLoading.jsx'
import { useProgress } from '../progress/ProgressContext.jsx'
import { touchStreak, updateLesson } from '../progress/store.js'
import { newReviewItem } from '../progress/leitner.js'
import { localDateString } from '../lib/dates.js'
import LessonMarkdown from '../components/LessonMarkdown.jsx'
import VideoEmbed from '../components/VideoEmbed.jsx'
import Button from '../components/Button.jsx'
import Quiz from '../components/Quiz.jsx'
import PracticeLadder from '../components/PracticeLadder.jsx'
import MasteryLabel from '../components/MasteryLabel.jsx'
import { lessonMastery } from '../progress/mastery.js'
import NotFound from './NotFound.jsx'
import './Lesson.css'

// The 10 parts of every lesson, in order. `section` is the heading in the lesson file.
export const LESSON_STEPS = [
  { anchor: 'why', label: 'Why', section: 'Why this matters' },
  { anchor: 'idea', label: 'Idea', section: 'The big idea' },
  { anchor: 'picture', label: 'Picture', section: 'Picture it' },
  { anchor: 'watch', label: 'Watch', section: 'Watch it' },
  { anchor: 'step', label: 'Step through', section: 'Step through it' },
  { anchor: 'try', label: 'Try it', section: 'Try it' },
  { anchor: 'mistakes', label: 'Mistakes', section: 'Common mistakes' },
  { anchor: 'check', label: 'Check', section: 'Quick check' },
  { anchor: 'practice', label: 'Practice', section: 'Practice' },
  { anchor: 'cheat-sheet', label: 'Cheat sheet', section: 'Cheat sheet' },
]

export function completeLesson(progress, lesson, today) {
  const reviews = { ...progress.reviews }
  lesson.quiz.flashcards.forEach((_, i) => {
    const itemId = `${lesson.id}#card${i + 1}`
    if (!reviews[itemId]) reviews[itemId] = newReviewItem(lesson.id, today)
  })
  const already = progress.lessons[lesson.id]?.completed
  const next = updateLesson({ ...progress, reviews }, lesson.id, {
    visited: true,
    completed: true,
    completedOn: already ? progress.lessons[lesson.id].completedOn : today,
  })
  return touchStreak(next, today)
}

export default function Lesson() {
  const { unitId, lessonId } = useParams()
  const lesson = loadContent().findLesson(unitId, lessonId)
  const { ready, failed } = useLoaded(lesson)
  if (!lesson) return <NotFound />
  if (!ready) return <PageLoading failed={failed} what="lesson" />
  return <LessonPage key={lesson.id} lesson={lesson} />
}

function LessonPage({ lesson }) {
  const unitId = lesson.unitId
  const content = loadContent()
  const { progress, update } = useProgress()
  const [done, setDone] = useState(false)

  useEffect(() => {
    setDone(false)
    if (lesson) update((p) => (p.lessons[lesson.id]?.visited ? p : updateLesson(p, lesson.id, { visited: true })))
  }, [lesson, update])

  const unitIndex = content.units.findIndex((u) => u.id === unitId)
  const unit = content.units[unitIndex]
  const lessonNumber = unit.lessons.indexOf(lesson) + 1
  const all = content.allLessons()
  const next = all[all.indexOf(lesson) + 1]

  function markComplete() {
    update((p) => completeLesson(p, lesson, localDateString()))
    setDone(true)
  }

  function section(step) {
    if (step.anchor === 'check') {
      const best = progress.lessons[lesson.id]?.quizBest
      return (
        <>
          {best !== undefined && <p className="quiz-note">Your best score: {Math.round(best * 100)}%</p>}
          <Quiz
            questions={lesson.quiz.questions}
            onFinish={(score) =>
              update((p) => updateLesson(p, lesson.id, { quizBest: Math.max(score, p.lessons[lesson.id]?.quizBest || 0) }))
            }
          />
        </>
      )
    }
    if (step.anchor === 'practice') {
      return <PracticeLadder lesson={lesson} problemById={content.problemById} />
    }
    const text = lesson.sections[step.section] || ''
    return (
      <>
        {step.anchor === 'watch' && <VideoEmbed {...lesson.video} title={lesson.title} />}
        <LessonMarkdown figures={lesson.figures}>{text}</LessonMarkdown>
      </>
    )
  }

  return (
    <main className="page lesson">
      <p className="lesson-crumb">
        <Link to="/roadmap">
          Unit {unitIndex} · {unit.title}
        </Link>{' '}
        · Lesson {lessonNumber} of {unit.lessons.length}
      </p>
      <h1 className="lesson-title">{lesson.title}</h1>
      <p className="lesson-minutes">
        About {lesson.minutes} minutes · <MasteryLabel level={lessonMastery(lesson.id, progress, lessonMeta(lesson))} />
      </p>

      <nav aria-label="Lesson steps" className="lesson-steps">
        <ol>
          {LESSON_STEPS.map((step, i) => (
            <li key={step.anchor}>
              <a href={`#${step.anchor}`}>
                {i + 1} {step.label}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      {LESSON_STEPS.map((step) => (
        <section
          key={step.anchor}
          id={step.anchor}
          className={step.anchor === 'cheat-sheet' ? 'lesson-section lesson-cheat' : 'lesson-section'}
          aria-labelledby={`${step.anchor}-heading`}
        >
          <h2 id={`${step.anchor}-heading`}>{step.section}</h2>
          <div className="lesson-body">{section(step)}</div>
        </section>
      ))}

      <div className="lesson-finish">
        <Button onClick={markComplete}>Mark complete</Button>
        {done && (
          <p role="status" className="lesson-done">
            Lesson complete.{' '}
            {next ? (
              <Link to={`/learn/${next.unitId}/${next.slug}`}>Next: {next.title}</Link>
            ) : (
              <span>That's the last lesson for now.</span>
            )}
          </p>
        )}
      </div>
    </main>
  )
}
