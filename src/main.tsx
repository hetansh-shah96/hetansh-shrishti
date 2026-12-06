import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

// Check for a new deploy whenever the app comes back to the foreground, so it rarely runs stale.
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible') navigator.serviceWorker?.getRegistration().then(r => r?.update()).catch(() => {})
})

// When a new version takes over (autoUpdate skips waiting), reload so the guest sees it now,
// not two app restarts later. Skip the very first install, and don't yank a half-typed field.
if (navigator.serviceWorker) {
  const hadController = !!navigator.serviceWorker.controller
  let reloaded = false
  const reload = () => { if (!reloaded) { reloaded = true; location.reload() } }
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!hadController) return
    const typing = document.activeElement instanceof HTMLInputElement || document.activeElement instanceof HTMLTextAreaElement
    if (!typing || document.visibilityState === 'hidden') return reload()
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') reload() }, { once: true })
  })
}
