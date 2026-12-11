import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Libraries go in their own files, so a content update doesn't make the
// browser download them again. Anything not listed stays in the main file.
const LIBRARY_FILES = [
  { name: 'react', test: /node_modules[\\/](react|react-dom|react-router|react-router-dom|scheduler|cookie|set-cookie-parser)[\\/]/ },
  { name: 'markdown', test: /node_modules[\\/](react-markdown|remark-[^\\/]+|micromark[^\\/]*|mdast-[^\\/]+|hast-[^\\/]+|unist-[^\\/]+|unified|vfile[^\\/]*|property-information|[^\\/]*-to-[^\\/]+|decode-named-character-reference|character-entities[^\\/]*|space-separated-tokens|comma-separated-tokens|html-url-attributes|trim-lines|devlop|bail|ccount|zwitch|longest-streak|markdown-table|is-plain-obj|trough|extend|style-to-[^\\/]+|inline-style-parser|estree-util-is-identifier-name|@ungap)[\\/]/ },
  { name: 'yaml', test: /node_modules[\\/]yaml[\\/]/ },
  // The lessons and problems: grows with every unit, and changes more often than the code.
  { name: 'content', test: /[\\/]content[\\/](units|practice)[\\/]|[\\/]content[\\/](curriculum|patterns)\.yaml/ },
]

export default defineConfig({
  plugins: [react()],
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
