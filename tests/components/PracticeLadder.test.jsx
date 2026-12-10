import { describe, it, expect, vi } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import PracticeLadder from '../../src/components/PracticeLadder.jsx'
import MasteryLabel from '../../src/components/MasteryLabel.jsx'
import { ProgressProvider, useProgress } from '../../src/progress/ProgressContext.jsx'
import { lessonMastery } from '../../src/progress/mastery.js'
import { STORAGE_KEY } from '../../src/progress/store.js'
import { installFakeRunner } from '../helpers/fakeRunner.js'

vi.mock('../../src/components/CodeEditor.jsx', () => ({
  default: ({ value, onChange, label }) => (
    <textarea aria-label={label} value={value} onChange={(e) => onChange(e.target.value)} />
  ),
}))

const lesson = {
  id: 'l1',
  practice: {
    practice: [
      { type: 'predict', code: 'print(1)\nprint(2)', answer: '1\n2\n' },
      { type: 'fill', prompt: 'Fill the blank.', code: 'x = ____', tests: 'check(x, 1)', solution: 'x = 1' },
      { type: 'fix', prompt: 'Fix the bug.', code: 'x = 2', tests: 'check(x, 1)', solution: 'x = 1' },
      { type: 'write', problem: 'say-hello' },
    ],
  },
}
const meta = { ladderSize: 4, writeProblemIds: ['say-hello'] }
const problems = { 'say-hello': { id: 'say-hello', title: 'Say hello' } }

function Level() {
  const { progress } = useProgress()
  return <MasteryLabel level={lessonMastery('l1', progress, meta)} />
}

function setup(seed) {
  if (seed) window.localStorage.setItem(STORAGE_KEY, JSON.stringify(seed))
  return render(
    <MemoryRouter>
      <ProgressProvider>
        <Level />
        <PracticeLadder lesson={lesson} problemById={problems} />
      </ProgressProvider>
    </MemoryRouter>,
  )
}

const saved = () => JSON.parse(window.localStorage.getItem(STORAGE_KEY))

describe('PracticeLadder', () => {
  it('lists every rung with its kind and status in words', () => {
    installFakeRunner(() => ({}))
    setup()
    const rungs = screen.getAllByRole('listitem').filter((li) => li.dataset.rung)
    expect(rungs).toHaveLength(4)
    expect(rungs[0]).toHaveTextContent('Predict the output')
    expect(rungs[1]).toHaveTextContent('Fill in the blank')
    expect(rungs[2]).toHaveTextContent('Fix the bug')
    expect(rungs[3]).toHaveTextContent('Write it yourself')
    expect(rungs[0]).toHaveTextContent('Not passed yet')
  })

  it('a correct prediction passes the rung', async () => {
    installFakeRunner(() => ({ ok: true, stdout: '1\n2\n', error: null }))
    setup()
    await userEvent.type(screen.getByLabelText('Your guess'), '1{enter}2')
    await userEvent.click(screen.getByRole('button', { name: 'Check my guess' }))
    expect(await screen.findByText('Matches! Python printed:')).toBeInTheDocument()
    expect(saved().lessons.l1.ladder).toEqual({ 0: true })
  })

  it('a wrong prediction shows the real output and does not pass', async () => {
    installFakeRunner(() => ({ ok: true, stdout: '1\n2\n', error: null }))
    setup()
    await userEvent.type(screen.getByLabelText('Your guess'), '12')
    await userEvent.click(screen.getByRole('button', { name: 'Check my guess' }))
    expect(await screen.findByText("Doesn't match yet. Python printed:")).toBeInTheDocument()
    expect(saved()?.lessons?.l1?.ladder).toBeUndefined()
  })

  it('a fix rung passes when every test passes, and the mastery label updates', async () => {
    const runner = installFakeRunner(() => ({
      ok: true,
      stdout: '',
      error: null,
      results: [{ number: 1, passed: true, message: 'Test 1 passed' }],
    }))
    setup({
      version: 1,
      lessons: { l1: { visited: true, quizBest: 1, ladder: { 0: true } } },
      problems: {},
      reviews: {},
      streak: { last: null, count: 0 },
      settings: {},
    })
    expect(screen.getByTestId('mastery-label')).toHaveTextContent('Learning')
    const fixRung = screen.getAllByRole('listitem').find((li) => li.dataset.rung === '2')
    await userEvent.click(within(fixRung).getByRole('button', { name: 'Submit' }))
    expect(runner.run).toHaveBeenCalledWith({ mode: 'tests', code: 'x = 2', tests: 'check(x, 1)' })
    expect(await within(fixRung).findByText('All 1 tests passed')).toBeInTheDocument()
    expect(saved().lessons.l1.ladder).toEqual({ 0: true, 2: true })
    expect(screen.getByTestId('mastery-label')).toHaveTextContent('Practicing')
  })

  it('the write rung links to its problem and passes once the problem is solved', () => {
    installFakeRunner(() => ({}))
    setup({
      version: 1,
      lessons: {},
      problems: { 'say-hello': { status: 'solved' } },
      reviews: {},
      streak: { last: null, count: 0 },
      settings: {},
    })
    const writeRung = screen.getAllByRole('listitem').find((li) => li.dataset.rung === '3')
    expect(within(writeRung).getByRole('link', { name: 'Open problem: Say hello' })).toHaveAttribute('href', '/problems/say-hello')
    expect(writeRung).toHaveTextContent('Passed')
  })
})

describe('PracticeLadder while Python loads', () => {
  it('shows the loading message once, above the ladder', async () => {
    const { LOADING_MESSAGE } = await import('../../src/runner/runPython.js')
    installFakeRunner(() => ({}), 'loading')
    setup()
    expect(screen.getAllByText(LOADING_MESSAGE)).toHaveLength(1)
  })
})
