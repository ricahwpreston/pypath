import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import contentMeta from './tools/vite/contentMeta.js'

// Libraries go in their own files, so a content update doesn't make the
// browser download them again. Anything not listed stays in the main file.
const LIBRARY_FILES = [
  { name: 'react', test: /node_modules[\\/](react|react-dom|react-router|react-router-dom|scheduler|cookie|set-cookie-parser)[\\/]/ },
  { name: 'markdown', test: /node_modules[\\/](react-markdown|remark-[^\\/]+|micromark[^\\/]*|mdast-[^\\/]+|hast-[^\\/]+|unist-[^\\/]+|unified|vfile[^\\/]*|property-information|[^\\/]*-to-[^\\/]+|decode-named-character-reference|character-entities[^\\/]*|space-separated-tokens|comma-separated-tokens|html-url-attributes|trim-lines|devlop|bail|ccount|zwitch|longest-streak|markdown-table|is-plain-obj|trough|extend|style-to-[^\\/]+|inline-style-parser|estree-util-is-identifier-name|@ungap)[\\/]/ },
  { name: 'yaml', test: /node_modules[\\/]yaml[\\/]/ },
  // The small index of lessons and problems (titles, quizzes, practice). The full text of
  // each lesson and problem is NOT here: it gets its own small file, loaded when you open it.
  { name: 'content', test: /[\\/]content[\\/].*(\.yaml(\?raw)?|\.md\?meta)$|[\\/]src[\\/]content[\\/]files\.js$/ },
]

export default defineConfig({
  plugins: [contentMeta(), react()],
  build: {
    rolldownOptions: {
      output: { advancedChunks: { groups: LIBRARY_FILES } },
    },
  },
  test: {
    environment: 'jsdom',
    setupFiles: ['./tests/setup.js'],
    include: ['tests/**/*.test.{js,jsx}'],
    env: { TZ: 'Asia/Manila' },
  },
})
