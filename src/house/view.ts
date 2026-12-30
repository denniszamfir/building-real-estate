import type { HouseLayer, ModuleId } from '../content/types.ts'
import type { HouseParams } from '../engine/params.ts'
import { phasesFor } from '../engine/phases.ts'
import { SYSTEMS, type View } from './HouseScene.tsx'

/** Din ce unghi se vede cel mai bine un strat. */
export const viewFor = (l: HouseLayer): View => (SYSTEMS.includes(l) ? 'raze' : l === 'finisaje' || l === 'mobilier' ? 'interior' : 'exterior')
/** Casa crește odată cu lecțiile: cu cele 10 gratuite ajunge gata. */
export function stage(params: HouseParams, done: number, total: number) {
  const phases = phasesFor(params), last = phases.length - 1, at = (n: number) => Math.min(last, Math.floor((n * phases.length) / total)), i = at(done)
  let left = 0
  if (i < last) do left++; while (at(done + left) === i)
  /** peste `left` lecții casa ajunge la etapa `next`; o lecție poate trece și peste două etape */
  return { phase: phases[i], next: phases[at(done + left)], left }
}

/** Cum se vede casa la un modul terminat: partea despre care ai învățat. */
export const MODULE_VIEW: Partial<Record<ModuleId, { upTo: HouseLayer; view: View; focus?: HouseLayer }>> = {
  teren: { upTo: 'teren', view: 'exterior' }, proiect: { upTo: 'mobilier', view: 'desfacuta' }, fundatie: { upTo: 'fundatie', view: 'exterior' }, structura: { upTo: 'plansee', view: 'exterior' }, acoperis: { upTo: 'acoperis', view: 'exterior' },
  ferestre: { upTo: 'izolatie', view: 'exterior' }, electric: { upTo: 'mobilier', view: 'raze', focus: 'electric' }, incalzire: { upTo: 'mobilier', view: 'raze', focus: 'incalzire' }, finisaje: { upTo: 'mobilier', view: 'interior' }, renovare: { upTo: 'mobilier', view: 'sectiune' },
}
