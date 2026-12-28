import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { PLAN_LAYERS, type PlanLayer } from '../content/types.ts'
import { DEFAULT_PARAMS, MODEL_HOUSE, normalize, type HouseParams } from '../engine/params.ts'
import { Plan2D } from './Plan2D.tsx'
import { onPaper, PlanSheet, SHEET } from './PlanSheet.tsx'

const draw = (upTo?: PlanLayer) => renderToStaticMarkup(<Plan2D params={MODEL_HOUSE} level={0} upTo={upTo} />)
const layers = (svg: string) => [...svg.matchAll(/data-layer="([a-z]+)"/g)].map(m => m[1])

describe('planul pe straturi', () => {
  it('fiecare etapă păstrează straturile dinainte și adaugă unul', () => {
    for (const l of PLAN_LAYERS.slice(2)) expect(new Set(layers(draw(l)))).toEqual(new Set(PLAN_LAYERS.slice(2, PLAN_LAYERS.indexOf(l) + 1)))
  })
  it('doar ultimul strat e evidențiat, iar planul din pagina casei nu are niciunul', () => {
    for (const l of PLAN_LAYERS.slice(2)) expect([...new Set([...draw(l).matchAll(/data-layer="([a-z]+)" class="is-new"/g)].map(m => m[1]))]).toEqual([l])
    const full = renderToStaticMarkup(<Plan2D params={DEFAULT_PARAMS} level={1} />)
    expect(full).not.toContain('is-new'); expect(full).not.toContain('pl-grid'); expect(full).not.toContain('mobila')
  })
  it('foaia goală nu arată casa, amprenta o arată cu măsurile din lecție', () => {
    expect(renderToStaticMarkup(<PlanSheet params={MODEL_HOUSE} />)).not.toContain('10,80')
    const s = renderToStaticMarkup(<PlanSheet params={MODEL_HOUSE} footprint />)
    for (const t of ['10,80 m', '21,6 cm', '8,80 m', '17,6 cm']) expect(s).toContain(t)
  })
  it('la 1:50 casa-model cu cote cere A3, pe A4 nu mai rămâne loc', () => {
    const h = onPaper(MODEL_HOUSE), cote = 3
    expect(h.width + cote).toBeLessThan(SHEET.width - 3); expect(h.height + cote).toBeLessThan(SHEET.height - 2)
    expect(h.height + cote).toBeGreaterThan(21 - 2)
  })
})

describe('terasa și balconul pe planul cotat', () => {
  const at = (level: number, h: Partial<HouseParams>) => renderToStaticMarkup(<Plan2D params={normalize({ ...DEFAULT_PARAMS, ...h })} level={level} />)
  it('terasa apare la parter, cu nume și cote', () => {
    for (const floors of [1, 2] as const) { const s = at(0, { terrace: true, floors }); expect(s).toContain('>Terasă<'); expect(s).toContain('>3,30<') }
    expect(at(1, { terrace: true })).not.toContain('>Terasă<'); expect(at(0, {})).not.toContain('>Terasă<')
  })
  it('balconul apare la etaj, cu nume și cote; la parter doar conturul lui', () => {
    const s = at(1, { balcony: true }); expect(s).toContain('>Balcon<'); expect(s).toContain('>1,50<')
    expect(at(0, { balcony: true })).not.toContain('>Balcon<'); expect(at(0, { balcony: true })).toContain('pl-above')
    expect(at(0, { balcony: true, floors: 1 })).toBe(at(0, { floors: 1 }))
  })
})
