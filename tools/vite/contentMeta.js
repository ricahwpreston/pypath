import { readFile } from 'node:fs/promises'

// Lets the site import just the start of a lesson or problem file:
//   import meta from '/content/units/03-x/lessons/01-y.md?meta'
// gives { front, why }: the text of the settings block between the "---" lines, and
// the first paragraph of "## Why this matters" (used on the Today page).
// The rest of the file is loaded only when you open that lesson or problem.
export function readMeta(text) {
  const front = /^---\r?\n([\s\S]*?)\r?\n---/.exec(text)
  const why = /^## Why this matters[ \t]*\r?\n([\s\S]*?)(?=^## |(?![\s\S]))/m.exec(text)
  return {
    front: front ? front[1] : '',
    why: why ? why[1].trim().split(/\r?\n\s*\r?\n/)[0] : '',
  }
}

export default function contentMeta() {
  return {
    name: 'pypath-content-meta',
    enforce: 'pre',
    async load(id) {
      const [file, query] = id.split('?')
      if (query !== 'meta' || !file.endsWith('.md')) return null
      this.addWatchFile(file)
      const text = await readFile(file, 'utf8')
      return `export default ${JSON.stringify(readMeta(text))}`
    },
  }
}
