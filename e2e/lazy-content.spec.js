import { test, expect } from '@playwright/test'

// Lesson and problem texts are separate small files, downloaded only when opened.
test('opening a problem downloads that problem only', async ({ page }) => {
  const scripts = []
  page.on('request', (r) => {
    if (r.url().endsWith('.js')) scripts.push(r.url().split('/').pop())
  })
  await page.goto('/problems')
  await expect(page.getByRole('heading', { name: 'Problems', level: 1 })).toBeVisible()
  expect(scripts.some((s) => s.startsWith('two-sum-'))).toBe(false)

  await page.goto('/problems/two-sum')
  await expect(page.getByRole('heading', { name: /Two sum/i, level: 1 })).toBeVisible()
  expect(scripts.some((s) => s.startsWith('two-sum-'))).toBe(true)
  expect(scripts.some((s) => s.startsWith('three-sum-'))).toBe(false)
})

test('a slow download shows a loading message, then the lesson', async ({ page }) => {
  await page.route(/01-deques-[^/]*\.js$/, async (route) => {
    await new Promise((r) => setTimeout(r, 1500))
    await route.continue()
  })
  await page.goto('/learn/18-deques/01-deques')
  await expect(page.getByText('Loading lesson…')).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Deques', level: 1 })).toBeVisible()
})

test('a failed download says so and offers to try again', async ({ page }) => {
  await page.route(/02-kmp-[^/]*\.js$/, (route) => route.abort())
  await page.goto('/learn/19-string-matching/02-kmp')
  await expect(page.getByRole('alert')).toContainText("Couldn't load this lesson")
  await expect(page.getByRole('button', { name: 'Try again' })).toBeVisible()
})
