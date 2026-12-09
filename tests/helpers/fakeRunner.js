import { vi } from 'vitest'
import { setRunnerForTests } from '../../src/runner/useRunner.js'

// A pretend Python runner for page tests. `handler(request)` returns the result.
export function installFakeRunner(handler, status = 'ready') {
  const runner = {
    run: vi.fn(async (request) => handler(request)),
    retry: vi.fn(),
    subscribe: () => () => {},
    status: () => status,
  }
  setRunnerForTests(runner)
  return runner
}
