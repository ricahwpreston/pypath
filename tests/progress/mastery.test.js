import { describe, it, expect } from 'vitest'
import { lessonMastery, unitMastery, MASTERY_LABELS } from '../../src/progress/mastery.js'
import { defaultProgress } from '../../src/progress/store.js'

const meta = { ladderSize: 4, writeProblemIds: ['p1'] }

function withLesson(lesson, extra = {}) {
  const p = defaultProgress()
  p.lessons.l1 = lesson
  Object.assign(p, extra)
  return p
}

const allLadder = { 0: true, 1: true, 2: true, 3: true }
const solvedClean = { p1: { status: 'solved', solvedWithoutHints: true } }

describe('lesson mastery', () => {
  it('not started is new', () => {
    expect(lessonMastery('l1', defaultProgress(), meta)).toBe('new')
  })

  it('visited only is learning', () => {
    expect(lessonMastery('l1', withLesson({ visited: true }), meta)).toBe('learning')
  })

  it('quiz 80% and half the ladder is practicing', () => {
    const p = withLesson({ visited: true, quizBest: 0.8, ladder: { 0: true, 1: true } })
    expect(lessonMastery('l1', p, meta)).toBe('practicing')
  })

  it('quiz just under 80% stays learning', () => {
    const p = withLesson({ visited: true, quizBest: 0.79, ladder: { 0: true, 1: true } })
    expect(lessonMastery('l1', p, meta)).toBe('learning')
  })

  it('whole ladder plus a write problem solved without hints is proficient', () => {
    const p = withLesson({ visited: true, quizBest: 1, ladder: allLadder }, { problems: solvedClean })
    expect(lessonMastery('l1', p, meta)).toBe('proficient')
  })

  it('write problem solved with hints is not enough for proficient', () => {
    const p = withLesson(
      { visited: true, quizBest: 1, ladder: allLadder },
      { problems: { p1: { status: 'solved', solvedWithoutHints: false } } },
    )
    expect(lessonMastery('l1', p, meta)).toBe('practicing')
  })

  it('proficient with every review item in box 3 or higher is mastered', () => {
    const p = withLesson(
      { visited: true, quizBest: 1, ladder: allLadder, completed: true },
      {
        problems: solvedClean,
        reviews: {
          'l1#card1': { lessonId: 'l1', box: 3, due: '2027-01-01' },
          'l1#card2': { lessonId: 'l1', box: 5, due: '2027-01-01' },
          'l2#card1': { lessonId: 'l2', box: 0, due: '2027-01-01' },
        },
      },
    )
    expect(lessonMastery('l1', p, meta)).toBe('mastered')
  })

  it('one review item below box 3 keeps it proficient', () => {
    const p = withLesson(
      { visited: true, quizBest: 1, ladder: allLadder, completed: true },
      {
        problems: solvedClean,
        reviews: {
          'l1#card1': { lessonId: 'l1', box: 3, due: '2027-01-01' },
          'l1#card2': { lessonId: 'l1', box: 2, due: '2027-01-01' },
        },
      },
    )
    expect(lessonMastery('l1', p, meta)).toBe('proficient')
  })

  it('no review items yet stays proficient', () => {
    const p = withLesson({ visited: true, quizBest: 1, ladder: allLadder }, { problems: solvedClean })
    expect(lessonMastery('l1', p, meta)).toBe('proficient')
  })

  it('needsPractice drops back to practicing', () => {
    const p = withLesson(
      { visited: true, quizBest: 1, ladder: allLadder, needsPractice: true },
      { problems: solvedClean },
    )
    expect(lessonMastery('l1', p, meta)).toBe('practicing')
  })

  it('unit mastery is the lowest of its lessons', () => {
    const p = defaultProgress()
    p.lessons.a = { visited: true }
    const metas = { a: meta, b: meta }
    expect(unitMastery(['a', 'b'], p, metas)).toBe('new')
    p.lessons.b = { visited: true, quizBest: 0.9, ladder: { 0: true, 1: true } }
    expect(unitMastery(['a', 'b'], p, metas)).toBe('learning')
  })

  it('labels are words', () => {
    expect(MASTERY_LABELS).toEqual({
      new: 'New',
      learning: 'Learning',
      practicing: 'Practicing',
      proficient: 'Proficient',
      mastered: 'Mastered',
    })
  })
})
