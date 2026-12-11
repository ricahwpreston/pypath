import { describe, it, expect } from 'vitest'
import { recordSolved } from '../../src/progress/problems.js'
import { defaultProgress } from '../../src/progress/store.js'

const lessons = [
  { id: 'u3-l1', unitId: 'u3', practice: { practice: [{ type: 'write', problem: 'in-ladder' }] } },
  { id: 'u3-l2', unitId: 'u3', practice: { practice: [] } },
  { id: 'u4-l1', unitId: 'u4', practice: { practice: [] } },
]

describe('recordSolved review items', () => {
  it('a problem used by a ladder is filed under that lesson', () => {
    const p = recordSolved(defaultProgress(), 'in-ladder', lessons, '2026-12-10', 'u3')
    expect(Object.keys(p.reviews)).toEqual(['u3-l1#problem:in-ladder'])
  })

  it('a problem no ladder uses still becomes a review item, under the first lesson of its unit', () => {
    const p = recordSolved(defaultProgress(), 'standalone', lessons, '2026-12-10', 'u4')
    expect(Object.keys(p.reviews)).toEqual(['u4-l1#problem:standalone'])
    expect(p.reviews['u4-l1#problem:standalone'].lessonId).toBe('u4-l1')
  })
})

describe('recordSolved for practice-set problems', () => {
  it('a problem with no unit is filed under the lesson that teaches its pattern', () => {
    const p = recordSolved(defaultProgress(), 'extra', lessons, '2026-12-10', null, 'u3-l2')
    expect(Object.keys(p.reviews)).toEqual(['u3-l2#problem:extra'])
  })
})
