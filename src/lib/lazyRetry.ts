import { lazy, type ComponentType } from 'react'

const KEY = 'hs-chunk-reload'

/** After a deploy, old screen files disappear. If loading one fails, reload once to pick up the new version. */
export function reloadForNewVersion(): boolean {
  const last = Number(sessionStorage.getItem(KEY) || 0)
  if (Date.now() - last < 30000) return false // already tried in the last 30s: don't loop
  sessionStorage.setItem(KEY, String(Date.now()))
  location.reload()
  return true
}

export function lazyRetry<T extends ComponentType<any>>(load: () => Promise<{ default: T }>) {
  return lazy(() => load().catch(err => {
    if (reloadForNewVersion()) return new Promise<{ default: T }>(() => {}) // page is reloading
    throw err
  }))
}

// Vite fires this when a preloaded file of a lazy screen is missing.
window.addEventListener('vite:preloadError', e => { if (reloadForNewVersion()) e.preventDefault() })
