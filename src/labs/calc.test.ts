import { describe, expect, it } from 'vitest'
import { amps, checks, circuitState, consumer, crossings, DEW_ROOM, drainVerdict, flipInsulation, flow, FUEL_PRICE, gap, heating, layer, mix, MOULD_LIMIT, PIPES, place, presetLayers, reach, ROOMS, slump, strength, volume, wall, widestPath, type Circuit, type Furn, type Room } from './calc.ts'

const w = (l: [string, number][], t = -10) => wall(l.map(([mat, mm]) => ({ mat, mm })), t)
const r2 = (v: number) => Math.round(v * 100) / 100

describe('perete', () => {
  it('dă exact U-urile din lecții', () => {
    const cu = (mm: number) => r2(w([['deco', 6], ...(mm ? [['eps', mm] as [string, number]] : []), ['caramida', 250], ['interior', 15]]).u)
    expect([0, 50, 100, 150, 200].map(cu)).toEqual([0.71, 0.37, 0.25, 0.19, 0.15])
    expect(r2(w([['deco', 6], ['bca', 250], ['interior', 15]]).u)).toBe(0.39)
  })
  it('punctul de rouă și pragul de mucegai sunt cele din lecția despre condens', () => { expect(DEW_ROOM).toBeCloseTo(9.3, 1); expect(MOULD_LIMIT).toBeCloseTo(12.6, 1) })
  it('temperatura feței interioare la -15 °C', () => { expect(wall(presetLayers('vechi'), -15).tSurf).toBeCloseTo(11.4, 1); expect(w([['deco', 6], ['caramida', 250], ['interior', 15]], -15).tSurf).toBeCloseTo(16.7, 0) })
  it('izolația la exterior rămâne uscată, mutată la interior face apă în spatele ei', () => {
    for (const ins of ['eps', 'vata']) {
      const out = [layer('deco'), layer(ins, 150), layer('caramida'), layer('interior')]
      expect(wall(out, -10).verdict).toBe('uscat')
      const inn = flipInsulation(out)!, x = wall(inn, -10), main = x.spots.reduce((a, b) => (b.g > a.g ? b : a))
      expect(x.gPerDay).toBeGreaterThan(0.5); expect(main.iface).toBe(true); expect(main.mm).toBeCloseTo(270)
      expect(wall(flipInsulation(inn)!, -10).verdict).toBe('uscat')
    }
  })
  it('bariera de vapori repară greșeala clasică', () => {
    const l = presetLayers('gresit'); expect(wall(l, -10).verdict).toBe('mult')
    l.splice(3, 0, layer('bariera')); expect(wall(l, -10).verdict).toBe('uscat')
  })
  it('linia de rouă nu trece niciodată peste temperatură', () => { for (const p of wall(presetLayers('gresit'), -15).points) expect(p.dew).toBeLessThanOrEqual(p.t + 1e-9) })
})

describe('încălzire', () => {
  const base = { m2: 130, need: 50, floor: true, prices: FUEL_PRICE, distribution: false, replace: false }
  it('costul kWh util e cel din lecție', () => { const h = heating(base).rows; expect(r2(h[0].perKwh)).toBe(0.39); expect(r2(h[1].perKwh)).toBe(0.42) })
  it('puterea la ger pentru o casă nouă e între 4 și 7 kW', () => { const k = heating({ ...base, m2: 140 }).kw; expect(k).toBeGreaterThan(4); expect(k).toBeLessThan(7) })
  it('radiatoarele scad SCOP doar la pompele cu apă', () => { const h = heating({ ...base, floor: false }).rows; expect(h[1].eff).toBe(3.1); expect(h[0].eff).toBe(0.92); expect(h[6].eff).toBe(3.6) })
  it('înlocuirea apare după durata de viață', () => { const h = heating({ ...base, replace: true }).rows[0]; expect(h.swaps).toEqual([15]); expect(h.line[16] - h.line[15]).toBeCloseTo(h.year + h.device) })
  it('intersecția a două linii', () => expect(crossings([0, 10, 20], [5, 10.5, 16])[0]).toMatchObject({ cheaper: 'b' }))
})

describe('electric', () => {
  const c = (o: Partial<Circuit>): Circuit => ({ key: 1, section: 2.5, breaker: 16, rcd: true, items: [], tripped: false, ...o }), on = (...i: string[]) => new Set(i)
  it('amperii din lecție', () => { expect(amps(2000)).toBeCloseTo(8.7, 1); expect(amps(consumer('plita').w)).toBeCloseTo(31.3, 1); expect(amps(consumer('auto').w)).toBe(32) })
  it('25 A pe 2,5 mm² arde cablul înaintea siguranței', () => {
    const x = c({ breaker: 25, items: ['fierbator', 'cuptor'] })
    expect(circuitState(x, on()).issues).toContain('cablu'); expect(circuitState(x, on('fierbator', 'cuptor')).issues).toContain('arde'); expect(circuitState(x, on('fierbator', 'cuptor')).temp).toBeGreaterThan(70)
  })
  it('16 A pe 2,5 mm² cade în aceeași situație', () => expect(circuitState(c({ items: ['fierbator', 'cuptor'] }), on('fierbator', 'cuptor')).issues).toContain('cade'))
  it('plita pe 6 mm² și 32 A e curată', () => expect(circuitState(c({ section: 6, breaker: 32, items: ['plita'] }), on('plita'))).toMatchObject({ issues: [], level: 'bun' }))
  it('lipsa diferențialului și circuitele separate', () => expect(circuitState(c({ rcd: false, items: ['spalat', 'baie'] }), on()).issues).toEqual(expect.arrayContaining(['diferential', 'solo'])))
})

describe('scurgere', () => {
  it('pantele minime din lecție dau cam 0,7 m/s', () => { for (const d of [50, 75, 110] as const) { expect(flow(d, PIPES[d].min).v).toBeGreaterThan(0.66); expect(flow(d, PIPES[d].min).v).toBeLessThan(0.76); expect(drainVerdict(d, PIPES[d].min)).toBe('buna') } })
  it('zero, mică, bună, mare', () => expect([0, 1, 2, 9].map(s => drainVerdict(110, s))).toEqual(['zero', 'mica', 'buna', 'mare']))
  it('apa e mai subțire și mai rapidă pe pantă mare', () => { const a = flow(110, 2), b = flow(110, 8); expect(b.v).toBeGreaterThan(a.v); expect(b.depth).toBeLessThan(a.depth); expect(reach(110, 8)).toBeLessThan(1) })
})

describe('beton', () => {
  it('talpa din misiune are 8,8 m³', () => expect(volume({ l: 44, w: 0.5, h: 0.4, n: 1 })).toBeCloseTo(8.8))
  it('raportul din lecție: 180 l la 300 kg, apoi 210 l', () => { expect(mix(1, 'C20/25', 180, 0, 25).wc).toBeCloseTo(0.6); expect(mix(1, 'C20/25', 210, 0, 25).wc).toBeCloseTo(0.7) })
  it('20 de litri în plus iau cam o cincime din rezistență', () => { const x = strength('C20/25', 200) / 25; expect(x).toBeGreaterThan(0.78); expect(x).toBeLessThan(0.82) })
  it('mai multă apă înseamnă beton mai curgător', () => expect(slump('C20/25', 210)).toBeGreaterThan(slump('C20/25', 180)))
})

describe('camera', () => {
  const room = (items: Furn[]): Room => ({ name: '', w: 300, h: 300, door: { side: 'S', pos: 100, width: 90 }, win: { side: 'N', pos: 100, width: 100 }, items })
  const box = (key: number, x: number, y: number, w: number, d: number): Furn => ({ key, kind: 'dulap', w, d, rot: 0, x, y })
  it('drumul e exact cât trecerea dintre piese', () => { expect(widestPath(room([box(1, 0, 120, 110, 60), box(2, 175, 120, 125, 60)])).width).toBe(65); expect(widestPath(room([])).width).toBe(100) })
  it('mobila de la un perete la altul închide drumul', () => expect(widestPath(room([box(1, 0, 120, 300, 60)])).width).toBe(0))
  it('gap vede primul obstacol, apoi peretele', () => { const a = box(1, 0, 0, 100, 60), b = box(2, 0, 150, 100, 60); expect(gap(room([]), [a, b], a, 'S').cm).toBe(90); expect(gap(room([]), [a, b], b, 'S').cm).toBe(90); expect(gap(room([]), [a, b], a, 'E').cm).toBe(200) })
  it('varianta lipită de pereți din dormitor nu trece, dar are soluție cu piese mai mici', () => {
    const d = ROOMS.dormitor(); expect(widestPath(d).width).toBeLessThan(80)
    d.items[0] = { ...d.items[0], w: 140, d: 200, x: 180, y: 80 }; d.items[2] = { ...d.items[2], w: 100, d: 50, y: 290 }
    expect(widestPath(d).width).toBeGreaterThanOrEqual(80); expect(checks(d).filter(c => c.label === 'Lângă pat').every(c => c.mark === 'bun')).toBe(true)
  })
  it('piesele rămân în cameră și pe grila de 5 cm', () => expect(place(room([]), box(1, 287, -20, 100, 60))).toMatchObject({ x: 200, y: 0 }))
})
