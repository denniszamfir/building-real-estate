import type { HouseLayer } from '../content/types.ts'
import type { HouseParams } from '../engine/params.ts'
import { phasesFor } from '../engine/phases.ts'
import { SYSTEMS, type View } from './HouseScene.tsx'

/** Din ce unghi se vede cel mai bine un strat. */
export const viewFor = (l: HouseLayer): View => (SYSTEMS.includes(l) ? 'raze' : l === 'finisaje' || l === 'mobilier' ? 'interior' : 'exterior')
/** Casa crește odată cu lecțiile: la fiecare câteva lecții apare următoarea etapă. */
export function stage(params: HouseParams, done: number, total: number) {
  const phases = phasesFor(params), i = Math.min(phases.length - 1, Math.floor((done / total) * phases.length))
  const from = Math.ceil((i / phases.length) * total), to = Math.ceil(((i + 1) / phases.length) * total)
  /** `made` din `need` lecții făcute până la etapa următoare */
  return { phase: phases[i], next: phases[i + 1], left: i + 1 < phases.length ? to - done : 0, made: done - from, need: to - from }
}
