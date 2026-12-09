import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { AppRoutes } from '../../src/App.jsx'
import { loadContent } from '../../src/content/loadContent.js'
import { STORAGE_KEY } from '../../src/progress/store.js'
import { installFakeRunner } from '../helpers/fakeRunner.js'

vi.mock('mermaid', () => ({
  default: {
    initialize: vi.fn(),
    render: vi.fn(async () => ({ svg: '<svg data-testid="mermaid-svg"></svg>' })),
  },
}))

const content = loadContent()
const lesson = content.units[0].lessons[0]
const url = `/learn/${lesson.unitId}/${lesson.slug}`

function renderAt(path) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <AppRoutes />
    </MemoryRouter>,
  )
}

const saved = () => JSON.parse(window.localStorage.getItem(STORAGE_KEY))

describe('lesson page', () => {
  beforeEach(() => {
    installFakeRunner(() => ({ ok: true, stdout: 'hi\n', error: null }))
  })

  it('shows the title and every section in order', async () => {
    renderAt(url)
    expect(screen.getByRole('heading', { level: 1, name: lesson.title })).toBeInTheDocument()
    const headings = screen.getAllByRole('heading', { level: 2 }).map((h) => h.textContent)
    expect(headings).toEqual([
      'Why this matters',
      'The big idea',
      'Picture it',
      'Watch it',
      'Step through it',
      'Try it',
      'Common mistakes',
      'Quick check',
      'Practice',
      'Cheat sheet',
    ])
  })

  it('has a 10-step progress strip linking to each part', () => {
    renderAt(url)
    const strip = screen.getByRole('navigation', { name: 'Lesson steps' })
    const links = strip.querySelectorAll('a')
    expect(links).toHaveLength(10)
    expect(links[0]).toHaveAttribute('href', '#why')
    expect(links[9]).toHaveAttribute('href', '#cheat-sheet')
  })

  it('a python run block shows a Run button that runs the code', async () => {
    const runner = installFakeRunner(() => ({ ok: true, stdout: 'Hello\n', error: null }))
    renderAt(url)
    const runButtons = screen.getAllByRole('button', { name: 'Run' })
    expect(runButtons.length).toBeGreaterThan(0)
    await userEvent.click(runButtons[0])
    expect(runner.run).toHaveBeenCalledWith(expect.objectContaining({ mode: 'code' }))
    expect(await screen.findByText('Hello')).toBeInTheDocument()
  })

  it('a mermaid block renders as a diagram', async () => {
    renderAt(url)
    expect(await screen.findByTestId('mermaid-svg')).toBeInTheDocument()
  })

  it('embeds the lesson video without tracking cookies, with a title', () => {
    renderAt(url)
    const frame = screen.getByTitle(`Video: ${lesson.title}`)
    expect(frame.getAttribute('src')).toMatch(/^https:\/\/www\.youtube-nocookie\.com\/embed\/x7X9w_GIm1s/)
    expect(screen.getByRole('link', { name: 'Open the video on YouTube' })).toBeInTheDocument()
  })

  it('opening a lesson marks it as visited', () => {
    renderAt(url)
    expect(saved().lessons[lesson.id].visited).toBe(true)
  })

  it('Mark complete adds one review per flashcard and confirms', async () => {
    renderAt(url)
    await userEvent.click(screen.getByRole('button', { name: 'Mark complete' }))
    const reviews = saved().reviews
    lesson.quiz.flashcards.forEach((_, i) => {
      expect(reviews[`${lesson.id}#card${i + 1}`]).toMatchObject({ lessonId: lesson.id, box: 0 })
    })
    expect(saved().lessons[lesson.id].completed).toBe(true)
    expect(screen.getByRole('status')).toHaveTextContent('Lesson complete.')
    const next = content.allLessons()[1]
    if (next) expect(screen.getByRole('link', { name: `Next: ${next.title}` })).toBeInTheDocument()
  })

  it('marking complete twice does not reset review progress', async () => {
    renderAt(url)
    await userEvent.click(screen.getByRole('button', { name: 'Mark complete' }))
    const first = saved().reviews[`${lesson.id}#card1`]
    await userEvent.click(screen.getByRole('button', { name: 'Mark complete' }))
    expect(saved().reviews[`${lesson.id}#card1`]).toEqual(first)
  })

  it('an unknown lesson shows Page not found', () => {
    renderAt('/learn/00-start-here/99-nope')
    expect(screen.getByRole('heading', { name: 'Page not found' })).toBeInTheDocument()
  })
})
