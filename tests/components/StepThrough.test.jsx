import { describe, it, expect, beforeEach } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import StepThrough from '../../src/components/StepThrough.jsx'
import { installFakeRunner } from '../helpers/fakeRunner.js'

const code = 'x = 1\nnums = [4, 7]\nprint(x)\n'
const trace = {
  steps: [
    { line: 1, vars: {}, stdout: '' },
    { line: 2, vars: { x: 1 }, stdout: '' },
    { line: 3, vars: { x: 1, nums: { type: 'list', items: [4, 7] } }, stdout: '' },
    { line: null, vars: { x: 1, nums: { type: 'list', items: [4, 7] } }, stdout: '1\n' },
  ],
  error: null,
  truncated: false,
}

describe('StepThrough', () => {
  let runner
  beforeEach(() => {
    runner = installFakeRunner(() => trace)
  })

  async function start() {
    render(<StepThrough code={code} />)
    await userEvent.click(screen.getByRole('button', { name: 'Run steps' }))
    return screen.findByText('Step 1 of 4')
  }

  it('asks the runner for a trace of the code', async () => {
    await start()
    expect(runner.run).toHaveBeenCalledWith({ mode: 'trace', code })
  })

  it('highlights the line about to run and moves with Next', async () => {
    await start()
    const lines = screen.getAllByTestId('step-line')
    expect(lines[0]).toHaveAttribute('aria-current', 'step')
    expect(screen.getByText('Line 1 runs next')).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Next' }))
    expect(screen.getAllByTestId('step-line')[1]).toHaveAttribute('aria-current', 'step')
    expect(screen.getAllByTestId('step-line')[0]).not.toHaveAttribute('aria-current')
  })

  it('Previous is disabled on the first step', async () => {
    await start()
    expect(screen.getByRole('button', { name: 'Previous' })).toBeDisabled()
  })

  it('shows variables, and draws lists as boxes with their index', async () => {
    await start()
    await userEvent.click(screen.getByRole('button', { name: 'Next' }))
    const vars = screen.getByRole('table', { name: 'Variables' })
    expect(within(vars).getByText('x')).toBeInTheDocument()
    expect(within(vars).getByText('1')).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Next' }))
    const list = screen.getByRole('list', { name: 'nums: list of 2 items' })
    const boxes = within(list).getAllByRole('listitem')
    expect(boxes).toHaveLength(2)
    expect(boxes[1]).toHaveTextContent('index 1')
    expect(boxes[1]).toHaveTextContent('7')
  })

  it('the last step says the program finished and shows what was printed', async () => {
    await start()
    for (let i = 0; i < 3; i++) await userEvent.click(screen.getByRole('button', { name: 'Next' }))
    expect(screen.getByText('Program finished')).toBeInTheDocument()
    expect(screen.getByTestId('step-stdout')).toHaveTextContent('1')
    expect(screen.getByRole('button', { name: 'Next' })).toBeDisabled()
  })

  it('explains when the code stops with an error', async () => {
    installFakeRunner(() => ({ steps: [{ line: 1, vars: {}, stdout: '' }], error: 'ZeroDivisionError: division by zero (line 1)', truncated: false }))
    render(<StepThrough code="1/0" />)
    await userEvent.click(screen.getByRole('button', { name: 'Run steps' }))
    expect(await screen.findByText(/ZeroDivisionError: division by zero \(line 1\)/)).toBeInTheDocument()
  })
})

describe('StepThrough call stack', () => {
  it('shows the call stack with the running call on top', async () => {
    installFakeRunner(() => ({
      steps: [
        { line: 6, vars: {}, stdout: '', stack: [{ name: '<module>', line: 6 }] },
        {
          line: 2,
          vars: { n: 1 },
          stdout: '',
          stack: [
            { name: '<module>', line: 6 },
            { name: 'fact', line: 4 },
            { name: 'fact', line: 4 },
            { name: 'fact', line: 2 },
          ],
        },
        { line: null, vars: { result: 6 }, stdout: '', stack: [] },
      ],
      error: null,
      truncated: false,
    }))
    render(<StepThrough code={'def fact(n):\n    if n <= 1:\n        return 1\n    return n * fact(n - 1)\n\nresult = fact(3)\n'} />)
    await userEvent.click(screen.getByRole('button', { name: 'Run steps' }))
    await screen.findByText('Step 1 of 3')
    await userEvent.click(screen.getByRole('button', { name: 'Next' }))
    const stack = screen.getByRole('list', { name: 'Call stack' })
    const frames = within(stack).getAllByRole('listitem')
    expect(frames).toHaveLength(4)
    expect(frames[0]).toHaveTextContent('fact(), line 2')
    expect(frames[0]).toHaveTextContent('running now')
    expect(frames[3]).toHaveTextContent('main program, line 6')
  })

  it('code without function calls shows no call stack panel', async () => {
    installFakeRunner(() => trace)
    render(<StepThrough code={code} />)
    await userEvent.click(screen.getByRole('button', { name: 'Run steps' }))
    await screen.findByText('Step 1 of 4')
    expect(screen.queryByRole('list', { name: 'Call stack' })).not.toBeInTheDocument()
  })
})
