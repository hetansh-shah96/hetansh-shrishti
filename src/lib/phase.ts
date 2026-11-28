import { PHASES, type PhaseId } from '../config'

const PREVIEW_KEY = 'hs-preview'
if (typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('preview')) {
  localStorage.setItem(PREVIEW_KEY, '1')
}
export const isPreview = () => localStorage.getItem(PREVIEW_KEY) === '1'

export function currentPhase(now = new Date()): PhaseId {
  if (isPreview()) return 4
  let p: PhaseId = 1
  for (const ph of PHASES) if (now >= new Date(ph.unlock + 'T00:00:00+05:30')) p = ph.id
  return p
}
export const isUnlocked = (id: PhaseId) => currentPhase() >= id
export const phaseInfo = (id: PhaseId) => PHASES.find(p => p.id === id)!
export const fmtDate = (iso: string) =>
  new Date(iso + 'T00:00:00+05:30').toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
