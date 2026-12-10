import { test, expect } from '@playwright/test'

test('a saved light theme is used before the app code loads (no dark flash)', async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem('pypath-progress', JSON.stringify({ settings: { theme: 'light' } }))
  })
  // Block every script file, so only the inline script in index.html can run.
  await page.route(/\.(js|jsx)(\?.*)?$/, (route) => route.abort())
  await page.goto('/')
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light')
})
