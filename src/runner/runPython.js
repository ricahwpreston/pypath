// Talks to the Python worker (public/runner-worker.js).
// The worker runs Python in the background so the page never freezes.
// If a run takes longer than the limit, we stop the worker and start a new one.

export const TIMEOUT_MESSAGE = 'Stopped after 5 seconds. Check for a loop that never ends.'
export const FAILED_MESSAGE = "Python couldn't load. Check your connection and try again."
export const LOADING_MESSAGE = 'Loading Python… (first time takes a moment)'

const timeoutResult = () => ({ ok: false, timedOut: true, stdout: '', error: TIMEOUT_MESSAGE, results: [] })
const failedResult = () => ({ ok: false, stdout: '', error: FAILED_MESSAGE, results: [] })

function normalize(result = {}) {
  return { ...result, ok: Boolean(result.ok), stdout: result.stdout ?? '', error: result.error ?? null }
}

export function createRunner({
  WorkerClass = globalThis.Worker,
  workerUrl = '/runner-worker.js',
  timeoutMs = 5000,
  helpers,
} = {}) {
  let worker
  let status = 'loading'
  let nextId = 1
  let waiting = [] // runs asked for before Python was ready
  const pending = new Map() // id -> { resolve, timer }
  const listeners = new Set()

  function setStatus(next) {
    status = next
    listeners.forEach((fn) => fn())
  }

  function start() {
    worker = new WorkerClass(workerUrl, { type: 'module' })
    setStatus('loading')
    const fail = () => {
      setStatus('failed')
      const queued = waiting
      waiting = []
      queued.forEach((w) => w.fail())
    }
    worker.onerror = () => {
      if (status === 'loading') fail()
    }
    worker.onmessage = (event) => {
      const data = event.data
      if (data.type === 'ready') {
        setStatus('ready')
        const queued = waiting
        waiting = []
        queued.forEach((w) => w.go())
      } else if (data.type === 'init-error') {
        fail()
      } else if (pending.has(data.id)) {
        const { resolve, timer } = pending.get(data.id)
        clearTimeout(timer)
        pending.delete(data.id)
        resolve(normalize(data.result))
      }
    }
    worker.postMessage({ type: 'init', helpers })
  }

  function stopAll(makeResult) {
    for (const { resolve, timer } of pending.values()) {
      clearTimeout(timer)
      resolve(makeResult())
    }
    pending.clear()
  }

  function run(request) {
    return new Promise((resolve) => {
      const go = () => {
        const id = nextId++
        const timer = setTimeout(() => {
          pending.delete(id)
          worker.terminate()
          stopAll(timeoutResult)
          resolve(timeoutResult())
          start()
        }, timeoutMs)
        pending.set(id, { resolve, timer })
        worker.postMessage({ id, ...request })
      }
      if (status === 'ready') go()
      else if (status === 'failed') resolve(failedResult())
      else waiting.push({ go, fail: () => resolve(failedResult()) })
    })
  }

  function retry() {
    worker.terminate()
    stopAll(failedResult)
    start()
  }

  function subscribe(fn) {
    listeners.add(fn)
    return () => listeners.delete(fn)
  }

  start()
  return { run, retry, subscribe, status: () => status }
}
