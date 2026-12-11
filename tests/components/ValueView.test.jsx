import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import ValueView from '../../src/components/ValueView.jsx'

const node = (id, val, next) => ({ type: 'object', cls: 'Node', id, fields: { val, next } })
const tree = (id, val, left = null, right = null) => ({ type: 'object', cls: 'T', id, fields: { val, left, right } })

describe('ValueView objects', () => {
  it('draws a linked list as a chain ending in None', () => {
    render(<ValueView name="head" value={node(1, 1, node(2, 2, node(3, 3, null)))} />)
    expect(screen.getByLabelText('head: linked list')).toHaveTextContent('1 → 2 → 3 → None')
  })

  it('draws a cycle as pointing back to the node it loops to', () => {
    render(<ValueView name="head" value={node(1, 1, node(2, 2, { type: 'ref', id: 1, cls: 'Node' }))} />)
    expect(screen.getByLabelText('head: linked list')).toHaveTextContent('1 → 2 → back to node 1')
  })

  it('draws a tree with its left and right children', () => {
    render(<ValueView name="root" value={tree(1, 1, tree(2, 2), tree(3, 3))} />)
    const view = screen.getByLabelText('root: tree')
    expect(view).toHaveTextContent('L: 2')
    expect(view).toHaveTextContent('R: 3')
  })

  it('draws any other object with its fields', () => {
    render(<ValueView name="p" value={{ type: 'object', cls: 'Point', id: 1, fields: { x: 1, y: 2 } }} />)
    expect(screen.getByText('Point(x=1, y=2)')).toBeInTheDocument()
  })
})
