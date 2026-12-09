import { readYaml } from './parseYamlFiles.js'

// A content file may start with a block of settings between two "---" lines:
//
//   ---
//   title: Loops
//   minutes: 20
//   ---
//   The lesson text...
// A typo in the settings is recorded in `errors` (with the file's line number) instead of crashing.
export function parseFrontmatter(text, path, errors) {
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/.exec(text)
  if (!match) return { data: {}, body: text }
  return { data: readYaml(match[1], path, errors, 1), body: text.slice(match[0].length) }
}

// Splits markdown into { "Heading": "text under it" } using "## " headings.
export function splitSections(body) {
  const sections = {}
  let current = null
  for (const line of body.split(/\r?\n/)) {
    const heading = /^## (.+?)\s*$/.exec(line)
    if (heading) {
      current = heading[1]
      sections[current] = ''
    } else if (current) {
      sections[current] += line + '\n'
    }
  }
  return sections
}

// The code inside the first ``` block of some markdown, or "".
export function firstCodeBlock(markdown = '') {
  const match = /```[^\n]*\n([\s\S]*?)```/.exec(markdown)
  return match ? match[1] : ''
}
