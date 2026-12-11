import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { readMeta } from '../../tools/vite/contentMeta.js'
import { loadContent, loadBody } from '../../src/content/loadContent.js'
import PageLoading from '../../src/components/PageLoading.jsx'

describe('readMeta (the ?meta import)', () => {
  it('keeps only the settings block and the first paragraph of Why this matters', () => {
    const text = '---\nid: x\ntitle: "X: y"\n---\n## Why this matters\n\nFirst para\nstill first.\n\nSecond para.\n\n## The big idea\n\nBody.\n'
    expect(readMeta(text)).toEqual({ front: 'id: x\ntitle: "X: y"', why: 'First para\nstill first.' })
  })

  it('copes with no settings and no Why section', () => {
    expect(readMeta('## Description\n\nHi')).toEqual({ front: '', why: '' })
  })

  it('reads a Why section that is the last section', () => {
    expect(readMeta('---\na: 1\n---\n## Why this matters\nOnly one.\n').why).toBe('Only one.')
  })
})

describe('loading a lesson or problem when it is opened', () => {
  const content = loadContent()

  it('the index already has titles, patterns and the Why teaser', () => {
    const lesson = content.allLessons()[0]
    expect(lesson.title).toBeTruthy()
    expect(lesson.why.length).toBeGreaterThan(20)
    expect(content.problemById['two-sum'].pattern).toBe('two-sum')
  })

  it('loadBody adds a lesson’s sections to a not-yet-loaded entry', async () => {
    const real = content.allLessons()[5]
    const fresh = { ...real, sections: null, loaded: false }
    await loadBody(fresh)
    expect(fresh.loaded).toBe(true)
    expect(fresh.sections['Picture it']).toContain('mermaid')
    expect(fresh.title).toBe(real.title)
  })

  it('loadBody adds a problem’s starter, tests and solution', async () => {
    const real = content.problemById['sliding-window-max']
    const fresh = { id: real.id, title: real.title, difficulty: real.difficulty, path: real.path, loaded: false }
    await loadBody(fresh)
    expect(fresh.starter).toContain('def ')
    expect(fresh.tests).toContain('check(')
    expect(fresh.solution).toBe(real.solution)
  })

  it('a missing file fails instead of hanging, and can be tried again', async () => {
    const ghost = { path: 'units/99-none/lessons/01-nope.md', loaded: false }
    await expect(loadBody(ghost)).rejects.toThrow(/No file/)
    await expect(loadBody(ghost)).rejects.toThrow(/No file/)
  })
})

describe('PageLoading', () => {
  it('says what is loading', () => {
    render(<PageLoading what="lesson" />)
    expect(screen.getByText('Loading lesson…')).toBeInTheDocument()
  })

  it('offers to try again when loading failed', () => {
    render(<PageLoading what="problem" failed />)
    expect(screen.getByRole('alert')).toHaveTextContent("Couldn't load this problem")
    expect(screen.getByRole('button', { name: 'Try again' })).toBeInTheDocument()
  })
})
