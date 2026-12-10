import { useSyncExternalStore } from 'react'
import { createRunner } from './runPython.js'
import harness from '../../python/harness.py?raw'
import tracer from '../../python/tracer.py?raw'
import nodes from '../../python/nodes.py?raw'

// One Python runner shared by the whole site, created the first time a page needs it.
let shared = null

export function getRunner() {
  if (!shared) shared = createRunner({ helpers: { harness, tracer, nodes } })
  return shared
}

// For tests: put a pretend runner in place of the real one.
export function setRunnerForTests(runner) {
  shared = runner
}

export function useRunner() {
  const runner = getRunner()
  const status = useSyncExternalStore(runner.subscribe, runner.status)
  return { status, run: runner.run, retry: runner.retry }
}
