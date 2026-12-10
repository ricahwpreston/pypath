import { describe, it, expect, vi } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { AppRoutes } from '../../src/App.jsx'
import { loadContent } from '../../src/content/loadContent.js'
import { nextLesson } from '../../src/progress/mastery.js'
import { STORAGE_KEY, IMPORT_ERROR, defaultProgress } from '../../src/progress/store.js'
import { installFakeRunner } from '../helpers/fakeRunner.js'

vi.mock('mermaid', () => ({ default: { initialize: vi.fn(), render: vi.fn(async () => ({ svg: '' })) } }))

const content = loadContent()
const lessons = content.allLessons()
const first = lessons[0]

function renderAt(path, progress) {
  if (progress) window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
  installFakeRunner(() => ({ ok: true, stdout: '', error: null }))
  return render(
    <MemoryRouter initialEntries={[path]}>
      <AppRoutes />
    </MemoryRouter>,
  )
}
const saved = () => JSON.parse(window.localStorage.getItem(STORAGE_KEY))

function progressWith(completedIds, extra = {}) {
  const p = defaultProgress()
  for (const id of completedIds) p.lessons[id] = { visited: true, completed: true, completedOn: '2026-12-01' }
  return { ...p, ...extra }
}

describe('nextLesson', () => {
  it('is the first lesson that is not completed, in curriculum order', () => {
    expect(nextLesson(content, defaultProgress())).toBe(first)
    if (lessons[1]) expect(nextLesson(content, progressWith([first.id]))).toBe(lessons[1])
  })

  it('is null when everything is done', () => {
    expect(nextLesson(content, progressWith(lessons.map((l) => l.id)))).toBeNull()
  })
})

describe('Today page', () => {
  it('greets you by name and offers to continue the next lesson', () => {
    renderAt('/', progressWith([], { settings: { ...defaultProgress().settings, name: 'Ricah' } }))
    const h1 = screen.getByRole('heading', { level: 1 })
    expect(h1).toHaveTextContent(/^Good (morning|afternoon|evening), Ricah\./)
    expect(h1).toHaveTextContent('Pick up where you stopped.')
    expect(screen.getByText(`Unit 0 · ${content.units[0].title} · Lesson 1 of ${content.units[0].lessons.length}`)).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: first.title })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Continue lesson' })).toHaveAttribute('href', `/learn/${first.unitId}/${first.slug}`)
  })

  it('greets you without a name when none is set', () => {
    renderAt('/')
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/^Good (morning|afternoon|evening)\./)
  })

  it('shows every unit on your path, with lessons done and its level in words', () => {
    renderAt('/')
    const path = screen.getByRole('list', { name: 'Your path' })
    const items = within(path).getAllByRole('listitem')
    expect(items).toHaveLength(content.units.length)
    expect(items[0]).toHaveTextContent(content.units[0].title)
    expect(items[0]).toHaveTextContent(`0 of ${content.units[0].lessons.length} lessons`)
    expect(items[0]).toHaveTextContent('you are here')
    expect(items[0]).toHaveTextContent('New')
    expect(screen.getByRole('link', { name: 'Open roadmap' })).toHaveAttribute('href', '/roadmap')
  })

  it("shows today's goal in minutes", () => {
    renderAt('/')
    expect(screen.getByRole('heading', { name: "Today's goal" })).toBeInTheDocument()
    expect(screen.getByRole('img', { name: /Today's goal: 0 of \d+ minutes/ })).toBeInTheDocument()
  })

  it('shows a streak that is still alive, and hides one that has lapsed', async () => {
    const { localDateString, addDays } = await import('../../src/lib/dates.js')
    const today = localDateString()
    const { unmount } = renderAt('/', progressWith([], { streak: { last: addDays(today, -1), count: 3 } }))
    expect(screen.getByText('3-day streak')).toBeInTheDocument()
    unmount()
    window.localStorage.clear()
    renderAt('/', progressWith([], { streak: { last: addDays(today, -5), count: 3 } }))
    expect(screen.queryByText(/day streak/)).not.toBeInTheDocument()
  })

  it('shows reviews due with a button to start them', async () => {
    const { localDateString } = await import('../../src/lib/dates.js')
    const today = localDateString()
    const reviews = {}
    lessons.slice(0, 3).forEach((l) => (reviews[`${l.id}#card1`] = { lessonId: l.id, box: 0, due: today }))
    renderAt('/', progressWith([], { reviews }))
    expect(screen.getByRole('heading', { name: '3 reviews due' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Start review' })).toHaveAttribute('href', '/review')
  })

  it('says when there are no reviews today', () => {
    renderAt('/')
    expect(screen.getByRole('heading', { name: 'No reviews today' })).toBeInTheDocument()
  })

  it("reviews done today count toward today's goal", async () => {
    const { localDateString } = await import('../../src/lib/dates.js')
    renderAt('/', progressWith([], { reviewLog: { [localDateString()]: 2 } }))
    expect(screen.getByRole('img', { name: /Today's goal: 2 of \d+ minutes/ })).toBeInTheDocument()
  })

  it('when every lesson is done it says so and links to Problems', () => {
    renderAt('/', progressWith(lessons.map((l) => l.id)))
    expect(screen.getByText('You finished every unit in this version.')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Practice more problems' })).toHaveAttribute('href', '/problems')
  })
})

describe('Roadmap page', () => {
  it('lists units with lesson counts and mastery in words', () => {
    renderAt('/roadmap', progressWith([], { lessons: { [first.id]: { visited: true } } }))
    const unit = screen.getByRole('region', { name: 'Unit 0: Start here' })
    expect(unit).toHaveTextContent(`0 of ${content.units[0].lessons.length} lessons`)
    expect(within(unit).getByRole('link', { name: first.title })).toHaveAttribute('href', `/learn/${first.unitId}/${first.slug}`)
    expect(within(unit).getAllByTestId('mastery-label')[1]).toHaveTextContent('Learning')
  })

  it('marks the recommended next lesson as Up next', () => {
    renderAt('/roadmap')
    expect(screen.getByRole('link', { name: first.title }).closest('li')).toHaveTextContent('Up next')
  })
})

describe('Settings page', () => {
  it('changing the theme switches html[data-theme] and is saved', async () => {
    renderAt('/settings')
    await userEvent.click(screen.getByRole('radio', { name: 'Light' }))
    expect(document.documentElement.dataset.theme).toBe('light')
    expect(saved().settings.theme).toBe('light')
  })

  it('the nav theme button and the settings radio stay in sync', async () => {
    renderAt('/settings')
    await userEvent.click(screen.getByRole('button', { name: 'Switch to light theme' }))
    expect(screen.getByRole('radio', { name: 'Light' })).toBeChecked()
  })

  it('saves your name', async () => {
    renderAt('/settings')
    await userEvent.type(screen.getByLabelText('Your name'), 'Ricah')
    expect(saved().settings.name).toBe('Ricah')
  })

  it('importing a file that is not PyPath progress shows the error and keeps progress', async () => {
    const before = progressWith([first.id])
    renderAt('/settings', before)
    const file = new File(['{"hello": 1}'], 'random.json', { type: 'application/json' })
    await userEvent.upload(screen.getByLabelText('Choose a progress file'), file)
    await userEvent.click(await screen.findByRole('button', { name: 'Yes, replace it' }))
    expect(await screen.findByRole('alert')).toHaveTextContent(IMPORT_ERROR)
    expect(saved().lessons[first.id].completed).toBe(true)
  })

  it('importing a real backup replaces progress and says what was loaded', async () => {
    renderAt('/settings')
    const backup = progressWith([first.id], { problems: { 'say-hello': { status: 'solved' } } })
    const file = new File([JSON.stringify(backup)], 'pypath-progress.json', { type: 'application/json' })
    await userEvent.upload(screen.getByLabelText('Choose a progress file'), file)
    await userEvent.click(await screen.findByRole('button', { name: 'Yes, replace it' }))
    expect(await screen.findByRole('status')).toHaveTextContent('Progress imported: 1 lesson, 1 problem.')
    expect(saved().lessons[first.id].completed).toBe(true)
  })

  it('export downloads a dated progress file', async () => {
    const createObjectURL = vi.fn(() => 'blob:x')
    URL.createObjectURL = createObjectURL
    URL.revokeObjectURL = vi.fn()
    const click = vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => {})
    renderAt('/settings')
    await userEvent.click(screen.getByRole('button', { name: 'Export progress' }))
    expect(createObjectURL).toHaveBeenCalled()
    const anchor = click.mock.instances[0]
    expect(anchor.download).toMatch(/^pypath-progress-\d{4}-\d{2}-\d{2}\.json$/)
    click.mockRestore()
  })

  it('reset asks first, then clears progress but keeps settings', async () => {
    renderAt('/settings', progressWith([first.id], { settings: { ...defaultProgress().settings, name: 'Ricah' } }))
    await userEvent.click(screen.getByRole('button', { name: 'Reset progress' }))
    await userEvent.click(screen.getByRole('button', { name: 'Yes, erase my progress' }))
    expect(saved().lessons).toEqual({})
    expect(saved().settings.name).toBe('Ricah')
    expect(screen.getByRole('status')).toHaveTextContent('Progress reset.')
  })
})

describe('Blocked storage', () => {
  it('the app still works and Settings explains progress will not be saved', () => {
    const original = Object.getOwnPropertyDescriptor(window, 'localStorage')
    Object.defineProperty(window, 'localStorage', {
      configurable: true,
      get() {
        throw new Error('SecurityError')
      },
    })
    try {
      installFakeRunner(() => ({ ok: true, stdout: '', error: null }))
      render(
        <MemoryRouter initialEntries={['/settings']}>
          <AppRoutes />
        </MemoryRouter>,
      )
      expect(screen.getByRole('heading', { name: 'Settings' })).toBeInTheDocument()
      expect(
        screen.getByText("Your browser is blocking storage, so progress won't be saved after you close this tab."),
      ).toBeInTheDocument()
    } finally {
      Object.defineProperty(window, 'localStorage', original)
    }
  })
})

describe('Roadmap links to a unit', () => {
  it('scrolls to the unit named in the link', () => {
    const scrolled = []
    const original = Element.prototype.scrollIntoView
    Element.prototype.scrollIntoView = function () {
      scrolled.push(this.id)
    }
    try {
      renderAt(`/roadmap#unit-${content.units[1].id}`)
      expect(scrolled).toEqual([`unit-${content.units[1].id}`])
    } finally {
      Element.prototype.scrollIntoView = original
    }
  })
})
