/* PyPath's Python worker.
 * Runs in the background (a "Web Worker") so a slow program never freezes the page.
 * It loads Pyodide (Python compiled for the web) from /pyodide/, then waits for jobs:
 *   { type: "init", helpers: { harness, tracer, nodes } }   -> replies { type: "ready" } or { type: "init-error" }
 *   { id, mode: "code" | "tests" | "trace", code, tests }  -> replies { id, result }
 */
// A module worker: Pyodide no longer supports the older "classic" workers.
import { loadPyodide } from '/pyodide/pyodide.mjs'

let ready = null

function toPlain(pyValue) {
  const value = pyValue.toJs({ dict_converter: Object.fromEntries })
  if (pyValue.destroy) pyValue.destroy()
  return value
}

async function init(helpers) {
  const py = await loadPyodide({ indexURL: '/pyodide/' })
  py.FS.mkdirTree('/pypath')
  py.FS.writeFile('/pypath/nodes.py', helpers.nodes)
  py.FS.writeFile('/pypath/harness.py', helpers.harness)
  py.FS.writeFile('/pypath/tracer.py', helpers.tracer)
  py.runPython('import sys\nsys.path.insert(0, "/pypath")\nimport harness, tracer')
  return {
    harness: py.globals.get('harness'),
    tracer: py.globals.get('tracer'),
  }
}

self.onmessage = async (event) => {
  const msg = event.data
  if (msg.type === 'init') {
    ready = init(msg.helpers)
    try {
      await ready
      self.postMessage({ type: 'ready' })
    } catch (err) {
      self.postMessage({ type: 'init-error', error: String(err) })
    }
    return
  }

  const { harness, tracer } = await ready
  let result
  try {
    if (msg.mode === 'tests') result = toPlain(harness.run_tests(msg.code, msg.tests || ''))
    else if (msg.mode === 'trace') result = toPlain(tracer.trace_code(msg.code))
    else result = toPlain(harness.run_code(msg.code))
  } catch (err) {
    result = { ok: false, stdout: '', error: String(err), results: [] }
  }
  self.postMessage({ id: msg.id, result })
}
