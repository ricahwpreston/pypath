import { describe, it, expect } from 'vitest'
import {
  DAILY_REVIEW_LIMIT,
  todaysQueue,
  describeItem,
  rateReview,
  nextDueDate,
  gapLabel,
} from '../../src/progress/reviewQueue.js'
import { defaultProgress } from '../../src/progress/store.js'
import { loadContent } from '../../src/content/loadContent.js'

const today = '2026-12-10'

function withReviews(n, due = '2026-12-09') {
  const p = defaultProgress()
  for (let i = 0; i < n; i++) {
    const day = String(1 + (i % 9)).padStart(2, '0')
    p.reviews[`l${i}#card1`] = { lessonId: `l${i}`, box: 0, due: due ?? `2026-12-${day}` }
  }
  return p
}

describe('review queue', () => {
  it('the daily limit is 20', () => {
    expect(DAILY_REVIEW_LIMIT).toBe(20)
  })

  it('25 due items: 20 today, 5 for later, oldest first', () => {
    const p = withReviews(25, null)
    const { items, laterCount } = todaysQueue(p, today)
    expect(items).toHaveLength(20)
    expect(laterCount).toBe(5)
    const dues = items.map(([, item]) => item.due)
    expect([...dues].sort()).toEqual(dues)
  })

  it('items due tomorrow are not included', () => {
    const p = defaultProgress()
    p.reviews['a#card1'] = { lessonId: 'a', box: 0, due: '2026-12-11' }
    expect(todaysQueue(p, today).items).toEqual([])
  })

  it('reviews already done today count toward the limit', () => {
    let p = withReviews(25)
    p = { ...p, reviewLog: { [today]: 18 } }
    expect(todaysQueue(p, today).items).toHaveLength(2)
  })

  it('rateReview updates the box and logs one review for today', () => {
    const p = withReviews(1)
    const next = rateReview(p, 'l0#card1', 'good', today)
    expect(next.reviews['l0#card1']).toEqual({ lessonId: 'l0', box: 1, due: '2026-12-13' })
    expect(next.reviewLog[today]).toBe(1)
  })

  it('nextDueDate gives the earliest future review, or null', () => {
    const p = defaultProgress()
    expect(nextDueDate(p, today)).toBeNull()
    p.reviews['a#card1'] = { lessonId: 'a', box: 0, due: '2026-12-15' }
    p.reviews['b#card1'] = { lessonId: 'b', box: 0, due: '2026-12-12' }
    expect(nextDueDate(p, today)).toBe('2026-12-12')
  })

  it('gapLabel describes when an item would come back', () => {
    const item = { lessonId: 'a', box: 2, due: today }
    expect(gapLabel(item, 'again', today)).toBe('tomorrow')
    expect(gapLabel(item, 'hard', today)).toBe('in 7 days')
    expect(gapLabel(item, 'good', today)).toBe('in 14 days')
  })
})

describe('describeItem', () => {
  const content = loadContent()
  const lesson = content.allLessons()[0]

  it('finds a flashcard by lesson id and card number', () => {
    const d = describeItem(`${lesson.id}#card1`, content)
    expect(d.kind).toBe('card')
    expect(d.lesson).toBe(lesson)
    expect(d.card).toEqual(lesson.quiz.flashcards[0])
  })

  it('finds a problem item', () => {
    const d = describeItem(`${lesson.id}#problem:say-hello`, content)
    expect(d.kind).toBe('problem')
    expect(d.problem.id).toBe('say-hello')
  })

  it('unknown or removed items give null instead of crashing', () => {
    expect(describeItem('nope#card1', content)).toBeNull()
    expect(describeItem(`${lesson.id}#card99`, content)).toBeNull()
    expect(describeItem(`${lesson.id}#problem:nope`, content)).toBeNull()
    expect(describeItem('garbage', content)).toBeNull()
  })
})
