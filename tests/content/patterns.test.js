import { describe, it, expect } from 'vitest'
import { loadContent } from '../../src/content/loadContent.js'
import { validateContent } from '../../src/content/validateContent.js'
import { problemsInPattern, nextInPattern } from '../../src/content/patterns.js'

const content = loadContent()

describe('the pattern roadmap', () => {
  it('follows the chart: Python foundations, then 16 numbered topics in order', () => {
    expect(content.topics.map((t) => t.title).slice(0, 4)).toEqual([
      'Python foundations',
      'Arrays',
      'String',
      'Hashing',
    ])
    expect(content.topics).toHaveLength(17)
    expect(content.topics.at(-1)).toMatchObject({ number: 16, title: 'Range structures' })
    expect(content.patternById['sliding-window']).toMatchObject({
      title: 'Sliding window',
      target: 6,
      topicId: 'arrays',
    })
  })

  it('every problem belongs to a known pattern', () => {
    for (const p of Object.values(content.problemById)) expect(content.patternById[p.pattern], p.id).toBeTruthy()
  })

  it('an unknown pattern or a missing lesson link is reported', () => {
    const broken = {
      ...content,
      units: [
        {
          ...content.units[1],
          problems: content.units[1].problems.map((p, i) => (i ? p : { ...p, pattern: 'banana' })),
        },
      ],
      topics: [
        {
          id: 't',
          title: 'T',
          number: 1,
          patterns: [{ id: 'x', title: 'X', target: 2, use: 'u', lesson: '99-nope/01-gone' }],
        },
      ],
      patternById: { x: { id: 'x', title: 'X', target: 2, use: 'u', lesson: '99-nope/01-gone' } },
    }
    const messages = validateContent(broken).join('\n')
    expect(messages).toMatch(/pattern 'banana' is not in patterns\.yaml/)
    expect(messages).toMatch(/patterns\.yaml: 'x' links to missing lesson '99-nope\/01-gone'/)
  })

  it('problems in a pattern go easy, then medium, then hard', () => {
    const order = problemsInPattern(content, 'tree-traversal').map((p) => p.difficulty)
    expect(order).toEqual(
      [...order].sort((a, b) => ['easy', 'medium', 'hard'].indexOf(a) - ['easy', 'medium', 'hard'].indexOf(b)),
    )
    expect(order).toContain('medium')
  })

  it('next in pattern walks the same order and ends with null', () => {
    const list = problemsInPattern(content, 'sliding-window')
    expect(nextInPattern(content, list[0].id)).toBe(list[1])
    expect(nextInPattern(content, list.at(-1).id)).toBeNull()
  })
})
