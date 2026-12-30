import { describe, expect, it } from 'vitest'
import { FILES } from '../ui/desene/Pic.tsx'
import { from } from './gratuite.ts'
import { CHAPTERS, LESSONS, MODULES, PAID } from './index.ts'
import { paidLessons } from './platite.ts'

describe('lecțiile plătite', () => {
  it('au un fișier pentru fiecare modul, numit după el', () => {
    const files = Object.keys(import.meta.glob('./platite/*.ts')).map(f => f.replace(/^.*\/|\.ts$/g, ''))
    expect(files.sort()).toEqual(MODULES.map(m => m.id).sort())
  })
  it('sunt marcate ca plătite și pot lua pași din lecțiile existente', () => {
    const [l] = paidLessons([['./platite/fundatie.ts', mods => {
      const { S, src } = from(mods)
      return [{ id: 'fundatie-proba', title: 'Probă', minutes: 5, goal: '', steps: [S('fundatie-de-ce-sta-casa', 1, 'estimate')], remember: [], sources: src('fundatie-de-ce-sta-casa') }]
    }]], CHAPTERS)
    expect(l.paid).toBe(true); expect(l.chapter).toBe('fundatie'); expect(l.steps[0].type).toBe('estimate')
  })
  it('nu sunt printre cele deschise și nu se numără la progres', () => {
    expect(LESSONS.some(l => l.paid)).toBe(false); expect(MODULES.flatMap(m => m.lessons).some(l => l.paid)).toBe(false)
    const ids = new Set(LESSONS.map(l => l.id)); expect(PAID.filter(l => ids.has(l.id))).toEqual([])
  })
})
describe('desenele', () => {
  const names = FILES.flatMap(f => Object.keys(f))
  it('au nume care nu se repetă între fișiere', () => { expect(names.filter((n, i) => names.indexOf(n) !== i)).toEqual([]) })
  it('există pentru fiecare pas care cere unul', () => {
    for (const l of [...LESSONS, ...PAID]) for (const [i, s] of l.steps.entries()) if (s.pic) expect(names, `${l.id}#${i + 1}`).toContain(s.pic)
  })
})
