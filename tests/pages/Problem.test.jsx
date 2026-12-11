import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { AppRoutes } from '../../src/App.jsx'
import { loadContent } from '../../src/content/loadContent.js'
import { STORAGE_KEY } from '../../src/progress/store.js'
import { installFakeRunner } from '../helpers/fakeRunner.js'
import { problemsInPattern } from '../../src/content/patterns.js'

vi.mock('../../src/components/CodeEditor.jsx', () => ({
  default: ({ value, onChange, label }) => (
    <textarea aria-label={label} value={value} onChange={(e) => onChange(e.target.value)} />
  ),
}))
vi.mock('mermaid', () => ({ default: { initialize: vi.fn(), render: vi.fn(async () => ({ svg: '' })) } }))

const content = loadContent()
const problem = content.problemById['say-hello']

const allPass = () => ({
  ok: true,
  stdout: '',
  error: null,
  results: [{ number: 1, passed: true, message: 'Test 1 passed' }],
})
const oneFail = () => ({
  ok: false,
  stdout: '',
  error: null,
  results: [{ number: 1, passed: false, message: "Test 1 expected 'Hello, PyPath!' but got ''" }],
})

function renderAt(path) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <AppRoutes />
    </MemoryRouter>,
  )
}
const saved = () => JSON.parse(window.localStorage.getItem(STORAGE_KEY))

describe('problem page', () => {
  it('shows the description, starter code and difficulty in words', () => {
    installFakeRunner(allPass)
    renderAt('/problems/say-hello')
    expect(screen.getByRole('heading', { level: 1, name: problem.title })).toBeInTheDocument()
    expect(screen.getByText('Easy')).toBeInTheDocument()
    expect(screen.getByLabelText('Your solution')).toHaveValue(problem.starter)
  })

  it('Hint reveals one hint at a time and counts it', async () => {
    installFakeRunner(allPass)
    renderAt('/problems/say-hello')
    await userEvent.click(screen.getByRole('button', { name: `Show hint 1 of ${problem.hints.length}` }))
    expect(screen.getByText(problem.hints[0])).toBeInTheDocument()
    expect(screen.queryByText(problem.hints[1])).not.toBeInTheDocument()
    expect(saved().problems['say-hello'].hintsUsed).toBe(1)
  })

  it('the solution is locked until the first Submit', async () => {
    installFakeRunner(oneFail)
    renderAt('/problems/say-hello')
    expect(screen.getByRole('button', { name: 'Show solution' })).toBeDisabled()
    await userEvent.click(screen.getByRole('button', { name: 'Submit' }))
    expect(await screen.findByText('0 of 1 tests passed')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Show solution' })).toBeEnabled()
    expect(saved().problems['say-hello'].status).toBe('attempted')
  })

  it('submitting without editing keeps the starter code in the editor', async () => {
    installFakeRunner(oneFail)
    renderAt('/problems/say-hello')
    await userEvent.click(screen.getByRole('button', { name: 'Submit' }))
    await screen.findByText('0 of 1 tests passed')
    expect(screen.getByLabelText('Your solution')).toHaveValue(problem.starter)
  })

  it("I'm stuck unlocks the solution after an inline confirm", async () => {
    installFakeRunner(oneFail)
    renderAt('/problems/say-hello')
    await userEvent.click(screen.getByRole('button', { name: "I'm stuck" }))
    await userEvent.click(screen.getByRole('button', { name: 'Yes, show it' }))
    expect(screen.getByText(/return "Hello, PyPath!"/)).toBeInTheDocument()
    expect(saved().problems['say-hello'].solutionOpened).toBe(true)
  })

  it('all tests passing marks it solved; using a hint means not "without hints"', async () => {
    installFakeRunner(allPass)
    renderAt('/problems/say-hello')
    await userEvent.click(screen.getByRole('button', { name: /Show hint 1/ }))
    await userEvent.click(screen.getByRole('button', { name: 'Submit' }))
    expect(await screen.findByText('All 1 tests passed')).toBeInTheDocument()
    expect(saved().problems['say-hello']).toMatchObject({ status: 'solved', solvedWithoutHints: false })
  })

  it('solving without hints passes the write rung of every lesson that uses it', async () => {
    installFakeRunner(allPass)
    renderAt('/problems/say-hello')
    await userEvent.click(screen.getByRole('button', { name: 'Submit' }))
    await screen.findByText('All 1 tests passed')
    expect(saved().problems['say-hello'].solvedWithoutHints).toBe(true)
    const lesson = content.allLessons().find((l) => l.practice.practice.some((i) => i.problem === 'say-hello'))
    const index = lesson.practice.practice.findIndex((i) => i.problem === 'say-hello')
    expect(saved().lessons[lesson.id].ladder[index]).toBe(true)
  })

  it('code and notes are saved as you type', async () => {
    installFakeRunner(allPass)
    renderAt('/problems/say-hello')
    await userEvent.type(screen.getByLabelText('My notes'), 'use return')
    expect(saved().problems['say-hello'].notes).toBe('use return')
  })

  it('an unknown problem shows Page not found', () => {
    installFakeRunner(allPass)
    renderAt('/problems/nope')
    expect(screen.getByRole('heading', { name: 'Page not found' })).toBeInTheDocument()
  })
})

describe('problems list', () => {
  it('lists every problem with its status in words and links to it', () => {
    installFakeRunner(allPass)
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        version: 1,
        lessons: {},
        problems: { 'say-hello': { status: 'solved' } },
        reviews: {},
        streak: { last: null, count: 0 },
        settings: {},
      }),
    )
    renderAt('/problems')
    const rows = document.querySelectorAll('table tbody tr')
    expect(rows).toHaveLength(Object.keys(content.problemById).length)
    expect(screen.getByRole('link', { name: 'Say hello' })).toHaveAttribute('href', '/problems/say-hello')
    expect(screen.getByRole('link', { name: 'Say hello' }).closest('tr')).toHaveTextContent('Solved')
  })
})

describe('problems as reviews', () => {
  const lessonUsing = (id) =>
    content.allLessons().find((l) => l.practice.practice.some((i) => i.type === 'write' && i.problem === id))

  it('the first solve adds exactly one review item; solving again adds no more', async () => {
    installFakeRunner(allPass)
    renderAt('/problems/say-hello')
    await userEvent.click(screen.getByRole('button', { name: 'Submit' }))
    await screen.findByText('All 1 tests passed')
    await userEvent.click(screen.getByRole('button', { name: 'Submit' }))
    await screen.findByText('All 1 tests passed')
    const ids = Object.keys(saved().reviews).filter((id) => id.endsWith('#problem:say-hello'))
    expect(ids).toEqual([`${lessonUsing('say-hello').id}#problem:say-hello`])
    expect(saved().reviews[ids[0]].box).toBe(0)
  })

  function seedReview(code = 'def say_hello():\n    return "old answer"\n') {
    const itemId = `${lessonUsing('say-hello').id}#problem:say-hello`
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        version: 1,
        lessons: {},
        problems: { 'say-hello': { status: 'solved', code, solvedWithoutHints: true, hintsUsed: 0 } },
        reviews: { [itemId]: { lessonId: lessonUsing('say-hello').id, box: 1, due: '2000-01-01' } },
        reviewLog: {},
        streak: { last: null, count: 0 },
        settings: {},
      }),
    )
    return { itemId, code }
  }

  it('review mode starts from the starter code, not your saved answer', () => {
    installFakeRunner(allPass)
    const { itemId } = seedReview()
    renderAt(`/problems/say-hello?review=${encodeURIComponent(itemId)}`)
    expect(screen.getByText('Review: solve it again from scratch')).toBeInTheDocument()
    expect(screen.getByLabelText('Your solution')).toHaveValue(problem.starter)
  })

  it('passing in review mode moves the item up and keeps your saved answer', async () => {
    installFakeRunner(allPass)
    const { itemId, code } = seedReview()
    renderAt(`/problems/say-hello?review=${encodeURIComponent(itemId)}`)
    await userEvent.type(screen.getByLabelText('Your solution'), '# new')
    await userEvent.click(screen.getByRole('button', { name: 'Submit' }))
    await screen.findByText('All 1 tests passed')
    expect(saved().reviews[itemId].box).toBe(2)
    expect(saved().problems['say-hello'].code).toBe(code)
    expect(screen.getByRole('link', { name: 'Back to Review' })).toHaveAttribute('href', '/review')
  })

  it('opening the solution in review mode rates it Again', async () => {
    installFakeRunner(oneFail)
    const { itemId } = seedReview()
    renderAt(`/problems/say-hello?review=${encodeURIComponent(itemId)}`)
    await userEvent.click(screen.getByRole('button', { name: 'Show solution' }))
    expect(saved().reviews[itemId].box).toBe(0)
    expect(screen.getByText(/return "Hello, PyPath!"/)).toBeInTheDocument()
  })
})

describe('working through a pattern', () => {
  it('names the pattern, links to it, and links to the next problem in it', () => {
    installFakeRunner(allPass)
    const order = content.units.flatMap((u) => u.problems).filter((p) => p.pattern === 'sliding-window')
    const first = order.find((p) => p.difficulty === 'easy')
    renderAt(`/problems/${first.id}`)
    expect(screen.getByRole('link', { name: 'Sliding window' })).toHaveAttribute(
      'href',
      '/problems?pattern=sliding-window',
    )
    const next = screen.getByRole('link', { name: /^Next in this pattern/ })
    expect(next.getAttribute('href')).toMatch(/^\/problems\//)
    expect(next.getAttribute('href')).not.toBe(`/problems/${first.id}`)
  })

  it('the last problem of a pattern says so', () => {
    installFakeRunner(allPass)
    const last = problemsInPattern(content, 'sweep-line').at(-1)
    renderAt(`/problems/${last.id}`)
    expect(screen.queryByRole('link', { name: /^Next in this pattern/ })).not.toBeInTheDocument()
    expect(screen.getByText(/last problem in Sweep line/)).toBeInTheDocument()
  })
})

describe('a practice-set problem page', () => {
  it('shows its practice set instead of a unit', () => {
    installFakeRunner(allPass)
    renderAt('/problems/pivot-index')
    expect(screen.getByText(/Practice set: Arrays/)).toBeInTheDocument()
    expect(screen.queryByText(/Unit -1/)).not.toBeInTheDocument()
  })
})
