import { describe, expect, it } from 'vitest'
import { LESSONS } from '../content/index.ts'
import type { HouseLayer } from '../content/types.ts'
import { DEFAULT_PARAMS, randomHouse, type HouseParams } from '../engine/params.ts'
import { buildHouse } from './build.ts'
import { frame, LESSON_INSET, onScreen, PIN_BOX } from './frame.ts'
import { viewFor } from './view.ts'

const SIZES = [{ width: 1280, height: 720 }, { width: 1440, height: 900 }, { width: 1920, height: 1080 }]
const LAYERS = [...new Set(LESSONS.flatMap(l => l.steps.flatMap(s => (s.type === 'house' ? [s.layer] : []))))]
const HOUSES: HouseParams[] = [DEFAULT_PARAMS, ...Array.from({ length: 24 }, (_, i) => randomHouse(i + 1))].map(p => ({ ...p, ventilation: true }))

describe('încadrarea casei în lecții', () => {
  const built = HOUSES.map(p => buildHouse(p))
  const each = (layer: HouseLayer) => built.flatMap(b => SIZES.map(size => { const fit = b.pins.filter(p => p.layer === layer); return { b, size, fit, seen: { built: b, view: viewFor(layer), level: 0, size, inset: LESSON_INSET, zoom: 1 } } }))

  for (const layer of LAYERS) it(`punctele și etichetele încap în zona liberă: ${layer}`, () => {
    const out = each(layer).flatMap(({ size, fit, seen }) => { expect(fit.length).toBeGreaterThan(0); const f = frame({ ...seen, fit }); return fit.flatMap(p => {
      const { x, y } = onScreen(p.at, f, size), I = LESSON_INSET
      return x - PIN_BOX.DOT >= I.left && x + PIN_BOX.DOT <= size.width - I.right && y - PIN_BOX.LABEL >= I.top && y + PIN_BOX.DOT <= size.height - I.bottom ? [] : [`${p.title} la ${size.width}: ${Math.round(x)}, ${Math.round(y)}`]
    }) })
    expect(out).toEqual([])
  })
  it('unde punctele încap deja, imaginea nu se schimbă', () => {
    const s = each('pereti')[0]
    expect(frame({ ...s.seen, fit: s.fit })).toEqual(frame(s.seen))
  })
})
