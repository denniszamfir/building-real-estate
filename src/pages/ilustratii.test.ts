import { describe, expect, it } from 'vitest'
import { MODULES } from '../content/index.ts'
import { phasesFor } from '../engine/phases.ts'
import { buildHouse } from '../house/build.ts'
import { CASA } from '../ui/desene/macheta.tsx'
import { GATA, SCENE } from './ilustratii.tsx'

const built = buildHouse(CASA), layers = new Set<string>(built.parts.map(p => p.layer)), keys = new Set(built.parts.map(p => p.key))
describe('ilustrațiile modulelor', () => {
  it('fiecare modul are una, cu o descriere a lui', () => {
    expect(Object.keys(SCENE).sort()).toEqual(MODULES.map(m => m.id).sort())
    const all = [...Object.values(SCENE), GATA].map(s => s.alt)
    for (const alt of all) expect(alt.length).toBeGreaterThan(20)
    expect(new Set(all).size).toBe(all.length)
  })
  it('se opresc la o etapă care există', () => {
    const order = phasesFor(CASA).map(f => f.layer)
    for (const [id, s] of Object.entries(SCENE)) expect(order, id).toContain(s.house.upTo)
  })
  it('ascund și taie doar piese care există în casa-model', () => {
    for (const [id, { house: h }] of Object.entries(SCENE)) {
      for (const q of h.hide ?? []) expect(layers.has(q) || keys.has(q), `${id}: ${q}`).toBe(true)
      for (const q of Object.keys(h.peel ?? {})) expect(keys, id).toContain(q)
    }
  })
  it('un plan care taie are normala de lungime 1, altfel taie în alt loc', () => {
    for (const { house: h } of Object.values(SCENE)) for (const p of Object.values(h.peel ?? {})) expect(p.normal.length()).toBeCloseTo(1)
  })
})
