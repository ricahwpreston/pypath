import { test, expect } from '@playwright/test'
import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

// Opens every lesson in a real browser and checks that its diagrams draw,
// its figures load, and nothing on the page throws an error.
const root = join(process.cwd(), 'content')
const units = readFileSync(join(root, 'curriculum.yaml'), 'utf8')
  .split('\n')
  .map((l) => /^\s*-\s*(\S+)/.exec(l)?.[1])
  .filter(Boolean)
const lessons = units.flatMap((unit) =>
  readdirSync(join(root, 'units', unit, 'lessons'))
    .filter((f) => f.endsWith('.md'))
    .map((f) => `/learn/${unit}/${f.replace(/\.md$/, '')}`),
)

for (const url of lessons) {
  test(`lesson renders: ${url}`, async ({ page }) => {
    const errors = []
    page.on('pageerror', (e) => errors.push(e.message))
    await page.goto(url)
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    const diagrams = page.locator('.mermaid-diagram')
    const count = await diagrams.count()
    for (let i = 0; i < count; i++) {
      await expect(diagrams.nth(i).locator('svg')).toBeVisible()
      // A diagram must fit its box: no sideways scrolling to read it.
      const fits = await diagrams.nth(i).evaluate((box) => box.scrollWidth <= box.clientWidth + 1)
      expect(fits, `diagram ${i + 1} is too wide; try flowchart TD or shorter labels`).toBe(true)
      // Every shape explains itself when you point at it.
      const missing = await diagrams
        .nth(i)
        .evaluate((box) => [...box.querySelectorAll('g.node:not(.has-tip)')].map((n) => n.textContent.trim()))
      expect(missing, `diagram ${i + 1}: add a "%% tip <id>: ..." line for these shapes`).toEqual([])
    }
    await expect(page.getByText("This diagram couldn't be drawn")).toHaveCount(0)
    const images = page.locator('img.lesson-figure')
    for (let i = 0; i < (await images.count()); i++) {
      expect(await images.nth(i).evaluate((img) => img.complete && img.naturalWidth > 0)).toBe(true)
    }
    expect(errors).toEqual([])
  })
}
