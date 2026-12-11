// Every content file the site knows about. Vite fills these in when the site is built.
// Adding a file in content/ is enough to add a lesson or problem.
//
// To keep the first visit fast, the site starts with a small index only:
// - every .yaml file (curriculum, patterns, quizzes, practice ladders), and
// - just the settings block of each .md file (its title, difficulty, pattern…), via `?meta`.
// The full text of a lesson or problem is a separate file, fetched when you open it.
// (vite.config.js puts this file in the "content" download, next to the index it lists.)
export const raw = import.meta.glob('/content/**/*.yaml', { query: '?raw', import: 'default', eager: true })
export const meta = import.meta.glob('/content/**/*.md', { query: '?meta', import: 'default', eager: true })
export const bodies = import.meta.glob('/content/**/*.md', { query: '?raw', import: 'default' })
export const figureUrls = import.meta.glob('/content/**/figures/*.svg', { query: '?url', import: 'default', eager: true })
