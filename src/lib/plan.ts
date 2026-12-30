import { create } from 'zustand'
import type { LabId } from '../content/types.ts'
import { go, VERIFICARE } from './router.ts'

/** Varianta completă, în lei. */
export const PRET = 149

/**
 * Ce vede omul: varianta gratuită sau cea plătită. Nu există încă plată, deci vizitatorii văd mereu varianta gratuită.
 * Butonul de test apare pe calculatorul de lucru și, pe site, doar în fila în care ai deschis `#lectii-verificare`.
 */
const KEY = 'verificare'
const read = () => { try { return sessionStorage.getItem(KEY) } catch { return null } }

export const usePlan = create<{ test: boolean; paid: boolean }>(() => ({ test: import.meta.env.DEV || read() !== null, paid: read() === '1' }))
export function setPaid(paid: boolean) {
  try { sessionStorage.setItem(KEY, paid ? '1' : '0') } catch { /* fără stocare: ține până la reîncărcare */ }
  usePlan.setState({ test: true, paid })
  // altfel linkul de verificare ar redeschide tot la reîncărcare
  if (!paid && location.hash === VERIFICARE) go('lectii')
}
if (typeof location !== 'undefined') { const f = () => { if (location.hash === VERIFICARE) setPaid(true) }; f(); addEventListener('hashchange', f) }

/** Laboratorul gratuit. Celelalte țin de varianta plătită, dar merg în continuare în lecții. */
export const FREE_LAB: LabId = 'perete'
export const labOpen = (id: LabId, paid: boolean) => paid || id === FREE_LAB
