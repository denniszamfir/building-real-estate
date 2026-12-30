import { describe, expect, it } from 'vitest'
import { DEFAULT_PARAMS, normalize, randomHouse, STYLE_SET, type HouseParams } from '../engine/params.ts'
import { buildHouse } from './build.ts'

const HOUSES: Record<string, HouseParams> = {
  'casa de la început': DEFAULT_PARAMS,
  'nordic, cu etaj, garaj': normalize({ ...DEFAULT_PARAMS, ...STYLE_SET.nordic, annex: 'garaj' }),
  'lemn, terasă, radiatoare': normalize({ ...DEFAULT_PARAMS, wall: 'lemn', roof: 'terasa', floorHeating: false }),
  ...Object.fromEntries([11, 222, 3333, 4444, 5555, 6666, 7777, 8888].map(s => [`casa ${s}`, randomHouse(s)])),
}
describe('șantierul', () => {
  for (const [name, p] of Object.entries(HOUSES)) it(`fiecare corp ajunge la locul lui până la sfârșitul etapei: ${name}`, () => {
    for (const q of buildHouse(p).parts) {
      const w = q.geometry.attributes.aWhen, f = q.geometry.attributes.aFrom, bad: string[] = []
      expect(w.count, q.key).toBe(q.geometry.attributes.position.count)
      for (let i = 0; i < w.count; i++) {
        const [s, e, kind] = [w.getX(i), w.getY(i), w.getZ(i)], from = [f.getX(i), f.getY(i), f.getZ(i)]
        if (!(s >= -1e-6 && e >= s && e <= 1 + 1e-6) || !from.every(Number.isFinite)) bad.push(`${s} ${e} ${from}`)
        // la umplere, `aFrom` spune al câtelea se pune punctul: între 0 și 1
        if (kind === 2 && from.slice(0, 2).some(v => v < 0 || v > 1)) bad.push(`umplere ${from}`)
      }
      expect(bad.slice(0, 3), q.key).toEqual([])
    }
  })
})
