import { parseFrontmatter, splitSections } from './frontmatter.js'

// Every lesson has these "## " sections, in this order.
// (Quick check and Practice come from the lesson's .quiz.yaml and .practice.yaml files.)
export const REQUIRED_SECTIONS = [
  'Why this matters',
  'The big idea',
  'Picture it',
  'Watch it',
  'Step through it',
  'Try it',
  'Common mistakes',
  'Cheat sheet',
]

export function parseLesson(mdText, path, errors) {
  const { data, body } = parseFrontmatter(mdText, path, errors)
  return {
    id: data.id,
    title: data.title,
    minutes: data.minutes,
    video: data.video,
    sections: splitSections(body),
  }
}
