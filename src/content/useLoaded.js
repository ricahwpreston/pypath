import { useEffect, useState } from 'react'
import { loadBody } from './loadContent.js'

// True once the full text of a lesson or problem is loaded. Starts loading it if needed.
export function useLoaded(item) {
  const [, setTick] = useState(0)
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    if (!item || item.loaded) return
    let live = true
    setFailed(false)
    loadBody(item).then(
      () => live && setTick((t) => t + 1),
      () => live && setFailed(true),
    )
    return () => {
      live = false
    }
  }, [item])
  return { ready: Boolean(item?.loaded), failed }
}
