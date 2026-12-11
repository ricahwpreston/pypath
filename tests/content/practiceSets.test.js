import { describe, it, expect } from 'vitest'
import { loadContent } from '../../src/content/loadContent.js'
import { problemsInPattern } from '../../src/content/patterns.js'

const content = loadContent()

describe('practice sets', () => {
  it('problems in content/practice/<topic>/ load as a practice set with no unit', () => {
    const arrays = content.practiceSets.find((s) => s.id === 'arrays')
    expect(arrays.title).toBe('Arrays')
    const pivot = content.problemById['pivot-index']
    expect(arrays.problems).toContain(pivot)
    expect(pivot).toMatchObject({ unitId: null, setId: 'arrays', pattern: 'prefix-sum' })
  })

  it('practice problems join their pattern after the unit problems of the same difficulty', () => {
    const ids = problemsInPattern(content, 'prefix-sum').map((p) => p.id)
    expect(ids.indexOf('pivot-index')).toBeGreaterThan(ids.indexOf('running-sum'))
  })

  it('allProblems lists unit problems first, then practice sets', () => {
    const all = content.allProblems()
    expect(all.length).toBe(Object.keys(content.problemById).length)
    expect(all.at(-1).unitId).toBeNull()
  })
})
