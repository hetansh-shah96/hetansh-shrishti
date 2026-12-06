import { OPEN_ALL, PHASES, type PhaseId } from '../config'

const PREVIEW_KEY = 'hs-preview'
if (typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('preview')) {
  localStorage.setItem(PREVIEW_KEY, '1')
}
export const isPreview = () => localStorage.getItem(PREVIEW_KEY) === '1'

/** Phase by calendar date only (used to pick the wedding-week layout). */
export function datePhase(now = new Date()): PhaseId {
  let p: PhaseId = 1
  for (const ph of PHASES) if (now >= new Date(ph.unlock + 'T00:00:00+05:30')) p = ph.id
  return p
}

export function currentPhase(now = new Date()): PhaseId {
  if (OPEN_ALL || isPreview()) return 4
  let p: PhaseId = 1
  for (const ph of PHASES) if (now >= new Date(ph.unlock + 'T00:00:00+05:30')) p = ph.id
  return p
}
export const isUnlocked = (id: PhaseId) => currentPhase() >= id
export const phaseInfo = (id: PhaseId) => PHASES.find(p => p.id === id)!
export const fmtDate = (iso: string) =>
  new Date(iso + 'T00:00:00+05:30').toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
/** Day-of features (live tracker, bingo, hunt) only come alive in wedding week, even when everything else is open early. */
export const dayOfOpen = () => datePhase() >= 4 || isPreview()
