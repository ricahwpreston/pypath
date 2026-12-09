import { describe, it, expect } from 'vitest'
import { INTERVALS, newReviewItem, rateItem, dueItems, applyRating } from '../../src/progress/leitner.js'
import { defaultProgress } from '../../src/progress/store.js'

const today = '2026-12-10'

describe('leitner review schedule', () => {
  it('intervals are 1, 3, 7, 14, 30, 60 days', () => {
    expect(INTERVALS).toEqual([1, 3, 7, 14, 30, 60])
  })

  it('a new item starts in box 0, due tomorrow', () => {
    expect(newReviewItem('l1', today)).toEqual({ lessonId: 'l1', box: 0, due: '2026-12-11' })
  })

  it('good moves up one box', () => {
    expect(rateItem({ lessonId: 'l1', box: 2, due: today }, 'good', today)).toEqual({
      lessonId: 'l1',
      box: 3,
      due: '2026-12-24',
    })
  })

  it('easy moves up two boxes, capped at box 5', () => {
    expect(rateItem({ lessonId: 'l1', box: 4, due: today }, 'easy', today)).toEqual({
      lessonId: 'l1',
      box: 5,
      due: '2027-02-08',
    })
  })

  it('again goes back to box 0, due tomorrow', () => {
    expect(rateItem({ lessonId: 'l1', box: 4, due: today }, 'again', today)).toEqual({
      lessonId: 'l1',
      box: 0,
      due: '2026-12-11',
    })
  })

  it('hard keeps the box and waits that box\'s interval', () => {
    expect(rateItem({ lessonId: 'l1', box: 2, due: today }, 'hard', today)).toEqual({
      lessonId: 'l1',
      box: 2,
      due: '2026-12-17',
    })
  })

  it('dueItems returns only items due today or earlier', () => {
    const reviews = {
      a: { lessonId: 'l1', box: 0, due: '2026-12-09' },
      b: { lessonId: 'l1', box: 0, due: '2026-12-10' },
      c: { lessonId: 'l1', box: 0, due: '2026-12-11' },
    }
    expect(dueItems(reviews, today).map(([id]) => id)).toEqual(['a', 'b'])
  })

  it('applyRating "again" marks the lesson as needing practice', () => {
    const p = defaultProgress()
    p.reviews['l1#card1'] = { lessonId: 'l1', box: 3, due: today }
    p.lessons.l1 = { completed: true }
    const next = applyRating(p, 'l1#card1', 'again', today)
    expect(next.reviews['l1#card1'].box).toBe(0)
    expect(next.lessons.l1.needsPractice).toBe(true)
    expect(p.reviews['l1#card1'].box).toBe(3) // original untouched
  })

  it('applyRating "good" leaves needsPractice alone', () => {
    const p = defaultProgress()
    p.reviews['l1#card1'] = { lessonId: 'l1', box: 0, due: today }
    p.lessons.l1 = { completed: true }
    expect(applyRating(p, 'l1#card1', 'good', today).lessons.l1.needsPractice).toBeFalsy()
  })
})
