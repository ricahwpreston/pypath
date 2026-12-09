import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { AppRoutes } from '../src/App.jsx'

function renderAt(path) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <AppRoutes />
    </MemoryRouter>,
  )
}

describe('app shell', () => {
  it('renders nav with Today, Roadmap, Problems, Settings links', () => {
    renderAt('/')
    const nav = screen.getByRole('navigation', { name: 'Main' })
    for (const name of ['Today', 'Roadmap', 'Problems', 'Settings']) {
      const link = screen.getByRole('link', { name: new RegExp(`^${name}$`, 'i') })
      expect(nav).toContainElement(link)
      expect(link.tagName).toBe('A')
    }
  })

  it('marks the current page link with aria-current', () => {
    renderAt('/roadmap')
    expect(screen.getByRole('link', { name: /^roadmap$/i })).toHaveAttribute('aria-current', 'page')
  })

  it('unknown route shows "Page not found" and a link back to Today', () => {
    renderAt('/no-such-page')
    expect(screen.getByRole('heading', { name: 'Page not found' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Go to Today' })).toHaveAttribute('href', '/')
  })

  it('theme toggle switches html[data-theme] between dark and light and has an aria-label', async () => {
    renderAt('/')
    expect(document.documentElement.dataset.theme).toBe('dark')
    const toggle = screen.getByRole('button', { name: 'Switch to light theme' })
    await userEvent.click(toggle)
    expect(document.documentElement.dataset.theme).toBe('light')
    expect(screen.getByRole('button', { name: 'Switch to dark theme' })).toBeInTheDocument()
  })
})
