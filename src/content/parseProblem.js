import { parseFrontmatter, splitSections, firstCodeBlock } from './frontmatter.js'

export const PROBLEM_SECTIONS = ['Description', 'Starter', 'Tests', 'Hints', 'Solution', 'Explanation']

function parseHints(markdown = '') {
  return markdown
    .split(/\r?\n/)
    .map((line) => /^\s*\d+\.\s+(.*)$/.exec(line))
    .filter(Boolean)
    .map((m) => m[1].trim())
}

export function parseProblem(mdText, path, errors) {
  const { data, body } = parseFrontmatter(mdText, path, errors)
  const s = splitSections(body)
  return {
    id: data.id,
    title: data.title,
    difficulty: data.difficulty,
    pattern: data.pattern,
    function: data.function,
    similar: data.similar,
    description: s.Description ?? '',
    examples: s.Examples ?? '',
    starter: firstCodeBlock(s.Starter),
    tests: firstCodeBlock(s.Tests),
    hints: parseHints(s.Hints),
    solution: firstCodeBlock(s.Solution),
    explanation: s.Explanation ?? '',
  }
}
