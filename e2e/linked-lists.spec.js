import { test, expect } from '@playwright/test'

// ListNode is built in, and the step-through draws a linked list as a chain.
test('the step-through draws a linked list built from ListNode', async ({ page }) => {
  test.setTimeout(120_000)
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto('/learn/10-linked-lists/01-nodes-and-pointers')
  const step = page.locator('section', { has: page.getByRole('heading', { name: 'Step through it' }) })
  await step.getByRole('button', { name: 'Run steps' }).click()
  const next = step.getByRole('button', { name: 'Next' })
  await expect(next).toBeEnabled({ timeout: 90_000 })
  while (await next.isEnabled()) await next.click()
  await expect(step.getByLabel('head: linked list')).toHaveText(/1\s*→\s*2\s*→\s*3\s*→\s*None/)
  await step.screenshot({ path: 'test-results/linked-list-step.png' })
})
