import { useId, useState } from 'react'
import './practice.css'

// Quick check: one question at a time, with an explanation after each answer.
export default function Quiz({ questions, onFinish }) {
  const [index, setIndex] = useState(0)
  const [picked, setPicked] = useState(null)
  const [checked, setChecked] = useState(false)
  const [correct, setCorrect] = useState(0)
  const [finished, setFinished] = useState(false)
  const name = useId()

  if (questions.length === 0) return null

  if (finished) {
    const percent = Math.round((correct / questions.length) * 100)
    return (
      <div className="quiz">
        <p className="quiz-score">
          You got {correct} of {questions.length} right ({percent}%).
        </p>
        <p className="quiz-note">{percent >= 80 ? 'Nice. That counts toward Practicing.' : 'Reach 80% to move on to Practicing. Re-read the parts you missed, then try again.'}</p>
        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => {
            setIndex(0)
            setPicked(null)
            setChecked(false)
            setCorrect(0)
            setFinished(false)
          }}
        >
          Try again
        </button>
      </div>
    )
  }

  const question = questions[index]
  const isRight = picked === question.answer
  const last = index === questions.length - 1

  function check() {
    setChecked(true)
    if (isRight) setCorrect(correct + 1)
  }

  function next() {
    if (last) {
      setFinished(true)
      onFinish(correct / questions.length)
    } else {
      setIndex(index + 1)
      setPicked(null)
      setChecked(false)
    }
  }

  return (
    <div className="quiz">
      <p className="quiz-count">
        Question {index + 1} of {questions.length}
      </p>
      <fieldset className="quiz-question">
        <legend>{question.q}</legend>
        {question.choices.map((choice, i) => (
          <label key={i} className={`quiz-choice${checked && i === question.answer ? ' is-answer' : ''}`}>
            <input
              type="radio"
              name={name}
              checked={picked === i}
              disabled={checked}
              onChange={() => setPicked(i)}
            />
            <span>{choice}</span>
          </label>
        ))}
      </fieldset>
      {checked && (
        <p role="status" className={isRight ? 'quiz-feedback is-right' : 'quiz-feedback is-wrong'}>
          {isRight ? `Correct! ${question.why}` : `Not quite. The answer is "${question.choices[question.answer]}". ${question.why}`}
        </p>
      )}
      <div className="code-block-actions">
        {!checked ? (
          <button type="button" className="btn btn-primary" onClick={check} disabled={picked === null}>
            Check
          </button>
        ) : (
          <button type="button" className="btn btn-primary" onClick={next}>
            {last ? 'See my score' : 'Next question'}
          </button>
        )}
      </div>
    </div>
  )
}
