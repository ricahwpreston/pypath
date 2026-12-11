import '@testing-library/jest-dom/vitest'
import { afterEach, beforeAll } from 'vitest'
import { cleanup } from '@testing-library/react'
import { loadAllBodies } from '../src/content/loadContent.js'

// The site loads each lesson's and problem's full text when it's opened.
// Tests load them all first, so pages render straight away.
beforeAll(async () => {
  await loadAllBodies()
})

afterEach(() => {
  cleanup()
  window.localStorage.clear()
  document.documentElement.removeAttribute('data-theme')
})
