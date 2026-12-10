import { describe, it, expect } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, useLocation } from 'react-router-dom'
import { AppRoutes } from '../../src/App.jsx'
import { loadContent } from '../../src/content/loadContent.js'

const content = loadContent()
const all = content.units.flatMap((u) => u.problems)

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

const rows = () => within(screen.getByRole('table', { name: 'Problems' })).getAllByRole('row').slice(1)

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
    expect(screen.queryByRole('table', { name: 'Problems' })).not.toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Clear filters' }))
    expect(rows()).toHaveLength(all.length)
    expect(screen.getByLabelText('query')).toHaveTextContent(/^$/)
  })

  it('patterns are listed with spaces instead of dashes', () => {
    renderAt('/problems')
    expect(within(screen.getByLabelText('Pattern')).getByRole('option', { name: 'two pointers' })).toHaveValue('two-pointers')
  })
})
