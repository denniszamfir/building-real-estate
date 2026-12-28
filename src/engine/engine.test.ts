import { describe, expect, it } from 'vitest'
import { DEFAULT_PARAMS, LIMITS, MODEL_HOUSE, normalize, randomHouse, STYLE_SET, styleOf, type HouseParams } from './params.ts'
import { area, makePlan } from './plan.ts'
import { estimate, uValue } from './estimate.ts'

const many: HouseParams[] = Array.from({ length: 400 }, (_, i) => randomHouse(i + 1))
for (const floors of [1, 2] as const) for (const w of LIMITS.width(floors)) for (const depth of LIMITS.depth) many.push(normalize({ ...many[0], floors, width: w, depth }))
many.push(...many.slice(0, 120).map(p => normalize({ ...p, roof: 'doua-ape', gableGlass: true })), ...many.slice(0, 120).map(p => normalize({ ...p, terrace: true, balcony: true })))

describe('planul generat', () => {
  it('camerele acoperă exact fiecare nivel, fără suprapuneri', () => {
    for (const p of many) {
      const pl = makePlan(p)
      for (let l = 0; l < p.floors; l++) {
        const rs = pl.rooms.filter(r => r.level === l)
        expect(rs.reduce((s, r) => s + area(r), 0)).toBeCloseTo(p.width * p.depth, 4)
        for (const r of rs) { expect(r.x1 - r.x0, `${p.width} ${r.name}`).toBeGreaterThan(1.4); expect(r.z1 - r.z0).toBeGreaterThan(1.2) }
        for (const r of rs.filter(r => r.kind === 'dormitor')) expect(area(r), `${p.width}x${p.depth} ${r.name}`).toBeGreaterThan(7.9)
      }
    }
  })
  it('se ajunge în fiecare cameră din hol', () => {
    for (const p of many) {
      const pl = makePlan(p)
      for (let l = 0; l < p.floors; l++) {
        const rs = pl.rooms.filter(r => r.level === l), seen = new Set([rs.find(r => r.kind === 'hol')!.id])
        for (let k = 0; k < 9; k++) for (const w of pl.inner) if (w.opening) { const [a, b] = w.rooms; if (seen.has(a)) seen.add(b); if (seen.has(b)) seen.add(a) }
        expect(rs.filter(r => !seen.has(r.id)).map(r => `${p.floors}/${p.width}x${p.depth} ${r.name}`)).toEqual([])
      }
    }
  })
  it('golurile încap în pereți și nu se suprapun; camerele de stat au fereastră', () => {
    for (const p of many) {
      const pl = makePlan(p)
      for (const o of pl.outer) o.openings.forEach((g, i) => {
        expect(g.at).toBeGreaterThan(0.1); expect(g.at + g.width).toBeLessThan(o.length - 0.1)
        if (i) expect(g.at).toBeGreaterThan(o.openings[i - 1].at + o.openings[i - 1].width)
      })
      for (const w of pl.inner) if (w.opening) { expect(w.opening.at).toBeGreaterThanOrEqual(w.from); expect(w.opening.at + w.opening.width).toBeLessThanOrEqual(w.to + 1e-6) }
      const lit = new Set(pl.outer.flatMap(o => o.openings.map(g => g.room)))
      for (const r of pl.rooms) if (['living', 'dormitor', 'birou', 'bucatarie'].includes(r.kind)) expect(lit.has(r.id), `${p.floors}/${p.width} ${r.name}`).toBe(true)
    }
  })
})

describe('estimarea', () => {
  it('U pentru 25 cm cărămidă și 15 cm vată e în jur de 0,17', () => expect(uValue([{ m: 0.25, lambda: 0.17 }, { m: 0.15, lambda: 0.036 }])).toBeCloseTo(0.174, 2))
  it('dă valori plauzibile pe toată plaja', () => {
    for (const p of many) {
      const e = estimate(p)
      expect(e.kwhPerM2, JSON.stringify(p)).toBeGreaterThan(5); expect(e.kwhPerM2).toBeLessThan(140)
      expect(e.perM2).toBeGreaterThan(4800); expect(e.perM2).toBeLessThan(11000)
      expect(e.peakKw).toBeGreaterThan(2); expect(e.peakKw).toBeLessThan(16)
    }
  })
  it('izolația mai groasă scade consumul și crește costul', () => {
    const p = many[0], a = estimate({ ...p, insulationCm: 10 }), b = estimate({ ...p, insulationCm: 20 })
    expect(b.kwhYear).toBeLessThan(a.kwhYear); expect(b.total).toBeGreaterThan(a.total)
  })
  it('tabla fălțuită schimbă costul acoperișului, iar pe pereți și costul fațadei', () => {
    const lei = (p: Partial<HouseParams>, layer: string) => estimate(normalize({ ...DEFAULT_PARAMS, ...p })).costs.find(c => c.layer === layer)!.lei
    // lecția: tabla fălțuită e mai scumpă decât cea metalică, dar rămâne în plaja țiglei ceramice montate (150-300 lei/mp)
    const more = lei({ cover: 'tabla' }, 'acoperis') / lei({}, 'acoperis')
    expect(more).toBeGreaterThan(1); expect(more).toBeLessThan(1.1)
    expect(lei({ cover: 'tabla' }, 'izolatie')).toBe(lei({}, 'izolatie'))
    expect(lei({ cover: 'tabla', coverDown: true }, 'izolatie')).toBeGreaterThan(lei({}, 'izolatie'))
    // opțiunile care nu se văd pe casă nu costă nimic
    for (const roof of ['o-apa', 'terasa', 'patru-ape'] as const) expect(lei({ roof, cover: 'tabla', coverDown: true }, 'izolatie')).toBe(lei({ roof }, 'izolatie'))
    for (const roof of ['o-apa', 'terasa'] as const) expect(lei({ roof, cover: 'tabla' }, 'acoperis')).toBe(lei({ roof }, 'acoperis'))
  })
  it('frontonul din sticlă mărește aria ferestrelor, pierderea și costul', () => {
    for (const floors of [1, 2] as const) for (const pitch of LIMITS.pitch('doua-ape')) {
      const p = normalize({ ...DEFAULT_PARAMS, floors, pitch }), a = estimate(p), b = estimate({ ...p, gableGlass: true }), more = b.windowArea - a.windowArea
      const w = (e: typeof a, id: string) => e.losses.find(l => l.id === id)!.wPerK, lei = (e: typeof a, l: string) => e.costs.find(c => c.layer === l)!.lei
      expect(more).toBeGreaterThan(10)
      expect(w(b, 'ferestre')).toBeGreaterThan(w(a, 'ferestre')); expect(w(b, 'pereti')).toBeLessThan(w(a, 'pereti')); expect(b.peakKw).toBeGreaterThan(a.peakKw)
      // același preț pe metru pătrat de fereastră ca până acum, plus regie și TVA
      expect(lei(b, 'ferestre') - lei(a, 'ferestre')).toBeCloseTo(more * 1100 * 1.25 * 1.21, 0); expect(b.total).toBeGreaterThan(a.total)
    }
    // sticla mai înaltă la pantă mai mare
    const area = (pitch: number) => estimate({ ...DEFAULT_PARAMS, gableGlass: true, pitch }).windowArea
    expect(area(46)).toBeGreaterThan(area(34)); expect(area(34)).toBeGreaterThan(area(22))
    for (const roof of ['o-apa', 'terasa', 'patru-ape'] as const) { const p = normalize({ ...DEFAULT_PARAMS, roof }); expect(estimate({ ...p, gableGlass: true })).toEqual(estimate(p)) }
  })
  it('piatra intră în cost, la pereți și la fațadă, fără să schimbe restul', () => {
    for (const annex of ['fara', 'garaj', 'pergola'] as const) for (const facade of ['alb', 'lemn', 'caramida', 'grafit'] as const) for (const floors of [1, 2] as const) {
      const p = normalize({ ...DEFAULT_PARAMS, annex, facade, floors }), a = estimate(p), b = estimate({ ...p, stone: true })
      for (const c of a.costs) { const d = b.costs.find(x => x.layer === c.layer)!.lei - c.lei; if (c.layer === 'pereti' || c.layer === 'izolatie') expect(d, c.layer).toBeGreaterThan(0); else expect(d, c.layer).toBe(0) }
      expect(b.total - a.total).toBeGreaterThan(30000); expect(b.total - a.total).toBeLessThan(150000)
    }
  })
  it('terasa și balconul intră în cost, iar cifra arătată e chiar diferența din total', () => {
    for (const annex of ['fara', 'garaj', 'pergola'] as const) for (const roof of ['doua-ape', 'patru-ape', 'o-apa', 'terasa'] as const) for (const floors of [1, 2] as const) {
      const p = normalize({ ...DEFAULT_PARAMS, annex, roof, floors }), a = estimate(p), t = estimate({ ...p, terrace: true }), b = estimate({ ...p, balcony: true })
      expect(a.outdoor).toEqual([]); expect(t.outdoor.map(o => o.id)).toEqual(['terasa']); expect(t.total - a.total).toBeCloseTo(t.outdoor[0].lei, 0)
      expect(t.outdoor[0].lei).toBeGreaterThan(annex === 'pergola' ? 10000 : 30000); expect(t.outdoor[0].lei).toBeLessThan(80000)
      if (floors === 1) { expect(b).toEqual(a); continue }
      // ușa balconului e socotită la ferestre
      const door = b.costs.find(c => c.layer === 'ferestre')!.lei - a.costs.find(c => c.layer === 'ferestre')!.lei, wall = b.costs.find(c => c.layer === 'izolatie')!.lei - a.costs.find(c => c.layer === 'izolatie')!.lei
      expect(door).toBeGreaterThan(0); expect(b.total - a.total - door - wall).toBeCloseTo(b.outdoor[0].lei, 0)
      expect(b.outdoor[0].lei).toBeGreaterThan(30000); expect(b.outdoor[0].lei).toBeLessThan(80000)
    }
  })
  it('casa-model din lecții rămâne cu țiglă', () => { expect(MODEL_HOUSE.cover).toBe('tigla'); expect(MODEL_HOUSE.coverDown).toBe(false); expect(MODEL_HOUSE.gableGlass).toBe(false); expect(MODEL_HOUSE.stone).toBe(false); expect(MODEL_HOUSE.terrace).toBe(false); expect(MODEL_HOUSE.balcony).toBe(false) })
})

describe('stilul nordic', () => {
  it('apare la „Generează altă casă”, cam o dată din patru, cu toate elementele lui', () => {
    const all = Array.from({ length: 400 }, (_, i) => randomHouse(i + 1)), nordic = all.filter(p => styleOf(p) === 'nordic')
    expect(nordic.length).toBeGreaterThan(60); expect(nordic.length).toBeLessThan(140)
    expect(all.every(p => styleOf(p) !== null)).toBe(true)
    for (const p of nordic) { expect(p).toMatchObject({ roof: 'doua-ape', cover: 'tabla', gableGlass: true, stone: true, terrace: true, facade: 'lemn' }); if (p.floors === 1) expect(p.balcony).toBe(false) }
    for (const on of [true, false]) { expect(nordic.some(p => p.coverDown === on)).toBe(true); expect(nordic.some(p => p.balcony === on)).toBe(true) }
  })
  it('se alege peste orice casă, fără să schimbe mărimea sau instalațiile, și se poate renunța la el', () => {
    for (const p of many) {
      const n = normalize({ ...p, ...STYLE_SET.nordic }), { width, depth, floors, wall, insulation, insulationCm, heating, annex } = p
      expect(styleOf(n)).toBe('nordic'); expect(n).toMatchObject({ width, depth, floors, wall, insulation, insulationCm, heating, annex })
      expect(styleOf(normalize({ ...n, ...STYLE_SET.clasic }))).toBe('clasic')
    }
  })
  it('o casă cu doar câteva elemente nu are stil, iar casa implicită și casa-model rămân clasice', () => {
    expect(styleOf({ ...DEFAULT_PARAMS, stone: true })).toBeNull(); expect(styleOf(DEFAULT_PARAMS)).toBe('clasic')
    expect(MODEL_HOUSE).toEqual({ ...DEFAULT_PARAMS, width: 10, depth: 8 }); expect(styleOf(MODEL_HOUSE)).toBe('clasic')
  })
})
