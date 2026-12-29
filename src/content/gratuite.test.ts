import { describe, expect, it } from 'vitest'
import { ICONS, SYMS } from '../ui/desene/Mark.tsx'
import { LESSONS, lessonById } from './index.ts'

const free = LESSONS.filter(l => l.hook)
/** Câte rânduri are pasul, deci câte iconițe îi trebuie. */
const rows = (s: (typeof LESSONS)[number]['steps'][number]) => (s.type === 'match' ? s.pairs.length : s.type === 'order' ? s.items.length : 0)

describe('lecțiile gratuite', () => {
  it('sunt primele în modulul lor', () => { expect(free.map(l => l.id)).toEqual(['teren-gratuit', 'proiect-gratuit', 'fundatie-gratuit']); for (const l of free) expect(l.module.lessons[0].id).toBe(l.id) })
  it('nu schimbă pașii din care sunt făcute', () => {
    const s = lessonById('teren-buget-pe-etape')!.steps[0]
    expect(s.pic).toBeUndefined(); expect(s.type === 'estimate' && s.question).not.toBe(free[0].steps[0].type === 'estimate' && free[0].steps[0].question)
  })
  it('au câte o iconiță cunoscută pentru fiecare rând', () => {
    for (const l of free) for (const s of l.steps) {
      if (s.icons) { expect(s.icons).toHaveLength(rows(s)); for (const n of s.icons) expect(n in ICONS || SYMS.includes(n), n).toBe(true) }
      if (s.type === 'text' && s.figure?.kind === 'sequence') for (const x of s.figure.steps) expect(x.icon! in ICONS, x.title).toBe(true)
    }
  })
})
