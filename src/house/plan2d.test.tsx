import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { PLAN_LAYERS, type PlanLayer } from '../content/types.ts'
import { DEFAULT_PARAMS, LIMITS, MODEL_HOUSE, normalize, type HouseParams } from '../engine/params.ts'
import { buildHouse } from './build.ts'
import { Plan2D, wallThickness } from './Plan2D.tsx'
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

describe('coșul din piatră pe planul cotat', () => {
  const svg = (h: HouseParams, level: number) => renderToStaticMarkup(<Plan2D params={h} level={level} />)
  /** Conturul coșului de pe plan, ca [x0, z0, x1, z1]. La vest desenul e rotit, deci lățimea lui merge pe z. */
  const drawn = (s: string) => {
    const [, tx, tz, turn, x, y, w, d] = s.match(/class="pl-chimney" transform="translate\(([-\d.]+) ([-\d.]+)\)( rotate\(-90\))?"><title>[^<]+<\/title><rect class="pl-wall" x="([-\d.]+)" y="([-\d.]+)" width="([-\d.]+)" height="([-\d.]+)"/)!
    const [X, Z, a, b, W, D] = [tx, tz, x, y, w, d].map(Number)
    return turn ? [X + b, Z - a - W, X + b + D, Z - a] : [X + a, Z + b, X + a + W, Z + b + D]
  }
  const HOUSES = ([1, 2] as const).flatMap(floors => LIMITS.width(floors).flatMap(width => LIMITS.depth.flatMap(depth => [{}, { gableGlass: true }, { balcony: true }, { roof: 'patru-ape' }, { roof: 'terasa', wall: 'lemn' }].map(o => normalize({ ...DEFAULT_PARAMS, stone: true, floors, width, depth, ...o } as HouseParams)))))
  it('e la fiecare nivel, în același loc și la aceeași mărime ca pe casa 3D', () => {
    const sides = new Set<string>()
    for (const h of HOUSES) {
      const name = JSON.stringify(h), pts = buildHouse(h).parts.filter(q => q.layer === 'pereti' && q.mat === 'chimney').flatMap(q => { const a = q.geometry.attributes.position.array; return Array.from({ length: a.length / 3 }, (_, i) => [a[i * 3] + h.width / 2, a[i * 3 + 2] + h.depth / 2]) })
      const [x0, z0, x1, z1] = [Math.min(...pts.map(p => p[0])), Math.min(...pts.map(p => p[1])), Math.max(...pts.map(p => p[0])), Math.max(...pts.map(p => p[1]))]
      for (let l = 0; l < h.floors; l++) {
        const [a, b, c, d] = drawn(svg(h, l)), T = wallThickness(h), west = c < 0
        sides.add(west ? 'vest' : 'nord')
        // planul nu desenează tencuiala de 2 cm, deci tot ce e afară stă cu 2 cm mai aproape
        if (west) { expect([b, d].map(v => +v.toFixed(3)), name).toEqual([z0, z1].map(v => +v.toFixed(3))); expect(a, name).toBeCloseTo(x0 + 0.02, 3); expect(c, name).toBeCloseTo(-T, 6) }
        else { expect([a, c].map(v => +v.toFixed(3)), name).toEqual([x0, x1].map(v => +v.toFixed(3))); expect(b, name).toBeCloseTo(z0 + 0.02, 3); expect(d, name).toBeCloseTo(-T, 6) }
        expect(west, name).toBe(!h.gableGlass && !(h.balcony && h.floors === 2))
      }
    }
    expect(sides.size).toBe(2)
  }, 30000)
  it('nu atinge cotele și încape în desen', () => {
    for (const h of HOUSES) for (let l = 0; l < h.floors; l++) {
      const s = svg(h, l), [x0, z0] = drawn(s), [vx, vz] = s.match(/viewBox="([^"]+)"/)![1].split(' ').map(Number)
      // liniuțele cotelor de la vest ies cu 22 cm spre casă
      const lines = [...s.matchAll(/<path d="M([-\d.]+) [-\d.]+V/g)].map(m => +m[1]).filter(x => x < -wallThickness(h))
      expect(lines.length).toBeGreaterThan(1); for (const x of lines) expect(x + 0.22, JSON.stringify(h)).toBeLessThan(x0)
      expect(x0).toBeGreaterThan(vx); expect(z0).toBeGreaterThan(vz + 0.2)
    }
  })
  it('fără opțiune nu apare', () => { for (const l of [0, 1]) expect(svg(DEFAULT_PARAMS, l)).not.toMatch(/pl-chimney|coș/); expect(draw()).not.toMatch(/pl-chimney|coș/) })
})
