import { test } from '@playwright/test'

// Saves a picture of each lesson's first diagram, so you can check it's easy to read.
// Skipped in normal test runs. To use it (example for Unit 3):
//   SHOT_UNIT=03-arrays-and-strings SHOT_SLUGS=01-walking-with-indexes,05-grids npx playwright test e2e/diagram-shots.spec.js
// Pictures go to test-results/diagrams/.
const unit = process.env.SHOT_UNIT
const slugs = (process.env.SHOT_SLUGS || '').split(',').filter(Boolean)

if (!unit || slugs.length === 0) {
  test.skip('diagram pictures (set SHOT_UNIT and SHOT_SLUGS to take them)', () => {})
}

for (const slug of slugs) {
  test(`diagram picture: ${slug}`, async ({ page }) => {
    await page.setViewportSize({ width: 1100, height: 900 })
    await page.goto(`/learn/${unit}/${slug}`)
    const diagram = page.locator('.mermaid-diagram svg').first()
    await diagram.waitFor()
    await diagram.locator('..').screenshot({ path: `test-results/diagrams/${unit}-${slug}.png` })
  })
}
