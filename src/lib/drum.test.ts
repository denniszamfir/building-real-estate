import { describe, expect, it } from 'vitest'
import { LESSONS, MODULES, PAID } from '../content/index.ts'
import { DEFAULT_PARAMS } from '../engine/params.ts'
import { phasesFor } from '../engine/phases.ts'
import { MODULE_VIEW, stage } from '../house/view.ts'
import { afterLesson, count, FREE, learned, moduleDone, moduleRows, nextLesson } from './drum.ts'

const old = LESSONS.filter(l => !l.hook), did = (ls: { id: string }[]) => Object.fromEntries(ls.map(l => [l.id, 1]))
const houses = [DEFAULT_PARAMS, { ...DEFAULT_PARAMS, ventilation: !DEFAULT_PARAMS.ventilation }]
const at = (p: typeof DEFAULT_PARAMS, n: number, total: number) => phasesFor(p).findIndex(f => f.layer === stage(p, n, total).phase.layer)

describe('ce lecții se numără', () => {
  it('cele gratuite și, din cele vechi, doar cele făcute', () => {
    expect(FREE).toHaveLength(10); expect(count({})).toEqual({ n: 0, total: 10 })
    expect(count(did(FREE.slice(0, 3)))).toEqual({ n: 3, total: 10 })
    expect(count(did([...FREE.slice(0, 3), ...old.slice(0, 5)]))).toEqual({ n: 8, total: 15 })
  })
  it('nu și cele plătite sau cele care nu mai există', () => { expect(count({ ...did(PAID), 'lectie-stearsa': 1 })).toEqual({ n: 0, total: 10 }) })
})
describe('cât ai învățat', () => {
  it('pornește de la zero și ajunge la toate exercițiile', () => {
    const zero = learned({}), full = learned(did(FREE))
    expect(zero.exercises).toBe(0); expect(zero.minutes).toBe(0); expect(zero.all).toBeGreaterThan(0)
    expect(full).toEqual({ exercises: zero.all, all: zero.all, minutes: FREE.reduce((a, l) => a + l.minutes, 0) })
  })
  it('o lecție veche făcută crește și totalul', () => { const withEx = learned(did(old)); expect(withEx.all - withEx.exercises).toBe(learned({}).all) })
})
describe('următoarea lecție', () => {
  it('e mereu următoarea gratuită', () => {
    FREE.forEach((l, i) => expect(afterLesson(l, did(FREE.slice(0, i + 1)))?.id).toBe(FREE[i + 1]?.id))
    expect(afterLesson(old[20], {})?.id).toBe(FREE[0].id)
  })
  it('sare peste cele făcute și se întoarce la cele rămase în urmă', () => {
    expect(afterLesson(FREE[0], did(FREE.slice(0, 3)))?.id).toBe(FREE[3].id)
    expect(afterLesson(FREE[9], did(FREE.slice(4)))?.id).toBe(FREE[0].id)
  })
  it('nu apare după o lecție plătită', () => { expect(afterLesson(PAID[0], {})).toBeUndefined() })
  it('pornește de la lecția gratuită începută, iar una veche începută vine abia după ele', () => {
    expect(nextLesson({}, {})?.id).toBe(FREE[0].id); expect(nextLesson({}, { [FREE[4].id]: 2, [old[0].id]: 3 })?.id).toBe(FREE[4].id)
    expect(nextLesson({}, { [old[0].id]: 3 })?.id).toBe(FREE[0].id); expect(nextLesson(did(FREE), { [old[0].id]: 3 })?.id).toBe(old[0].id)
    expect(nextLesson(did(FREE), {})).toBeUndefined()
  })
})
describe('lista unui modul', () => {
  it('are 3-4 lecții: prima deschisă, restul închise', () => {
    for (const m of MODULES) { const r = moduleRows(m.id, {}, {}); expect(r.free, m.id).toHaveLength(1); expect([2, 3], m.id).toContain(r.closed.length); expect(r.old, m.id).toEqual([]) }
    expect(MODULES.flatMap(m => moduleRows(m.id, {}, {}).closed)).toHaveLength(PAID.length)
  })
  it('e terminat doar când sunt făcute toate lecțiile lui, nu doar cea gratuită', () => {
    for (const m of MODULES) {
      const { free, closed } = moduleRows(m.id, {}, {})
      expect(moduleDone(m.id, {}), m.id).toBe(false); expect(moduleDone(m.id, did(free)), m.id).toBe(false)
      expect(moduleDone(m.id, did([...free, ...closed.slice(1)])), m.id).toBe(false); expect(moduleDone(m.id, did([...free, ...closed])), m.id).toBe(true)
    }
  })
  it('arată lecțiile vechi doar cui le-a făcut sau le-a început', () => {
    const [a, b] = old, r = MODULES.flatMap(m => moduleRows(m.id, { [a.id]: 1 }, { [a.id]: 0, [b.id]: 2, [old[2].id]: 0 }).old)
    expect(r.map(l => l.id)).toEqual([a.id, b.id])
  })
  it('merge și fără lecții plătite sau cu una nescrisă', () => {
    expect(moduleRows('teren', {}, {}, []).closed).toEqual([])
    expect(moduleRows('teren', {}, {}, [{ ...PAID.find(l => l.module.id === 'teren')!, steps: [] }]).closed).toHaveLength(1)
  })
})
describe('casa', () => {
  it('are o vedere pentru fiecare modul, cu o etapă care există', () => {
    for (const m of MODULES) for (const p of houses) expect(phasesFor(p).map(f => f.layer), m.id).toContain(MODULE_VIEW[m.id]?.upTo)
  })
  it('crește la fiecare lecție gratuită și e gata după a zecea', () => {
    for (const p of houses) {
      const all = FREE.map((_, i) => at(p, i + 1, 10)); expect(all.every((x, i) => x > (all[i - 1] ?? 0)), String(all)).toBe(true)
      expect(all[9]).toBe(phasesFor(p).length - 1); expect(stage(p, 9, 10).left).toBe(1); expect(stage(p, 10, 10).left).toBe(0)
    }
  })
  it('spune etapa la care chiar ajungi', () => {
    for (const p of houses) for (const total of [10, 25, 72]) for (let n = 0; n < total; n++) { const s = stage(p, n, total); if (s.left) { expect(stage(p, n + s.left, total).phase).toEqual(s.next); expect(at(p, n + s.left - 1, total)).toBe(at(p, n, total)) } }
  })
  it('nu dă înapoi pentru cine are deja lecții vechi făcute', () => {
    for (const p of houses) for (let d = 0; d <= old.length; d++) for (let f = 0; f <= 10; f++) expect(at(p, d + f, 10 + d)).toBeGreaterThanOrEqual(at(p, d + f, 72))
  })
})
