import type { HouseLayer } from '../content/types.ts'
import { SYSTEMS, type View } from './HouseScene.tsx'

/** Din ce unghi se vede cel mai bine un strat. */
export const viewFor = (l: HouseLayer): View => (SYSTEMS.includes(l) ? 'raze' : l === 'finisaje' || l === 'mobilier' ? 'interior' : 'exterior')
