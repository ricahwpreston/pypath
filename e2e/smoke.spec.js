import { test, expect } from '@playwright/test'

test('python runs in the browser, stops endless loops, and recovers', async ({ page }) => {
  await page.goto('/__runner-check?check=1')
  const code = page.getByLabel('Code to run')
  const output = page.getByTestId('runner-output')
  const run = page.getByRole('button', { name: 'Run' })

  await code.fill('print(2 + 3)')
  await run.click()
  await expect(output).toContainText('5', { timeout: 90_000 })

  await code.fill('while True:\n    pass')
  await run.click()
  await expect(output).toContainText('Stopped after 5 seconds. Check for a loop that never ends.', { timeout: 30_000 })

  await code.fill('print("ok")')
  await run.click()
  await expect(output).toHaveText(/ok/, { timeout: 90_000 })
})
