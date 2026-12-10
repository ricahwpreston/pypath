import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { AppRoutes } from '../../src/App.jsx'
import { loadContent } from '../../src/content/loadContent.js'
import { STORAGE_KEY, defaultProgress } from '../../src/progress/store.js'
import { localDateString, addDays } from '../../src/lib/dates.js'
import { installFakeRunner } from '../helpers/fakeRunner.js'

vi.mock('mermaid', () => ({ default: { initialize: vi.fn(), render: vi.fn(async () => ({ svg: '' })) } }))

const content = loadContent()
const lessons = content.allLessons()
const today = localDateString()
const saved = () => JSON.parse(window.localStorage.getItem(STORAGE_KEY))

function renderReview(reviews, extra = {}) {
  const p = { ...defaultProgress(), reviews, ...extra }
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(p))
  installFakeRunner(() => ({ ok: true, stdout: '', error: null }))
  return render(
    <MemoryRouter initialEntries={['/review']}>
      <AppRoutes />
    </MemoryRouter>,
  )
}

const cardId = (lesson, n = 1) => `${lesson.id}#card${n}`

describe('Review page', () => {
  it('shows the front, then the answer when asked', async () => {
    const lesson = lessons[0]
    renderReview({ [cardId(lesson)]: { lessonId: lesson.id, box: 0, due: today } })
    const card = lesson.quiz.flashcards[0]
    expect(screen.getByText(card.front)).toBeInTheDocument()
    expect(screen.queryByText(card.back)).not.toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Show answer' }))
    expect(screen.getByText(card.back)).toBeInTheDocument()
  })

  it('Good on a box-2 item moves it to box 3, due in 14 days', async () => {
    const lesson = lessons[0]
    renderReview({ [cardId(lesson)]: { lessonId: lesson.id, box: 2, due: today } })
    await userEvent.click(screen.getByRole('button', { name: 'Show answer' }))
    await userEvent.click(screen.getByRole('button', { name: /^Good/ }))
    expect(saved().reviews[cardId(lesson)]).toEqual({ lessonId: lesson.id, box: 3, due: addDays(today, 14) })
  })

  it('Again sends it back to box 0 and the lesson needs practice', async () => {
    const lesson = lessons[0]
    renderReview({ [cardId(lesson)]: { lessonId: lesson.id, box: 3, due: today } })
    await userEvent.click(screen.getByRole('button', { name: 'Show answer' }))
    await userEvent.click(screen.getByRole('button', { name: /^Again/ }))
    expect(saved().reviews[cardId(lesson)].box).toBe(0)
    expect(saved().lessons[lesson.id].needsPractice).toBe(true)
  })

  it('finishing the queue says Done for today', async () => {
    const lesson = lessons[0]
    renderReview({ [cardId(lesson)]: { lessonId: lesson.id, box: 0, due: today } })
    await userEvent.click(screen.getByRole('button', { name: 'Show answer' }))
    await userEvent.click(screen.getByRole('button', { name: /^Good/ }))
    expect(screen.getByText(/Done for today\./)).toBeInTheDocument()
  })

  it('with nothing due it says so and gives the next date', () => {
    const lesson = lessons[0]
    const next = addDays(today, 3)
    renderReview({ [cardId(lesson)]: { lessonId: lesson.id, box: 1, due: next } })
    expect(screen.getByText('Nothing to review today.')).toBeInTheDocument()
    expect(screen.getByText(new RegExp(`Next review: ${next}`))).toBeInTheDocument()
  })

  it('the nav shows how many reviews are due', () => {
    const reviews = {}
    lessons.slice(0, 3).forEach((l) => (reviews[cardId(l)] = { lessonId: l.id, box: 0, due: today }))
    renderReview(reviews)
    expect(screen.getByRole('link', { name: 'Review, 3 due' })).toHaveAttribute('href', '/review')
  })

  it('a problem item offers to re-solve it in review mode', () => {
    const lesson = lessons[0]
    const id = `${lesson.id}#problem:say-hello`
    renderReview({ [id]: { lessonId: lesson.id, box: 0, due: today } })
    expect(screen.getByText('Re-solve: Say hello')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Solve it again' })).toHaveAttribute(
      'href',
      `/problems/say-hello?review=${encodeURIComponent(id)}`,
    )
  })

  it('an item whose lesson was removed is skipped, not shown as an error', () => {
    renderReview({ 'gone#card1': { lessonId: 'gone', box: 0, due: today } })
    expect(screen.getByText('Nothing to review today.')).toBeInTheDocument()
  })
})
