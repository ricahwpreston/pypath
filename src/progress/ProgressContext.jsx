import { createContext, useCallback, useContext, useState } from 'react'
import { loadProgress, safeStorage, saveProgress } from './store.js'

// Shares your progress with every page. Any change is saved right away.
const ProgressContext = createContext(null)

export function ProgressProvider({ children, storage }) {
  const [store] = useState(() => (storage === undefined ? safeStorage() : storage))
  const [progress, setProgress] = useState(() => loadProgress(store))

  const update = useCallback(
    (fn) => {
      setProgress((current) => {
        const next = fn(current)
        saveProgress(next, store)
        return next
      })
    },
    [store],
  )

  return <ProgressContext.Provider value={{ progress, update, storageBlocked: store === null }}>{children}</ProgressContext.Provider>
}

export function useProgress() {
  const value = useContext(ProgressContext)
  if (!value) throw new Error('useProgress must be used inside <ProgressProvider>')
  return value
}
