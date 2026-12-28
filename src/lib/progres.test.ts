import { describe, expect, it } from 'vitest'
import { DEFAULT_PARAMS, randomHouse } from '../engine/params.ts'
import { fileName, read, write, type Saved } from './progres.ts'

const saved: Saved = { params: randomHouse(42), done: { 'teren-acte-in-ordine': 1767000000000 }, cards: { 'teren-acte-in-ordine#0': { box: 2, due: 1767300000000 } }, at: { 'teren-acte-in-ordine': 0, 'proiect-plan': 3 } }
const change = (f: (o: any) => void) => { const o = JSON.parse(write(saved)); f(o); return read(JSON.stringify(o)) }

describe('fișierul de progres', () => {
  it('aduce înapoi lecțiile, fișele, pasul și casa', () => {
    expect(read(write(saved))).toEqual({ ok: true, saved })
    for (let i = 1; i < 200; i++) { const s = { ...saved, params: randomHouse(i) }; expect(read(write(s))).toEqual({ ok: true, saved: s }) }
    const empty = { params: DEFAULT_PARAMS, done: {}, cards: {}, at: {} }
    expect(read(write(empty))).toEqual({ ok: true, saved: empty })
  })
  it('ține minte învelitoarea și deschide și fișierele salvate înainte să existe', () => {
    const metal = { ...saved, params: { ...saved.params, cover: 'tabla' as const, coverDown: true, gableGlass: true, stone: true, terrace: true, balcony: true } }
    expect(read(write(metal))).toEqual({ ok: true, saved: metal })
    expect(change(o => { delete o.params.cover; delete o.params.coverDown; delete o.params.gableGlass; delete o.params.stone; delete o.params.terrace; delete o.params.balcony })).toEqual({ ok: true, saved })
    for (const r of [change(o => { o.params.cover = 'paie' }), change(o => { o.params.coverDown = 'da' }), change(o => { o.params.gableGlass = 'da' }), change(o => { o.params.stone = 'da' }), change(o => { o.params.terrace = 1 }), change(o => { o.params.balcony = 'da' })]) expect(r).toMatchObject({ ok: false, why: expect.stringContaining('stricat') })
  })
  it('refuză ce nu e fișierul nostru', () => {
    for (const t of ['', 'salut', '[]', 'null', '{}', '{"app":"altceva"}']) expect(read(t)).toMatchObject({ ok: false, why: expect.stringContaining('nu e un progres') })
  })
  it('refuză un fișier tăiat sau stricat', () => {
    const t = write(saved)
    expect(read(t.slice(0, t.length / 2))).toMatchObject({ ok: false, why: expect.stringContaining('stricat') })
    const bad = [
      change(o => { delete o.params }), change(o => { o.params.roof = 'toString' }), change(o => { o.params.width = null }), change(o => { o.params.floors = 7 }), change(o => { delete o.done }), change(o => { o.done = [] }),
      change(o => { o.done.x = 'da' }), change(o => { o.at.x = 1.5 }), change(o => { o.cards.x = null }), change(o => { o.cards.x = { box: 9, due: 1 } }), change(o => { delete o.version }),
    ]
    for (const r of bad) expect(r).toMatchObject({ ok: false, why: expect.stringContaining('stricat') })
  })
  it('spune când fișierul e dintr-o versiune mai nouă', () => { expect(change(o => { o.version = 2 })).toMatchObject({ ok: false, why: expect.stringContaining('mai nouă') }) })
  it('numele fișierului are data locală', () => { expect(fileName(new Date(2026, 0, 5))).toBe('prispa-progres-2026-01-05.json') })
})
