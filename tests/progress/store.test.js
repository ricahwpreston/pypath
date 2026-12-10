import { describe, it, expect } from 'vitest'
import {
  defaultProgress,
  loadProgress,
  saveProgress,
  exportProgress,
  importProgress,
  touchStreak,
  markLadderPassed,
  STORAGE_KEY,
  IMPORT_ERROR,
} from '../../src/progress/store.js'

function fakeStorage(initial = {}) {
  const data = { ...initial }
  return {
    getItem: (k) => (k in data ? data[k] : null),
    setItem: (k, v) => {
      data[k] = String(v)
    },
    data,
  }
}

describe('progress store', () => {
  it('starts with defaults when nothing is saved', () => {
    expect(loadProgress(fakeStorage())).toEqual(defaultProgress())
  })

  it('default progress has the expected shape', () => {
    const p = defaultProgress()
    expect(p.version).toBe(1)
    expect(p.lessons).toEqual({})
    expect(p.problems).toEqual({})
    expect(p.reviews).toEqual({})
    expect(p.streak).toEqual({ last: null, count: 0 })
    expect(p.settings.theme).toBe('dark')
    expect(p.settings.fontSize).toBe(15)
  })

  it('corrupt JSON falls back to defaults', () => {
    expect(loadProgress(fakeStorage({ [STORAGE_KEY]: '{not json' }))).toEqual(defaultProgress())
  })

  it('an unknown version falls back to defaults but keeps readable settings', () => {
    const saved = JSON.stringify({ version: 99, settings: { theme: 'light' } })
    const p = loadProgress(fakeStorage({ [STORAGE_KEY]: saved }))
    expect(p.lessons).toEqual({})
    expect(p.settings.theme).toBe('light')
  })

  it('storage that throws still gives defaults', () => {
    const broken = {
      getItem() {
        throw new Error('blocked')
      },
    }
    expect(loadProgress(broken)).toEqual(defaultProgress())
  })

  it('save then load round-trips', () => {
    const storage = fakeStorage()
    const p = defaultProgress()
    p.lessons['a'] = { visited: true }
    saveProgress(p, storage)
    expect(loadProgress(storage).lessons.a.visited).toBe(true)
  })

  it('export then import gives the same progress', () => {
    const p = defaultProgress()
    p.problems['two-sum'] = { status: 'solved', code: 'x', notes: '', hintsUsed: 0, solvedWithoutHints: true }
    expect(importProgress(exportProgress(p))).toEqual(p)
  })

  it('importing a file that is not PyPath progress throws the exact message', () => {
    expect(() => importProgress('{"hello":1}')).toThrow(IMPORT_ERROR)
    expect(() => importProgress('not json at all')).toThrow(IMPORT_ERROR)
    expect(IMPORT_ERROR).toBe("That file isn't a PyPath progress file. Your current progress was kept.")
  })

  it('touchStreak: same day keeps the count, next day adds one, a gap resets to 1', () => {
    let p = defaultProgress()
    p = touchStreak(p, '2026-12-09')
    expect(p.streak).toEqual({ last: '2026-12-09', count: 1 })
    p = touchStreak(p, '2026-12-09')
    expect(p.streak.count).toBe(1)
    p = touchStreak(p, '2026-12-10')
    expect(p.streak.count).toBe(2)
    p = touchStreak(p, '2026-12-13')
    expect(p.streak).toEqual({ last: '2026-12-13', count: 1 })
  })

  it('markLadderPassed records the item and clears needsPractice once all pass', () => {
    let p = defaultProgress()
    p.lessons.l1 = { needsPractice: true, ladder: { 0: true } }
    p = markLadderPassed(p, 'l1', 1, 3)
    expect(p.lessons.l1.ladder).toEqual({ 0: true, 1: true })
    expect(p.lessons.l1.needsPractice).toBe(true)
    p = markLadderPassed(p, 'l1', 2, 3)
    expect(p.lessons.l1.needsPractice).toBe(false)
  })

  it('does not change the progress object it was given', () => {
    const p = defaultProgress()
    markLadderPassed(p, 'l1', 0, 2)
    touchStreak(p, '2026-12-09')
    expect(p).toEqual(defaultProgress())
  })
})

describe('safeStorage', () => {
  it('returns null when the browser blocks localStorage', async () => {
    const { safeStorage } = await import('../../src/progress/store.js')
    const original = Object.getOwnPropertyDescriptor(window, 'localStorage')
    Object.defineProperty(window, 'localStorage', {
      configurable: true,
      get() {
        throw new Error('SecurityError')
      },
    })
    try {
      expect(safeStorage()).toBeNull()
    } finally {
      Object.defineProperty(window, 'localStorage', original)
    }
  })

  it('load and save with no storage keep progress in memory', () => {
    expect(loadProgress(null)).toEqual(defaultProgress())
    expect(() => saveProgress(defaultProgress(), null)).not.toThrow()
  })
})
