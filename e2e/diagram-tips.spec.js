import { test, expect } from '@playwright/test'

// Pointing at a diagram shape shows what it means; so does Tab-ing to it.
test('diagram shapes explain themselves', async ({ page }) => {
  await page.goto('/learn/11-trees/01-tree-words')
  const root = page.locator('.mermaid-diagram g.node.has-tip').first()
  await expect(root).toBeVisible()

  await root.hover()
  await expect(page.getByRole('tooltip')).toHaveText('The root: the top node, with no parent.')
  await page.screenshot({ path: 'test-results/diagram-tip.png' })

  await page.mouse.move(0, 0)
  await expect(page.getByRole('tooltip')).toHaveCount(0)

  await root.focus()
  await expect(page.getByRole('tooltip')).toHaveText('The root: the top node, with no parent.')

  await page.getByText('What each part means').click()
  await expect(page.getByRole('definition').filter({ hasText: 'A leaf: no children.' })).toBeVisible()
})

test.describe('on a phone', () => {
  test.use({ hasTouch: true, isMobile: true, viewport: { width: 390, height: 800 } })

  test('tapping a shape shows its tip and keeps it open', async ({ page }) => {
    await page.goto('/learn/11-trees/01-tree-words')
    const root = page.locator('.mermaid-diagram g.node.has-tip').first()
    await expect(root).toBeVisible()
    await root.tap()
    await page.waitForTimeout(300)
    await expect(page.getByRole('tooltip')).toHaveText('The root: the top node, with no parent.')
  })
})
