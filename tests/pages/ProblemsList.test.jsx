import { describe, it, expect } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, useLocation } from 'react-router-dom'
import { AppRoutes } from '../../src/App.jsx'
import { loadContent } from '../../src/content/loadContent.js'

const content = loadContent()
const all = content.allProblems()

function Where() {
  const { search } = useLocation()
  return <output aria-label="query">{search}</output>
}

function renderAt(path) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <AppRoutes />
      <Where />
    </MemoryRouter>,
  )
}

// Every problem row across all the pattern tables.
const rows = () => screen.queryAllByRole('table').flatMap((t) => within(t).getAllByRole('row').slice(1))

describe('Problems list filters', () => {
  it('a pattern in the link shows only those problems, with a count', () => {
    const twoPointers = all.filter((p) => p.pattern === 'two-pointers')
    renderAt('/problems?pattern=two-pointers')
    expect(rows()).toHaveLength(twoPointers.length)
    expect(screen.getByText(`Showing ${twoPointers.length} of ${all.length} problems`)).toBeInTheDocument()
    expect(screen.getByLabelText('Pattern')).toHaveValue('two-pointers')
  })

  it('choosing a difficulty updates the link', async () => {
    renderAt('/problems')
    await userEvent.selectOptions(screen.getByLabelText('Difficulty'), 'medium')
    expect(screen.getByLabelText('query')).toHaveTextContent('?difficulty=medium')
    expect(rows()).toHaveLength(all.filter((p) => p.difficulty === 'medium').length)
  })

  it('an unknown value in the link is ignored', () => {
    renderAt('/problems?pattern=banana')
    expect(rows()).toHaveLength(all.length)
    expect(screen.getByLabelText('Pattern')).toHaveValue('')
  })

  it('no matches says so, and Clear filters brings everything back', async () => {
    renderAt(`/problems?unit=${content.units[0].id}&status=solved`)
    expect(screen.getByText('No problems match these filters.')).toBeInTheDocument()
    expect(screen.queryAllByRole('table')).toHaveLength(0)
    await userEvent.click(screen.getByRole('button', { name: 'Clear filters' }))
    expect(rows()).toHaveLength(all.length)
    expect(screen.getByLabelText('query')).toHaveTextContent(/^$/)
  })

  it('the Pattern filter lists patterns by name, grouped by topic', () => {
    renderAt('/problems')
    const group = screen.getByRole('group', { name: '15. Advanced patterns' })
    expect(within(group).getByRole('option', { name: 'Two pointers' })).toHaveValue('two-pointers')
  })
})

describe('Problems grouped by pattern', () => {
  it('shows the chart topics in order, each pattern with its progress toward the target', () => {
    renderAt('/problems')
    const topics = screen.getAllByRole('heading', { level: 2 }).map((h) => h.textContent)
    expect(topics.slice(0, 3)).toEqual(['0. Python foundations', '1. Arrays', '2. String'])
    const sliding = screen.getByRole('region', { name: 'Sliding window' })
    const count = all.filter((p) => p.pattern === 'sliding-window').length
    expect(sliding).toHaveTextContent(`0 of 6 solved`)
    expect(sliding).toHaveTextContent(`${count} problems`)
    expect(within(sliding).getByRole('link', { name: /Learn it/ })).toHaveAttribute(
      'href',
      '/learn/06-sliding-window/01-fixed-size-windows',
    )
  })

  it('only patterns with no problems yet say they are coming', () => {
    renderAt('/problems')
    const used = new Set(all.map((p) => p.pattern))
    const empty = content.topics.flatMap((t) => t.patterns).filter((p) => !used.has(p.id))
    const coming = screen
      .queryAllByRole('region')
      .filter((r) => !r.querySelector('h2') && r.textContent.includes('Coming in a later phase'))
      .map((r) => r.querySelector('h3').textContent)
    expect(coming.sort()).toEqual(empty.map((p) => p.title).sort())
  })

  it('inside a pattern, easy problems come before medium ones', () => {
    renderAt('/problems?pattern=tree-traversal')
    const levels = rows().map((r) => within(r).getAllByRole('cell')[1].textContent)
    expect(levels.indexOf('Medium')).toBeGreaterThan(levels.lastIndexOf('Easy'))
  })

  it('filters hide patterns with nothing to show', () => {
    renderAt('/problems?pattern=heapify')
    expect(screen.queryByRole('region', { name: 'Segment tree' })).not.toBeInTheDocument()
    expect(screen.getAllByRole('heading', { level: 3 }).map((h) => h.textContent)).toEqual(['Heapify / heap sort'])
  })
})

describe('practice sets on the Problems page', () => {
  it('a practice-set problem says so in the Unit column', () => {
    renderAt('/problems?pattern=prefix-sum')
    const row = screen.getByRole('link', { name: 'Balance point of a list' }).closest('tr')
    expect(row).toHaveTextContent('Practice set: Arrays')
  })

  it('the Unit filter can show only practice sets', () => {
    renderAt('/problems?unit=practice')
    expect(rows()).toHaveLength(content.practiceSets.flatMap((s) => s.problems).length)
  })
})
