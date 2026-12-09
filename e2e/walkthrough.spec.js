import { test, expect } from '@playwright/test'

// One real task from start to finish (owner's design rule 18):
// Today → lesson → quick check → practice ladder → write-it-yourself problem → mastery on Roadmap.

async function replaceEditor(page, scope, text) {
  const editor = scope.locator('.cm-content').first()
  await editor.click()
  await page.keyboard.press('ControlOrMeta+a')
  await page.keyboard.press('Delete')
  await editor.pressSequentially(text)
}

test('a learner finishes the first lesson end to end', async ({ page }) => {
  test.setTimeout(240_000)
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto('/')
  await page.screenshot({ path: 'test-results/today-start.png' })

  await page.getByRole('link', { name: 'Continue lesson' }).click()
  await expect(page.getByRole('heading', { level: 1, name: 'How PyPath works' })).toBeVisible()

  // Quick check: answer every question with its correct choice.
  const answers = ['Top to bottom', 'print("Hi")', "It's where you actually build the skill", 'After 1, 3, 7, 14, 30 and 60 days']
  for (let i = 0; i < answers.length; i++) {
    await page.getByRole('radio', { name: answers[i], exact: true }).check()
    await page.getByRole('button', { name: 'Check', exact: true }).click()
    await page.getByRole('button', { name: i === answers.length - 1 ? 'See my score' : 'Next question' }).click()
  }
  await expect(page.getByText('You got 4 of 4 right (100%).')).toBeVisible()

  // Rung 1: predict the output.
  const rungs = page.locator('[data-rung]')
  await rungs.nth(0).getByLabel('Your guess').fill('one\ntwo')
  await rungs.nth(0).getByRole('button', { name: 'Check my guess' }).click()
  await expect(rungs.nth(0).getByText('Matches! Python printed:')).toBeVisible({ timeout: 90_000 })

  // Rung 2: fill in the blank.
  await replaceEditor(page, rungs.nth(1), 'def greet():\nreturn "Hi"')
  await rungs.nth(1).getByRole('button', { name: 'Submit' }).click()
  await expect(rungs.nth(1).getByText('All 1 tests passed')).toBeVisible({ timeout: 30_000 })

  // Rung 3: fix the bug.
  await replaceEditor(page, rungs.nth(2), 'def welcome():\nreturn "Hello, PyPath!"')
  await rungs.nth(2).getByRole('button', { name: 'Submit' }).click()
  await expect(rungs.nth(2).getByText('All 1 tests passed')).toBeVisible({ timeout: 30_000 })

  // Rung 4: the full problem, solved without hints.
  await rungs.nth(3).getByRole('link', { name: 'Open problem: Say hello' }).click()
  await replaceEditor(page, page, 'def say_hello():\nreturn "Hello, PyPath!"')
  await page.getByRole('button', { name: 'Submit' }).click()
  await expect(page.getByText('All 1 tests passed')).toBeVisible({ timeout: 30_000 })
  await page.screenshot({ path: 'test-results/problem-solved.png' })

  // Back to the lesson: finish it.
  await page.goto('/learn/00-start-here/01-how-pypath-works')
  await expect(page.getByTestId('mastery-label').first()).toHaveText('Proficient')
  await page.getByRole('button', { name: 'Mark complete' }).click()
  await expect(page.getByRole('status').filter({ hasText: 'Lesson complete.' })).toBeVisible()

  await page.getByRole('link', { name: 'Roadmap' }).click()
  const unit = page.getByRole('region', { name: 'Unit 0: Start here' })
  await expect(unit.getByRole('listitem').filter({ hasText: 'How PyPath works' }).getByTestId('mastery-label')).toHaveText('Proficient')
  await page.screenshot({ path: 'test-results/roadmap-after.png', fullPage: true })

  await page.getByRole('link', { name: 'Today' }).click()
  await page.screenshot({ path: 'test-results/today-after.png' })
})
