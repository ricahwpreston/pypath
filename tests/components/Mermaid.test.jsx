import { describe, it, expect, vi } from 'vitest'
import { render, screen, waitFor, fireEvent, within } from '@testing-library/react'
import Mermaid, { parseTips, nodeIdFromElementId } from '../../src/components/Mermaid.jsx'
import { ProgressProvider } from '../../src/progress/ProgressContext.jsx'

// A stand-in for the real Mermaid: draws two shapes the way Mermaid names them.
vi.mock('mermaid', () => ({
  default: {
    initialize() {},
    render: async (id) => ({
      svg: `<svg><g class="node" id="${id}-flowchart-A-0"><text>Start</text></g><g class="node" id="${id}-flowchart-B-1"><text>Finish</text></g></svg>`,
    }),
  },
}))

const chart = `flowchart TD
  %% tip A: Where every run begins.
  A["Start"] --> B["Finish"]
  %% tip B: Nothing left to do.`

describe('diagram tips', () => {
  it('reads tips written as %% tip lines', () => {
    expect(parseTips(chart)).toEqual({ A: 'Where every run begins.', B: 'Nothing left to do.' })
    expect(parseTips('flowchart TD\n  A --> B')).toEqual({})
  })

  it("finds a shape's id in Mermaid's element ids", () => {
    expect(nodeIdFromElementId('mermaid-r3-flowchart-N0-12', 'mermaid-r3')).toBe('N0')
    expect(nodeIdFromElementId('mermaid-r3-flowchart-my-node-2', 'mermaid-r3')).toBe('my-node')
    expect(nodeIdFromElementId('mermaid-r3-left', 'mermaid-r3')).toBe('left')
  })

  it('pointing at a shape shows its tip, and leaving hides it', async () => {
    render(
      <ProgressProvider>
        <Mermaid chart={chart} />
      </ProgressProvider>,
    )
    const start = await waitFor(() => {
      const el = document.querySelector('g.node.has-tip')
      if (!el) throw new Error('not drawn yet')
      return el
    })
    expect(start).toHaveAttribute('tabindex', '0')
    fireEvent.pointerEnter(start)
    expect(screen.getByRole('tooltip')).toHaveTextContent('Where every run begins.')
    fireEvent.pointerLeave(start)
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument()
    fireEvent.focus(start)
    expect(screen.getByRole('tooltip')).toHaveTextContent('Where every run begins.')
  })

  it('lists every tip under the diagram', async () => {
    render(
      <ProgressProvider>
        <Mermaid chart={chart} />
      </ProgressProvider>,
    )
    const list = (await screen.findByText('What each part means')).closest('details')
    expect(within(list).getByText('Finish')).toBeInTheDocument()
    expect(within(list).getByText('Nothing left to do.')).toBeInTheDocument()
  })
})
