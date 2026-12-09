import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Quiz from '../../src/components/Quiz.jsx'

const questions = [0, 1, 2, 3, 4].map((n) => ({
  q: `Question ${n + 1}?`,
  choices: ['Right', 'Wrong'],
  answer: 0,
  why: `Because ${n + 1}.`,
}))

async function answer(choice) {
  await userEvent.click(screen.getByRole('radio', { name: choice }))
  await userEvent.click(screen.getByRole('button', { name: 'Check' }))
}

describe('Quiz', () => {
  it('shows one question at a time with labelled choices', () => {
    render(<Quiz questions={questions} onFinish={() => {}} />)
    expect(screen.getByRole('group', { name: 'Question 1?' })).toBeInTheDocument()
    expect(screen.queryByText('Question 2?')).not.toBeInTheDocument()
    expect(screen.getByText('Question 1 of 5')).toBeInTheDocument()
  })

  it('Check is disabled until a choice is picked', async () => {
    render(<Quiz questions={questions} onFinish={() => {}} />)
    expect(screen.getByRole('button', { name: 'Check' })).toBeDisabled()
  })

  it('says Correct or Not quite and explains why', async () => {
    render(<Quiz questions={questions} onFinish={() => {}} />)
    await answer('Wrong')
    expect(screen.getByRole('status')).toHaveTextContent('Not quite. The answer is "Right". Because 1.')
    await userEvent.click(screen.getByRole('button', { name: 'Next question' }))
    await answer('Right')
    expect(screen.getByRole('status')).toHaveTextContent('Correct! Because 2.')
  })

  it('4 of 5 correct reports a score of 0.8', async () => {
    const onFinish = vi.fn()
    render(<Quiz questions={questions} onFinish={onFinish} />)
    for (let i = 0; i < 5; i++) {
      await answer(i === 2 ? 'Wrong' : 'Right')
      await userEvent.click(screen.getByRole('button', { name: i === 4 ? 'See my score' : 'Next question' }))
    }
    expect(onFinish).toHaveBeenCalledWith(0.8)
    expect(screen.getByText('You got 4 of 5 right (80%).')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Try again' })).toBeInTheDocument()
  })
})
