import { describe, it, expect } from 'vitest'
import { loadContent } from '../../src/content/loadContent.js'
import { validateContent } from '../../src/content/validateContent.js'

// Every lesson and problem in content/ must follow the rules.
// If this fails, the message says which file and what's missing.
describe('all content', () => {
  const content = loadContent()

  it('passes every content rule', () => {
    expect(validateContent(content)).toEqual([])
  })

  it('units follow curriculum.yaml order and have titles', () => {
    expect(content.units.length).toBeGreaterThan(0)
    for (const unit of content.units) {
      expect(unit.title).toBeTruthy()
      expect(unit.lessons.length).toBeGreaterThan(0)
    }
    expect(content.units[0].id).toBe('00-start-here')
  })

  it('lessons can be found by unit and slug, and by id', () => {
    const first = content.units[0].lessons[0]
    expect(content.findLesson(first.unitId, first.slug)).toBe(first)
    expect(content.lessonById[first.id]).toBe(first)
  })
})
