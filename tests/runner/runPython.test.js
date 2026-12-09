import { describe, it, expect, vi, afterEach } from 'vitest'
import { createRunner, TIMEOUT_MESSAGE, FAILED_MESSAGE, LOADING_MESSAGE } from '../../src/runner/runPython.js'

// A pretend Web Worker. Each instance decides how it behaves:
//   "answer"  - says ready, then replies to every run
//   "silent"  - says ready, then never replies (like `while True: pass`)
//   "broken"  - fails to load Python
function makeFakeWorker(behaviours) {
  const instances = []
  class FakeWorker {
    constructor(url) {
      this.url = url
      this.behaviour = behaviours[instances.length] ?? 'answer'
      this.terminated = false
      this.posted = []
      instances.push(this)
    }
    postMessage(msg) {
      this.posted.push(msg)
      queueMicrotask(() => {
        if (this.terminated) return
        if (msg.type === 'init') {
          this.onmessage?.({ data: this.behaviour === 'broken' ? { type: 'init-error', error: 'no wasm' } : { type: 'ready' } })
        } else if (this.behaviour === 'answer') {
          this.onmessage?.({ data: { id: msg.id, result: { ok: true, stdout: `ran ${msg.code}`, error: null } } })
        }
      })
    }
    terminate() {
      this.terminated = true
    }
  }
  return { FakeWorker, instances }
}

const helpers = { harness: '# harness', tracer: '# tracer' }

afterEach(() => {
  vi.useRealTimers()
})

describe('python runner', () => {
  it('sends the helper files to the worker when it starts', async () => {
    const { FakeWorker, instances } = makeFakeWorker([])
    createRunner({ WorkerClass: FakeWorker, helpers })
    expect(instances[0].posted[0]).toEqual({ type: 'init', helpers })
  })

  it('resolves with the worker reply for the matching id', async () => {
    const { FakeWorker } = makeFakeWorker([])
    const runner = createRunner({ WorkerClass: FakeWorker, helpers })
    const [a, b] = await Promise.all([
      runner.run({ mode: 'code', code: 'A' }),
      runner.run({ mode: 'code', code: 'B' }),
    ])
    expect(a.stdout).toBe('ran A')
    expect(b.stdout).toBe('ran B')
    expect(runner.status()).toBe('ready')
  })

  it('times out, stops the worker, and the next run uses a fresh worker that answers', async () => {
    vi.useFakeTimers()
    const { FakeWorker, instances } = makeFakeWorker(['silent', 'answer'])
    const runner = createRunner({ WorkerClass: FakeWorker, helpers, timeoutMs: 50 })

    const pending = runner.run({ mode: 'code', code: 'while True: pass' })
    await vi.advanceTimersByTimeAsync(60)
    const result = await pending

    expect(result).toEqual({ ok: false, timedOut: true, stdout: '', error: TIMEOUT_MESSAGE, results: [] })
    expect(TIMEOUT_MESSAGE).toBe('Stopped after 5 seconds. Check for a loop that never ends.')
    expect(instances[0].terminated).toBe(true)
    expect(instances).toHaveLength(2)

    const next = runner.run({ mode: 'code', code: 'print("ok")' })
    await vi.advanceTimersByTimeAsync(1)
    expect((await next).stdout).toBe('ran print("ok")')
  })

  it('the 5-second clock does not start until Python has loaded', async () => {
    vi.useFakeTimers()
    let release
    class SlowWorker {
      constructor() {
        this.posted = []
      }
      postMessage(msg) {
        this.posted.push(msg)
        if (msg.type === 'init') release = () => this.onmessage({ data: { type: 'ready' } })
        else queueMicrotask(() => this.onmessage({ data: { id: msg.id, result: { ok: true, stdout: 'done', error: null } } }))
      }
      terminate() {}
    }
    const runner = createRunner({ WorkerClass: SlowWorker, helpers, timeoutMs: 50 })
    const pending = runner.run({ mode: 'code', code: 'x' })
    await vi.advanceTimersByTimeAsync(500) // loading takes longer than the run limit
    release()
    await vi.advanceTimersByTimeAsync(1)
    expect((await pending).stdout).toBe('done')
  })

  it('status is "failed" when Python cannot load, runs explain why, and retry() starts loading again', async () => {
    const { FakeWorker, instances } = makeFakeWorker(['broken', 'answer'])
    const runner = createRunner({ WorkerClass: FakeWorker, helpers })
    const result = await runner.run({ mode: 'code', code: 'x' })
    expect(runner.status()).toBe('failed')
    expect(result).toEqual({ ok: false, stdout: '', error: FAILED_MESSAGE, results: [] })
    expect(FAILED_MESSAGE).toBe("Python couldn't load. Check your connection and try again.")

    runner.retry()
    expect(runner.status()).toBe('loading')
    expect(instances[0].terminated).toBe(true)
    await Promise.resolve()
    await Promise.resolve()
    expect(runner.status()).toBe('ready')
  })

  it('a worker that crashes while loading counts as failed, not stuck loading', async () => {
    class CrashingWorker {
      postMessage() {
        queueMicrotask(() => this.onerror?.({ message: 'boom' }))
      }
      terminate() {}
    }
    const runner = createRunner({ WorkerClass: CrashingWorker, helpers })
    const result = await runner.run({ mode: 'code', code: 'x' })
    expect(runner.status()).toBe('failed')
    expect(result.error).toBe(FAILED_MESSAGE)
  })

  it('starts the worker as a module worker', () => {
    const seen = []
    class SpyWorker {
      constructor(url, options) {
        seen.push(options)
      }
      postMessage() {}
      terminate() {}
    }
    createRunner({ WorkerClass: SpyWorker, helpers })
    expect(seen[0]).toEqual({ type: 'module' })
  })

  it('notifies subscribers when the status changes', async () => {
    const { FakeWorker } = makeFakeWorker([])
    const runner = createRunner({ WorkerClass: FakeWorker, helpers })
    const seen = []
    runner.subscribe(() => seen.push(runner.status()))
    await runner.run({ mode: 'code', code: 'x' })
    expect(seen).toContain('ready')
    expect(LOADING_MESSAGE).toBe('Loading Python… (first time takes a moment)')
  })
})
