import { describe, expect, it } from 'vitest'
import { DEFAULT_PARAMS, normalize, randomHouse, type Annex, type HouseParams, type RoofType, type WallType } from '../engine/params.ts'
import { STOREY } from '../engine/plan.ts'
import { buildHouse, GROUND, type Built } from './build.ts'
import { apart, frame, onScreen, PIN_BOX, spread } from './frame.ts'

const HOUSES: HouseParams[] = [
  ...(['doua-ape', 'patru-ape', 'o-apa', 'terasa'] as RoofType[]).flatMap(roof => ([1, 2] as const).flatMap(floors => (['fara', 'garaj', 'pergola'] as Annex[]).map((annex, i) =>
    normalize({ ...DEFAULT_PARAMS, roof, floors, annex, wall: (['caramida', 'bca', 'lemn'] as WallType[])[i], pitch: roof === 'o-apa' ? 10 : 36, stone: i === 1, terrace: i === 0, balcony: i !== 1, gableGlass: i === 2 })))),
  ...Array.from({ length: 16 }, (_, i) => randomHouse(i + 1)),
]
const name = (p: HouseParams) => `${p.roof}, ${p.floors} niveluri, ${p.annex}, ${p.wall}`
/** Între ce înălțimi stă, în casa întreagă, ce desenează o bucată dintr-un strat. */
const range = (b: Built, piece: number, layers: string[]) => {
  const ys = b.parts.filter(q => layers.includes(q.layer)).flatMap(q => q.slices.filter(s => s.piece === piece).flatMap(s => Array.from({ length: s.count }, (_, i) => q.geometry.attributes.position.getY(s.start + i))))
  return ys.reduce(([lo, hi], y) => [Math.min(lo, y), Math.max(hi, y)], [Infinity, -Infinity])
}

describe('casa desfăcută', () => {
  const built = HOUSES.map(p => ({ p, b: buildHouse(p) }))

  it('fiecare corp intră într-o bucată, o singură dată', () => {
    for (const { p, b } of built) for (const q of b.parts) {
      let end = 0
      for (const s of q.slices) { expect(s.start, `${name(p)}: ${q.key}`).toBe(end); expect(b.pieces[s.piece], `${name(p)}: ${q.key}`).toBeDefined(); end += s.count }
      expect(end, `${name(p)}: ${q.key}`).toBe(q.geometry.attributes.position.count)
    }
  })
  it('are teren, fundație, pereți la fiecare nivel, planșee și acoperiș, fiecare mai sus decât cea dinainte', () => {
    for (const { p, b } of built) {
      const flat = p.roof === 'terasa', walls = p.floors === 2 ? ['pereti', 'plansee', 'pereti'] : ['pereti']
      expect(b.pieces.map(q => q.layer), name(p)).toEqual(['teren', 'fundatie', ...walls, ...(flat ? ['plansee'] : []), 'acoperis'])
      b.pieces.forEach((q, i) => { expect(range(b, i, [q.layer])[1], `${name(p)}: ${q.title}`).toBeGreaterThan(-Infinity); if (i) expect(q.lift).toBeGreaterThan(b.pieces[i - 1].lift) })
    }
  })
  it('fundația iese toată din groapă', () => {
    for (const { p, b } of built) expect(range(b, 1, ['fundatie'])[0] + b.pieces[1].lift, name(p)).toBeGreaterThan(GROUND + 0.5)
  })
  it('zidurile și ferestrele etajului nu rămân la parter, nici invers', () => {
    for (const { p, b } of built.filter(q => q.p.floors === 2)) {
      const up = b.pieces.findIndex(q => q.layer === 'pereti' && q.level === 1)
      expect(range(b, up, ['pereti', 'ferestre', 'izolatie', 'structura'])[0], name(p)).toBeGreaterThan(STOREY - 0.1)
      expect(range(b, 2, ['ferestre'])[1], name(p)).toBeLessThan(STOREY)
    }
  })
  it('încape toată în zona liberă, cu loc pentru etichete', () => {
    const inset = { left: 348, right: 376, top: 156, bottom: 280 }
    for (const { p, b } of built) for (const size of [{ width: 1280, height: 720 }, { width: 1440, height: 900 }, { width: 1920, height: 1080 }]) for (const west of [false, true]) {
      const f = frame({ built: b, view: 'desfacuta', level: 0, west, size, inset, zoom: 1 })
      for (const q of apart(b)) {
        const { x, y } = onScreen(q.at, f, size), at = `${name(p)} la ${size.width}`
        expect(x, at).toBeGreaterThanOrEqual(inset.left); expect(x, at).toBeLessThanOrEqual(size.width - inset.right - PIN_BOX.SIDE)
        expect(y, at).toBeGreaterThanOrEqual(inset.top); expect(y, at).toBeLessThanOrEqual(size.height - inset.bottom)
      }
    }
  })
  it('etichetele se depărtează doar cât trebuie', () => {
    expect(spread([300, 200, 100], 38)).toEqual([300, 200, 100])
    const s = spread([300, 290, 280], 38)
    expect(s[0] - s[1]).toBeCloseTo(38); expect(s[1] - s[2]).toBeCloseTo(38); expect(s[1]).toBeCloseTo(290)
  })
})
