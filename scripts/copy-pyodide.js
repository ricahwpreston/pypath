// Copies Pyodide (Python for the browser) from node_modules into public/pyodide,
// so the site serves Python itself and works offline after the first visit.
// Runs automatically before `npm run dev` and `npm run build`.
import { cpSync, mkdirSync, existsSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const from = join(root, 'node_modules', 'pyodide')
const to = join(root, 'public', 'pyodide')
const files = [
  'pyodide.js',
  'pyodide.mjs',
  'pyodide.asm.mjs',
  'pyodide.asm.wasm',
  'python_stdlib.zip',
  'pyodide-lock.json',
]

mkdirSync(to, { recursive: true })
for (const file of files) {
  if (existsSync(join(from, file))) cpSync(join(from, file), join(to, file))
}
console.log('Pyodide copied to public/pyodide')
