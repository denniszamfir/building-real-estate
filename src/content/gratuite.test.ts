import { describe, expect, it } from 'vitest'
import { ICONS, SYMS } from '../ui/desene/Mark.tsx'
import { marks, textsOf } from '../lib/termeni.ts'
import { CHAPTERS, LESSONS, lessonById, MODULES, PAID } from './index.ts'

const free = LESSONS.filter(l => l.hook), short = [...free, ...PAID]
/** Câte rânduri are pasul, deci câte iconițe îi trebuie. */
const rows = (s: (typeof LESSONS)[number]['steps'][number]) => (s.type === 'match' ? s.pairs.length : s.type === 'order' ? s.items.length : 0)

describe('cele 10 module', () => {
  it('cuprind toate lecțiile, în aceeași ordine, fiecare cu o lecție gratuită la început', () => {
    expect(MODULES).toHaveLength(10); expect(MODULES.flatMap(m => m.lessons.map(l => l.id))).toEqual(CHAPTERS.flatMap(c => c.lessons.map(l => l.id)))
    for (const m of MODULES) expect(m.lessons.map(l => !!l.hook), m.id).toEqual(m.lessons.map((_, i) => !i))
  })
})
describe('lecțiile gratuite', () => {
  it('explică „coloana” de scurgere ca țeavă, nu ca un cablu', () => {
    const l = lessonById('electric-gratuit')!, defs = l.steps.flatMap(s => { const m = marks(s.chapter ?? l.chapter, textsOf(s)); return [...[...m.inline.values()].flat(), ...m.chips] }).filter(h => h.term === 'Coloană').map(h => h.def)
    expect(defs).toHaveLength(3); for (const d of defs) expect(d).toContain('Țeav')
  })
  it('sunt primele în modulul lor', () => { expect(free.map(l => l.id)).toEqual(['teren-gratuit', 'proiect-gratuit', 'fundatie-gratuit', 'structura-gratuit', 'acoperis-gratuit', 'ferestre-gratuit', 'electric-gratuit', 'incalzire-gratuit', 'finisaje-gratuit', 'renovare-gratuit']); for (const l of free) expect(l.module.lessons[0].id).toBe(l.id) })
  it('nu schimbă pașii din care sunt făcute', () => {
    const s = lessonById('teren-buget-pe-etape')!.steps[0]
    expect(s.pic).toBeUndefined(); expect(s.type === 'estimate' && s.question).not.toBe(free[0].steps[0].type === 'estimate' && free[0].steps[0].question)
  })
})
describe('lecțiile gratuite și cele plătite', () => {
  it('au 5, 8 sau 10 pași, niciunul doar cu text, și se termină cu o decizie', () => {
    for (const l of short) {
      expect([5, 8, 10], l.id).toContain(l.steps.length); expect(l.steps.at(-1)!.type, l.id).toBe('scenario')
      for (const [i, s] of l.steps.entries()) expect(!!s.pic || !!s.icons || (s.type === 'text' && !!s.figure) || s.type === 'house' || s.type === 'lab' || (l.id === 'teren-gratuit' && !i), `${l.id}#${i + 1}`).toBe(true)
    }
  })
  it('nu pornesc estimarea chiar de la răspuns', () => {
    for (const l of short) for (const [i, s] of l.steps.entries()) if (s.type === 'estimate') expect(Math.abs((s.min + s.max) / 2 - s.answer), `${l.id}#${i + 1}`).toBeGreaterThan(s.tolerance)
  })
  it('au câte o iconiță cunoscută pentru fiecare rând', () => {
    for (const l of short) for (const s of l.steps) {
      if (s.icons) { expect(s.icons).toHaveLength(rows(s)); for (const n of s.icons) expect(n in ICONS || SYMS.includes(n), n).toBe(true) }
      if (s.type === 'text' && s.figure?.kind === 'sequence') for (const x of s.figure.steps) expect(x.icon! in ICONS, x.title).toBe(true)
    }
  })
})
