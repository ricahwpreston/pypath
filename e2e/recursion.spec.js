import { test, expect } from '@playwright/test'

// Review focus: deep recursion in the browser must give a readable message,
// and a too-slow answer must hit the time limit, not freeze the page.
test('endless recursion and too-slow recursion give readable messages', async ({ page }) => {
  test.setTimeout(180_000)

  await page.goto('/problems/factorial')
  await page.getByRole('button', { name: 'Submit' }).click()
  await expect(page.getByText(/too many calls inside calls/).first()).toBeVisible({ timeout: 90_000 })

  await page.goto('/problems/fib-memo')
  await page.getByRole('button', { name: 'Submit' }).click()
  await expect(page.getByText(/Stopped after 5 seconds/).first()).toBeVisible({ timeout: 60_000 })
})
