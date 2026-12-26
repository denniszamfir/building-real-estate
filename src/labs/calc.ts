import energie from '../content/energie.json'
import type { Texture } from '../content/types.ts'

/* Toată matematica laboratoarelor. Fără React, fără DOM. */

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v))

// ---------------------------------------------------------------- perete

export type MatKind = 'zid' | 'izolatie' | 'placa' | 'finisaj' | 'folie'
export interface WallMat {
  id: string; name: string; short: string; kind: MatKind; texture: Texture
  lambda: number        // W/mK
  mu: number            // rezistența la vapori față de aer
  sd?: number           // Sd fix, pentru folii (m)
  rho: number           // kg/m³
  lei: number           // lei/m³ de material
  leiFix?: number       // lei/m² indiferent de grosime
  mm: number; min: number; max: number; step: number
}
/** λ calibrat ca să dea exact U-urile din lecția „Peretele exterior, un sistem”. Prețuri: mijlocul intervalelor din biblioteca de materiale. */
export const WALL_MATS: WallMat[] = [
  { id: 'caramida', name: 'Cărămidă cu goluri', short: 'Cărămidă cu goluri', kind: 'zid', texture: 'hollowbrick', lambda: 0.208, mu: 10, rho: 850, lei: 600, mm: 250, min: 100, max: 380, step: 10 },
  { id: 'bca', name: 'BCA', short: 'BCA', kind: 'zid', texture: 'bca', lambda: 0.107, mu: 7, rho: 500, lei: 585, mm: 250, min: 100, max: 450, step: 10 },
  { id: 'caramida-plina', name: 'Cărămidă plină, veche', short: 'Cărămidă plină', kind: 'zid', texture: 'brick', lambda: 0.8, mu: 10, rho: 1800, lei: 1600, mm: 250, min: 120, max: 510, step: 10 },
  { id: 'beton', name: 'Beton armat', short: 'Beton armat', kind: 'zid', texture: 'reinforced', lambda: 1.74, mu: 100, rho: 2500, lei: 950, mm: 200, min: 100, max: 300, step: 10 },
  { id: 'clt', name: 'Panou de lemn masiv', short: 'Lemn masiv', kind: 'zid', texture: 'clt', lambda: 0.13, mu: 50, rho: 480, lei: 4750, mm: 100, min: 60, max: 240, step: 10 },
  { id: 'montanti', name: 'Montanți de lemn cu vată', short: 'Montanți cu vată', kind: 'zid', texture: 'mineralwool', lambda: 0.045, mu: 2, rho: 90, lei: 450, mm: 160, min: 80, max: 300, step: 10 },
  { id: 'eps', name: 'Polistiren EPS', short: 'EPS', kind: 'izolatie', texture: 'eps', lambda: 0.038, mu: 30, rho: 16, lei: 340, mm: 100, min: 20, max: 300, step: 10 },
  { id: 'vata', name: 'Vată bazaltică', short: 'Vată bazaltică', kind: 'izolatie', texture: 'mineralwool', lambda: 0.036, mu: 1, rho: 110, lei: 730, mm: 100, min: 20, max: 300, step: 10 },
  { id: 'xps', name: 'Polistiren XPS', short: 'XPS', kind: 'izolatie', texture: 'xps', lambda: 0.035, mu: 100, rho: 33, lei: 670, mm: 100, min: 20, max: 200, step: 10 },
  { id: 'pir', name: 'Placă PIR', short: 'PIR', kind: 'izolatie', texture: 'pur', lambda: 0.023, mu: 60, rho: 32, lei: 1300, mm: 80, min: 20, max: 200, step: 10 },
  { id: 'fibra', name: 'Fibră de lemn', short: 'Fibră de lemn', kind: 'izolatie', texture: 'wood', lambda: 0.038, mu: 5, rho: 140, lei: 1300, mm: 100, min: 20, max: 240, step: 10 },
  { id: 'osb', name: 'Placă OSB', short: 'OSB', kind: 'placa', texture: 'osb', lambda: 0.13, mu: 150, rho: 620, lei: 2150, mm: 15, min: 9, max: 25, step: 1 },
  { id: 'gips', name: 'Gips-carton', short: 'Gips-carton', kind: 'placa', texture: 'gypsum', lambda: 0.25, mu: 10, rho: 720, lei: 1600, mm: 12.5, min: 9.5, max: 25, step: 0.5 },
  { id: 'deco', name: 'Tencuială decorativă cu plasă', short: 'Tencuială decorativă', kind: 'finisaj', texture: 'plaster', lambda: 0.8, mu: 18, rho: 1700, lei: 0, leiFix: 45, mm: 6, min: 3, max: 12, step: 1 },
  { id: 'ciment', name: 'Tencuială ciment-var', short: 'Tencuială ciment-var', kind: 'finisaj', texture: 'screed', lambda: 0.8, mu: 20, rho: 1800, lei: 1530, mm: 20, min: 5, max: 40, step: 1 },
  { id: 'interior', name: 'Tencuială interioară', short: 'Tencuială interioară', kind: 'finisaj', texture: 'plaster', lambda: 0.7, mu: 10, rho: 1400, lei: 1530, mm: 15, min: 5, max: 30, step: 1 },
  { id: 'bariera', name: 'Folie barieră de vapori', short: 'Barieră de vapori', kind: 'folie', texture: 'membrane', lambda: 0.4, mu: 0, sd: 100, rho: 950, lei: 0, leiFix: 8, mm: 0.2, min: 0.2, max: 0.2, step: 0.1 },
]
export const wallMat = (id: string) => WALL_MATS.find(m => m.id === id)!

export interface WallLayer { key: number; mat: string; mm: number }
/** Straturile merg mereu de la exterior spre interior. */
export const WALL_PRESETS: { id: string; name: string; layers: [string, number][] }[] = [
  { id: 'vechi', name: 'Zid vechi neizolat', layers: [['ciment', 20], ['caramida-plina', 250], ['interior', 15]] },
  { id: 'vata', name: 'Cărămidă și vată', layers: [['deco', 6], ['vata', 150], ['caramida', 250], ['interior', 15]] },
  { id: 'bca', name: 'BCA și polistiren', layers: [['deco', 6], ['eps', 100], ['bca', 250], ['interior', 15]] },
  { id: 'lemn', name: 'Casă pe lemn', layers: [['deco', 8], ['vata', 60], ['osb', 15], ['montanti', 160], ['bariera', 0.2], ['gips', 12.5]] },
  { id: 'gresit', name: 'Greșeala clasică', layers: [['ciment', 20], ['caramida', 250], ['vata', 100], ['gips', 12.5]] },
]
let k = 1
export const layer = (mat: string, mm = wallMat(mat).mm): WallLayer => ({ key: k++, mat, mm })
export const presetLayers = (id: string) => WALL_PRESETS.find(p => p.id === id)!.layers.map(([m, mm]) => layer(m, mm))

export const RSI = 0.13, RSE = 0.04, T_IN = 20, RH_IN = 0.5, RH_OUT = 0.8
/** Reperele din lecții: Mc 001-2022 recomandă cel mult 0,25; ținta uzuală pentru o casă nouă e 0,20. */
export const U_LIMIT = 0.25, U_TARGET = 0.2

export const pSat = (t: number) => 611 * Math.exp(t >= 0 ? (17.27 * t) / (237.7 + t) : (21.875 * t) / (265.5 + t))
/** Temperatura la care vaporii aflați la presiunea p încep să devină apă. */
export const dewPoint = (p: number) => { const l = Math.log(Math.max(p, 1) / 611); return l >= 0 ? (237.7 * l) / (17.27 - l) : (265.5 * l) / (21.875 - l) }
export const DEW_ROOM = dewPoint(pSat(T_IN) * RH_IN)          // 9,3 °C
export const MOULD_LIMIT = dewPoint((pSat(T_IN) * RH_IN) / 0.8) // 12,6 °C

export interface WallPoint { mm: number; layer: number; t: number; dew: number; sd: number; sat: number; p: number }
export interface WallResult {
  u: number; r: number; mm: number; kg: number; lei: number; tSurf: number
  points: WallPoint[]; bounds: number[]           // bounds: mm la fiecare graniță, inclusiv capetele
  spots: { layer: number; mm: number; g: number; iface: boolean }[]; gPerDay: number
  dewAt: { mm: number; layer: number } | null     // unde peretele ajunge la punctul de rouă al aerului din casă
  verdict: 'uscat' | 'putin' | 'mult'
}
const N = 16
export function wall(layers: Pick<WallLayer, 'mat' | 'mm'>[], tOut: number): WallResult {
  const L = layers.map(l => { const m = wallMat(l.mat), d = l.mm / 1000; return { m, d, mm: l.mm, r: d / m.lambda, sd: Math.max(m.sd ?? d * m.mu, 1e-4) } })
  const rSum = L.reduce((s, l) => s + l.r, 0), r = RSI + RSE + rSum, u = 1 / r, sdSum = L.reduce((s, l) => s + l.sd, 0) || 1
  const pi = pSat(T_IN) * RH_IN, pe = pSat(tOut) * RH_OUT, temp = (rr: number) => tOut + ((T_IN - tOut) * (RSE + rr)) / r
  const points: WallPoint[] = [], bounds = [0]
  let mm = 0, rr = 0, sd = 0
  L.forEach((l, i) => {
    for (let j = i && 1; j <= N; j++) {
      const f = j / N, t = temp(rr + l.r * f), s = sd + l.sd * f, pLin = pe + ((pi - pe) * s) / sdSum
      points.push({ mm: mm + l.mm * f, layer: i, t, sd: s, sat: pSat(t), dew: dewPoint(pLin), p: pLin })
    }
    mm += l.mm; rr += l.r; sd += l.sd; bounds.push(mm)
  })
  // Glaser: presiunea reală e „firul întins” sub curba de saturație; unde atinge curba, se face apă
  const hull: number[] = []
  const val = (i: number) => (i === 0 ? Math.min(pe, points[0].sat) : i === points.length - 1 ? Math.min(pi, points[i].sat) : points[i].sat)
  for (let i = 0; i < points.length; i++) {
    while (hull.length > 1) {
      const a = hull[hull.length - 2], b = hull[hull.length - 1]
      if ((val(b) - val(a)) * (points[i].sd - points[a].sd) >= (val(i) - val(a)) * (points[b].sd - points[a].sd)) hull.pop(); else break
    }
    hull.push(i)
  }
  const slope = (a: number, b: number) => (val(b) - val(a)) / Math.max(points[b].sd - points[a].sd, 1e-9)
  const spots: WallResult['spots'] = []
  for (let h = 1; h < hull.length - 1; h++) {
    const g = (0.016 * (slope(hull[h], hull[h + 1]) - slope(hull[h - 1], hull[h]))) // g/m² pe zi
    if (g < 0.05) continue
    const p = points[hull[h]], last = spots[spots.length - 1]
    const iface = bounds.some((b, i) => i > 0 && i < bounds.length - 1 && Math.abs(b - p.mm) < 1e-6)
    if (last && last.layer === p.layer && !iface && !last.iface) { last.mm = (last.mm * last.g + p.mm * g) / (last.g + g); last.g += g } else spots.push({ layer: p.layer, mm: p.mm, g, iface })
  }
  const gPerDay = spots.reduce((s, x) => s + x.g, 0)
  const top = Math.max(0, ...spots.map(x => x.g)), main = spots.filter(x => x.g >= top * 0.12)
  for (let h = 1; h < hull.length; h++) for (let i = hull[h - 1]; i <= hull[h]; i++) { const q = val(hull[h - 1]) + slope(hull[h - 1], hull[h]) * (points[i].sd - points[hull[h - 1]].sd); points[i].p = q; points[i].dew = Math.min(points[i].t, dewPoint(q)) }
  const di = points.findIndex(p => p.t >= DEW_ROOM)
  const dewAt = di > 0 ? (() => { const a = points[di - 1], b = points[di], f = (DEW_ROOM - a.t) / (b.t - a.t || 1); return { mm: a.mm + (b.mm - a.mm) * f, layer: b.layer } })() : null
  return {
    u, r, mm, kg: L.reduce((s, l) => s + l.d * l.m.rho, 0), lei: L.reduce((s, l) => s + l.d * l.m.lei + (l.m.leiFix ?? 0), 0),
    tSurf: temp(rSum), points, bounds, spots: main, gPerDay, dewAt, verdict: gPerDay < 0.2 ? 'uscat' : gPerDay * 60 <= 500 ? 'putin' : 'mult',
  }
}
/** Mută izolația de cealaltă parte a zidului. Întoarce null dacă nu are ce muta. */
export function flipInsulation(layers: WallLayer[]): WallLayer[] | null {
  const core = layers.findIndex(l => wallMat(l.mat).kind === 'zid'), ins = layers.findIndex(l => wallMat(l.mat).kind === 'izolatie')
  if (core < 0 || ins < 0) return null
  const x = layers[ins], rest = layers.filter(l => l !== x && !['deco', 'ciment', 'interior', 'gips', 'bariera'].includes(l.mat))
  const at = rest.findIndex(l => wallMat(l.mat).kind === 'zid')
  return ins < core
    ? [layer('ciment', 20), ...rest.slice(0, at + 1), x, ...rest.slice(at + 1), layer('gips')]
    : [layer('deco'), ...rest.slice(0, at), x, ...rest.slice(at), layer('interior')]
}

// ---------------------------------------------------------------- încălzire

export type Sistem = (typeof energie.sisteme)[number]
export const SISTEME = energie.sisteme
export type Fuel = 'curent' | 'gaz' | 'peleti' | 'lemn'
export const FUEL: Record<string, Fuel> = { 'centrala-gaz-condensatie': 'gaz', 'pompa-caldura-aer-apa': 'curent', 'pompa-caldura-sol-apa': 'curent', 'centrala-peleti': 'peleti', 'centrala-lemne': 'lemn', 'centrala-electrica': 'curent', 'aer-conditionat-inverter': 'curent' }
export const FUEL_PRICE: Record<Fuel, number> = { curent: 1.6, gaz: 0.36, peleti: 0.465, lemn: 0.21 }
export const SHORT: Record<string, string> = { 'centrala-gaz-condensatie': 'Gaz în condensație', 'pompa-caldura-aer-apa': 'Pompă aer-apă', 'pompa-caldura-sol-apa': 'Pompă sol-apă', 'centrala-peleti': 'Peleți', 'centrala-lemne': 'Lemne', 'centrala-electrica': 'Centrală electrică', 'aer-conditionat-inverter': 'Aer condiționat' }

export const ART: Record<string, string> = { 'centrala-gaz-condensatie': 'centrala pe gaz', 'pompa-caldura-aer-apa': 'pompa aer-apă', 'pompa-caldura-sol-apa': 'pompa sol-apă', 'centrala-peleti': 'centrala pe peleți', 'centrala-lemne': 'centrala pe lemne', 'centrala-electrica': 'centrala electrică', 'aer-conditionat-inverter': 'aerul condiționat' }

export interface HeatInput { m2: number; need: number; floor: boolean; prices: Record<Fuel, number>; distribution: boolean; replace: boolean }
/** W/m² la ger pentru un consum anual dat; repere din lecția despre necesar: 35 nZEB, 60 anii 2000, 120 neizolată. */
export const wattsPerM2 = (need: number) => {
  const p = [[15, 18], [50, 35], [100, 60], [250, 120]]
  for (let i = 1; i < p.length; i++) if (need <= p[i][0] || i === p.length - 1) { const [a, b] = [p[i - 1], p[i]]; return a[1] + ((need - a[0]) * (b[1] - a[1])) / (b[0] - a[0]) }
  return 0
}
/** energie.json dă randamentul cu apă la 35 °C; la radiatoare cu apă la 50 °C pompele pierd cam o cincime. */
export const efficiency = (s: Sistem, floor: boolean) => floor ? s.randament : s.id === 'pompa-caldura-aer-apa' ? 3.1 : s.id === 'pompa-caldura-sol-apa' ? 3.7 : s.randament
export const DISTRIB = { floor: 195, rad: 120 } // lei/m²: mijlocul intervalului din lecție; radiatoarele sunt estimare
export interface HeatRow { s: Sistem; id: string; eff: number; perKwh: number; fuelYear: number; year: number; device: number; invest: number; line: number[]; swaps: number[] }
export const YEARS = 20
export function heating(i: HeatInput): { kwh: number; kw: number; rows: HeatRow[] } {
  const kwh = i.m2 * i.need, kw = (i.m2 * wattsPerM2(i.need)) / 1000
  const rows = SISTEME.map(s => {
    const eff = efficiency(s, i.floor), perKwh = i.prices[FUEL[s.id]] / eff, fuelYear = kwh * perKwh, year = fuelYear + s.intretinereLeiAn
    // mijlocul intervalului până la 8 kW, apoi urcă spre maxim la 16 kW
    const device = Math.round((s.instalareMin + (s.instalareMax - s.instalareMin) * (0.5 + 0.5 * clamp((kw - 8) / 8, 0, 1))) / 100) * 100
    const invest = device + (i.distribution && s.id !== 'aer-conditionat-inverter' ? i.m2 * (i.floor ? DISTRIB.floor : DISTRIB.rad) : 0)
    const line = [invest], swaps: number[] = []
    for (let y = 1; y <= YEARS; y++) {
      const swap = i.replace && y > s.viataAni && (y - 1) % s.viataAni === 0
      if (swap) swaps.push(y - 1)
      line.push(line[y - 1] + year + (swap ? device : 0))
    }
    return { s, id: s.id, eff, perKwh, fuelYear, year, device, invest, line, swaps }
  })
  return { kwh, kw, rows }
}
/** Anii în care două linii cumulate își schimbă ordinea. */
export function crossings(a: number[], b: number[]): { year: number; lei: number; cheaper: 'a' | 'b' }[] {
  const out: { year: number; lei: number; cheaper: 'a' | 'b' }[] = []
  for (let y = 1; y < a.length; y++) {
    const d0 = a[y - 1] - b[y - 1], d1 = a[y] - b[y]
    if (d0 !== 0 && d1 !== 0 && d0 > 0 !== d1 > 0) { const f = d0 / (d0 - d1); out.push({ year: y - 1 + f, lei: a[y - 1] + (a[y] - a[y - 1]) * f, cheaper: d1 < 0 ? 'a' : 'b' }) }
  }
  return out
}

// ---------------------------------------------------------------- electric

export const VOLT = 230
export type Section = 1.5 | 2.5 | 4 | 6
export const SECTIONS: Section[] = [1.5, 2.5, 4, 6]
/** Siguranța cea mai mare pentru fiecare secțiune, ca în lecția despre protecții. */
export const CABLE_MAX: Record<Section, number> = { 1.5: 10, 2.5: 16, 4: 25, 6: 32 }
export const BREAKERS = [10, 16, 20, 25, 32] as const
export interface Consumer { id: string; name: string; w: number; solo?: boolean; zone?: 'baie' | 'exterior'; light?: boolean; hint: [Section, number] }
export const CONSUMERS: Consumer[] = [
  { id: 'iluminat', name: 'Iluminat LED', w: 200, light: true, hint: [1.5, 10] },
  { id: 'living', name: 'Prize living', w: 900, hint: [2.5, 16] },
  { id: 'fierbator', name: 'Fierbător', w: 2000, hint: [2.5, 16] },
  { id: 'microunde', name: 'Microunde', w: 1200, hint: [2.5, 16] },
  { id: 'cuptor', name: 'Cuptor', w: 3000, solo: true, hint: [2.5, 16] },
  { id: 'plita', name: 'Plită cu inducție', w: 7200, solo: true, hint: [6, 32] },
  { id: 'spalat', name: 'Mașină de spălat', w: 2200, solo: true, zone: 'baie', hint: [2.5, 16] },
  { id: 'boiler', name: 'Boiler', w: 2000, solo: true, zone: 'baie', hint: [2.5, 16] },
  { id: 'baie', name: 'Prize baie', w: 1800, zone: 'baie', hint: [2.5, 16] },
  { id: 'ac', name: 'Aer condiționat', w: 1200, solo: true, hint: [2.5, 16] },
  { id: 'curte', name: 'Prize curte', w: 1000, zone: 'exterior', hint: [2.5, 16] },
  { id: 'auto', name: 'Încărcare auto', w: 7360, solo: true, zone: 'exterior', hint: [6, 32] },
]
export const consumer = (id: string) => CONSUMERS.find(c => c.id === id)!
export const amps = (w: number) => w / VOLT
export interface Circuit { key: number; section: Section; breaker: number; rcd: boolean; items: string[]; tripped: boolean }
export type IssueKind = 'arde' | 'cablu' | 'cade' | 'diferential' | 'solo' | 'plin'
export interface CircuitState { on: number; all: number; max: number; issues: IssueKind[]; temp: number; level: 'liber' | 'bun' | 'atentie' | 'pericol' }
export function circuitState(c: Circuit, active: Set<string>): CircuitState {
  const cs = c.items.map(consumer), on = amps(cs.filter(x => active.has(x.id)).reduce((s, x) => s + x.w, 0)), all = amps(cs.reduce((s, x) => s + x.w, 0)), max = CABLE_MAX[c.section]
  const issues: IssueKind[] = []
  const eps = 0.05
  if (c.breaker > max) issues.push(on > max + eps && on <= c.breaker + eps && !c.tripped ? 'arde' : 'cablu')
  if (c.tripped || on > c.breaker + eps) issues.push('cade')
  if (!c.rcd && cs.length) issues.push('diferential')
  if (cs.length > 1 && cs.some(x => x.solo)) issues.push('solo')
  if (!issues.includes('cade') && all > Math.min(c.breaker, max) + eps) issues.push('plin')
  // estimare didactică: 30 °C în perete, 70 °C (limita izolației din PVC) puțin peste curentul uzual al cablului
  const temp = c.tripped ? 30 : 30 + 40 * (on / (max * 1.15)) ** 2
  const level = issues.includes('arde') || issues.includes('cablu') ? 'pericol' : issues.length ? 'atentie' : cs.length ? 'bun' : 'liber'
  return { on: c.tripped ? 0 : on, all, max, issues, temp, level }
}
/** Peste 11 kW, un branșament monofazat nu mai ajunge. */
export const MONO_KW = 11

// ---------------------------------------------------------------- scurgere

export type Pipe = 50 | 75 | 110
/** min = de unde începe zona bună din lecție (cm/m), peste minimul din I9; max = panta de la care pelicula de apă nu mai ridică solidele (regulă de meserie, 4-6 cm/m). */
export const PIPES: Record<Pipe, { inner: number; q: number; min: number; max: number; use: string }> = {
  50: { inner: 46, q: 0.58, min: 3, max: 6, use: 'lavoar, duș, mașină de spălat' },
  75: { inner: 71, q: 0.8, min: 2.5, max: 5, use: 'mai multe obiecte pe aceeași țeavă' },
  110: { inner: 104, q: 1.3, min: 2, max: 4, use: 'WC și coloana casei' },
}
/** Curgere cu nivel liber (Manning, PVC). q în l/s, panta în %. */
export function flow(d: Pipe, slope: number): { v: number; depth: number; fill: number } {
  const p = PIPES[d], D = p.inner / 1000, S = slope / 100
  if (S <= 0) return { v: 0, depth: p.inner * 0.5, fill: 0.5 }
  const at = (h: number) => { const th = 2 * Math.acos(1 - (2 * h) / D), A = (D * D * (th - Math.sin(th))) / 8, P = (D * th) / 2; return { A, v: ((A / P) ** (2 / 3) * Math.sqrt(S)) / 0.013 } }
  let lo = 1e-5, hi = D * 0.93
  for (let i = 0; i < 50; i++) { const m = (lo + hi) / 2, x = at(m); if (x.A * x.v * 1000 < p.q) lo = m; else hi = m }
  const x = at(lo)
  return { v: x.v, depth: lo * 1000, fill: lo / D }
}
export type DrainVerdict = 'zero' | 'mica' | 'buna' | 'mare'
export const drainVerdict = (d: Pipe, slope: number): DrainVerdict => slope < 0.25 ? 'zero' : slope < PIPES[d].min - 1e-6 ? 'mica' : slope > PIPES[d].max + 1e-6 ? 'mare' : 'buna'
/** Cât din țeavă parcurge un solid la o singură tragere de apă (1 = iese). */
export function reach(d: Pipe, slope: number): number {
  const { min, max } = PIPES[d]
  if (slope < min - 1e-6) return 0.04 + 0.82 * (Math.max(0, slope) / min) ** 1.3
  if (slope > max + 1e-6) return clamp(0.86 - (slope - max) * 0.085, 0.3, 0.86)
  return 1
}

// ---------------------------------------------------------------- beton

export type Shape = 'placa' | 'talpa' | 'stalp'
export interface Dims { l: number; w: number; h: number; n: number } // m; n = bucăți la stâlpi
export const BETON_DEFAULT: Record<Shape, Dims> = { placa: { l: 10, w: 8, h: 0.15, n: 1 }, talpa: { l: 44, w: 0.5, h: 0.4, n: 1 }, stalp: { l: 0.3, w: 0.3, h: 2.8, n: 6 } }
export const volume = (d: Dims) => d.l * d.w * d.h * d.n
export type Clasa = 'C12/15' | 'C16/20' | 'C20/25' | 'C25/30'
/** kg ciment și litri de apă pe m³. C20/25 e rețeta din lecție: 300 kg și 180 l. */
export const RETETE: Record<Clasa, { cub: number; ciment: number; apa: number; rol: string }> = {
  'C12/15': { cub: 15, ciment: 230, apa: 175, rol: 'egalizare și umpluturi, nu ține structura' },
  'C16/20': { cub: 20, ciment: 265, apa: 178, rol: 'fundații simple, dacă așa scrie în proiect' },
  'C20/25': { cub: 25, ciment: 300, apa: 180, rol: 'fundații, centuri, plăci' },
  'C25/30': { cub: 30, ciment: 330, apa: 180, rol: 'plăci și stâlpi, cum cere proiectul' },
}
/** Rezistența scade cu raportul apă/ciment; panta dă cam 2,7 N/mm² la 10 litri în plus, ca în lecție. */
export const strength = (c: Clasa, apa: number) => { const r = RETETE[c]; return r.cub * Math.exp(-3.3 * (apa / r.ciment - r.apa / r.ciment)) }
/** Tasarea conului, în mm: cam 25-30 mm la 10 litri de apă în plus. */
export const slump = (c: Clasa, apa: number) => clamp(110 + (apa - RETETE[c].apa) * 2.7, 0, 270)
export const consistenta = (mm: number) => mm < 10 ? 'S0' : mm < 50 ? 'S1' : mm < 100 ? 'S2' : mm < 160 ? 'S3' : mm < 220 ? 'S4' : 'S5'
export function mix(vol: number, clasa: Clasa, apa: number, lossPct: number, sac: 25 | 40) {
  const r = RETETE[clasa], total = vol * (1 + lossPct / 100)
  const agg = (1000 - r.ciment / 3.1 - r.apa - 15) * 2.65 // kg/m³, volume absolute, 1,5% aer
  const ciment = r.ciment * total
  return { total, ciment, saci: Math.ceil(ciment / sac - 1e-9), nisip: agg * 0.4 * total, pietris: agg * 0.6 * total, apa: apa * total, wc: apa / r.ciment, kg: (r.ciment + r.apa + agg) * total }
}
export type Order = 'galeata' | 'malaxor' | 'statie'
export const orderAdvice = (total: number): Order => total <= 0.3 ? 'galeata' : total <= 1 ? 'malaxor' : 'statie'
export const TRUCK = 7.5 // m³, mijlocul intervalului 6-9 din lecție

// ---------------------------------------------------------------- camera (cm)

export type FurnKind = 'canapea' | 'masuta' | 'tv' | 'pat' | 'noptiera' | 'dulap' | 'birou' | 'masa' | 'front' | 'frigider' | 'insula' | 'fotoliu'
export const FURN: Record<FurnKind, { name: string; sizes: [number, number][]; tall?: boolean }> = {
  canapea: { name: 'Canapea', sizes: [[240, 95], [210, 90], [160, 85]] },
  fotoliu: { name: 'Fotoliu', sizes: [[90, 85], [70, 75]] },
  masuta: { name: 'Măsuță de cafea', sizes: [[110, 60], [80, 50], [60, 60]] },
  tv: { name: 'Comodă TV', sizes: [[180, 40], [140, 35]] },
  masa: { name: 'Masă', sizes: [[180, 90], [140, 80], [120, 70], [80, 80]] },
  pat: { name: 'Pat', sizes: [[180, 200], [160, 200], [140, 200], [90, 200]] },
  noptiera: { name: 'Noptieră', sizes: [[45, 40], [35, 35]] },
  dulap: { name: 'Dulap', sizes: [[240, 60], [180, 60], [120, 60], [100, 45]], tall: true },
  birou: { name: 'Birou', sizes: [[140, 70], [120, 60], [100, 50]] },
  front: { name: 'Blat cu corpuri', sizes: [[260, 60], [200, 60], [120, 60]] },
  frigider: { name: 'Frigider', sizes: [[60, 65]], tall: true },
  insula: { name: 'Insulă', sizes: [[160, 90], [120, 60], [90, 60]] },
}
/** rot: 0 = fața în jos, 1 = stânga, 2 = sus, 3 = dreapta. x, y = colțul din stânga sus. */
export interface Furn { key: number; kind: FurnKind; w: number; d: number; rot: 0 | 1 | 2 | 3; x: number; y: number }
export type Side = 'S' | 'V' | 'N' | 'E'
export interface Room { name: string; w: number; h: number; door: { side: Side; pos: number; width: number }; win: { side: Side; pos: number; width: number }; items: Furn[] }
export interface Rect { x: number; y: number; w: number; h: number }
export const rect = (f: Pick<Furn, 'x' | 'y' | 'w' | 'd' | 'rot'>): Rect => f.rot % 2 ? { x: f.x, y: f.y, w: f.d, h: f.w } : { x: f.x, y: f.y, w: f.w, h: f.d }
const SIDES: Side[] = ['S', 'V', 'N', 'E']
/** Latura din cameră spre care privește o latură locală a piesei: 0 = față, 1, 2 = spate, 3. */
export const side = (f: Pick<Furn, 'rot'>, local: number): Side => SIDES[(local + f.rot) % 4]
export const overlap = (a: Rect, b: Rect) => a.x < b.x + b.w - 0.01 && b.x < a.x + a.w - 0.01 && a.y < b.y + b.h - 0.01 && b.y < a.y + a.h - 0.01

export interface Gap { cm: number; to: Furn | null; x1: number; y1: number; x2: number; y2: number }
/** Distanța liberă de la o latură până la primul obstacol sau perete, cu locul unde se măsoară. */
export function gap(room: Pick<Room, 'w' | 'h'>, items: Furn[], f: Furn, s: Side, ignore: FurnKind[] = []): Gap {
  const r = rect(f), vert = s === 'N' || s === 'S'
  let cm = s === 'N' ? r.y : s === 'S' ? room.h - r.y - r.h : s === 'V' ? r.x : room.w - r.x - r.w, to: Furn | null = null
  let lo = vert ? r.x : r.y, hi = vert ? r.x + r.w : r.y + r.h
  for (const o of items) {
    if (o.key === f.key || ignore.includes(o.kind)) continue
    const q = rect(o), a = Math.max(vert ? r.x : r.y, vert ? q.x : q.y), b = Math.min(vert ? r.x + r.w : r.y + r.h, vert ? q.x + q.w : q.y + q.h)
    if (b - a < 5) continue
    const dist = s === 'N' ? r.y - q.y - q.h : s === 'S' ? q.y - r.y - r.h : s === 'V' ? r.x - q.x - q.w : q.x - r.x - r.w
    if (dist > -5 && dist < cm) { cm = Math.max(0, dist); to = o; lo = a; hi = b }
  }
  const m = (lo + hi) / 2
  return s === 'N' ? { cm, to, x1: m, y1: r.y, x2: m, y2: r.y - cm } : s === 'S' ? { cm, to, x1: m, y1: r.y + r.h, x2: m, y2: r.y + r.h + cm } : s === 'V' ? { cm, to, x1: r.x, y1: m, x2: r.x - cm, y2: m } : { cm, to, x1: r.x + r.w, y1: m, x2: r.x + r.w + cm, y2: m }
}

export type Mark = 'bun' | 'merge' | 'gresit'
export interface Check { id: string; mark: Mark; label: string; why: string; gap?: Gap; key?: number }
const grade = (cm: number, good: number, ok: number): Mark => (cm >= good ? 'bun' : cm >= ok ? 'merge' : 'gresit')
const KITCHEN: FurnKind[] = ['front', 'frigider', 'insula']

export function doorRect(room: Room): Rect {
  const { side: s, pos, width: w } = room.door
  return s === 'S' ? { x: pos, y: room.h - w, w, h: w } : s === 'N' ? { x: pos, y: 0, w, h: w } : s === 'V' ? { x: 0, y: pos, w, h: w } : { x: room.w - w, y: pos, w, h: w }
}
const winRect = (room: Room, depth: number): Rect => {
  const { side: s, pos, width: w } = room.win
  return s === 'S' ? { x: pos, y: room.h - depth, w, h: depth } : s === 'N' ? { x: pos, y: 0, w, h: depth } : s === 'V' ? { x: 0, y: pos, w: depth, h: w } : { x: room.w - depth, y: pos, w: depth, h: w }
}

export function checks(room: Room): Check[] {
  const out: Check[] = [], it = room.items, add = (c: Check) => out.push(c)
  for (let i = 0; i < it.length; i++) for (let j = i + 1; j < it.length; j++) if (overlap(rect(it[i]), rect(it[j])))
    add({ id: `s${it[i].key}-${it[j].key}`, mark: 'gresit', label: `${FURN[it[i].kind].name} și ${FURN[it[j].kind].name.toLowerCase()} se suprapun`, why: 'Două piese nu pot sta în același loc.', key: it[i].key })
  const swing = doorRect(room)
  for (const f of it) if (overlap(rect(f), swing)) add({ id: `d${f.key}`, mark: 'gresit', label: `Ușa lovește: ${FURN[f.kind].name.toLowerCase()}`, why: 'Ușa trebuie să se deschidă până la perete, altfel intri mereu cu umărul.', key: f.key })
  for (const f of it) {
    const n = FURN[f.kind].name, g = (l: number, ig: FurnKind[] = []) => gap(room, it, f, side(f, l), ig)
    if (FURN[f.kind].tall && overlap(rect(f), winRect(room, 40))) add({ id: `w${f.key}`, mark: 'merge', label: `${n} în dreptul ferestrei`, why: 'O piesă înaltă îți ia lumina și lasă geamul rece, fără aer cald.', key: f.key })
    if (f.kind === 'pat') {
      const a = g(1, ['noptiera']), b = g(3, ['noptiera']), double = f.w >= 140
      const sides = [a, b].filter(x => x.cm > 10)
      if (!sides.length) add({ id: `p${f.key}`, mark: 'gresit', label: 'Pat fără acces lateral', why: 'Nu ai pe unde să te dai jos din pat, nici cum să schimbi cearșaful.', key: f.key, gap: a })
      sides.forEach((x, i) => add({ id: `p${f.key}-${i}`, mark: grade(x.cm, 60, 50), label: 'Lângă pat', why: x.cm >= 60 ? 'Te ridici și schimbi cearșaful fără să mergi pe o parte.' : 'Sub 60 cm mergi pe o parte, de fiecare dată, noaptea, pe întuneric.', gap: x, key: f.key }))
      if (double && sides.length === 1) add({ id: `pl${f.key}`, mark: 'merge', label: 'Pat dublu lipit de perete', why: 'Cine doarme la perete se urcă peste celălalt.', key: f.key })
      const foot = g(0); if (foot.cm > 10 && foot.cm < 90) add({ id: `pf${f.key}`, mark: grade(foot.cm, 60, 50), label: 'La capătul patului', why: 'Pe aici treci spre cealaltă parte. Sub 60 cm te agăți de colț.', gap: foot, key: f.key })
    }
    if (f.kind === 'dulap') { const x = g(0); add({ id: `f${f.key}`, mark: grade(x.cm, 90, 60), label: 'În fața dulapului', why: x.cm >= 90 ? 'Deschizi ușa și te poți apleca la sertar.' : x.cm >= 60 ? 'Ușa se deschide, dar nu te poți apleca. Ținta e 90 cm.' : 'Sub 60 cm ușa dulapului nu se deschide până la capăt.', gap: x, key: f.key }) }
    if (f.kind === 'frigider') { const x = g(0); add({ id: `f${f.key}`, mark: grade(x.cm, 90, 60), label: 'În fața frigiderului', why: 'Ușa frigiderului are 60 cm, iar tu stai în spatele ei.', gap: x, key: f.key }) }
    if (f.kind === 'canapea') {
      const x = g(0), m = x.to?.kind === 'masuta'
      add({ id: `c${f.key}`, mark: m ? (x.cm >= 35 && x.cm <= 45 ? 'bun' : x.cm >= 30 && x.cm <= 60 ? 'merge' : 'gresit') : grade(x.cm, 80, 60), label: m ? 'Canapea până la măsuță' : 'În fața canapelei', why: m ? (x.cm > 45 ? 'Prea departe: te ridici la fiecare înghițitură. Ținta e 35-45 cm.' : x.cm < 35 ? 'Prea aproape: nu îți încap picioarele. Ținta e 35-45 cm.' : 'Ajungi la cană fără să te ridici și încap și picioarele.') : 'Pe aici se trece mereu, deci vrei 80-90 cm.', gap: x, key: f.key })
    }
    if (f.kind === 'masa') [0, 2].forEach(l => { const x = g(l); if (x.cm > 5) add({ id: `m${f.key}-${l}`, mark: grade(x.cm, 90, 70), label: 'În spatele scaunului', why: x.cm >= 90 ? 'Tragi scaunul și se mai strecoară cineva.' : x.cm >= 70 ? 'Te ridici comod, dar nu mai trece nimeni prin spate. Ținta e 90 cm.' : 'Sub 70 cm tragi scaunul cu greu. Ținta e 90 cm, ca să se strecoare și cineva prin spate.', gap: x, key: f.key }) })
    if (f.kind === 'birou') { const x = g(0); add({ id: `b${f.key}`, mark: grade(x.cm, 75, 60), label: 'Scaunul de la birou', why: x.cm >= 75 ? 'Tragi scaunul comod.' : 'Scaunul are nevoie de 75 cm ca să îl tragi și să te ridici.', gap: x, key: f.key }) }
    if (f.kind === 'front') { const x = g(0), kk = x.to && KITCHEN.includes(x.to.kind); add({ id: `k${f.key}`, mark: kk ? grade(x.cm, 120, 105) : grade(x.cm, 90, 60), label: kk ? 'Între fronturi' : 'În fața blatului', why: kk && x.cm < 120 ? 'Sub 120 cm, doi oameni nu pot găti împreună, iar ușa cuptorului încurcă.' : x.cm >= 90 ? 'Deschizi cuptorul și mai poate trece cineva.' : 'Ușa cuptorului are nevoie de loc în față, minimum 90 cm.', gap: x, key: f.key }) }
    if (f.kind === 'insula') [0, 1, 2, 3].forEach(l => { const x = g(l); if (x.to?.kind === 'front' || x.cm <= 5) return; add({ id: `i${f.key}-${l}`, mark: grade(x.cm, 90, 60), label: 'Pe lângă insulă', why: x.cm >= 90 ? 'Se trece pe lângă cineva care gătește.' : 'Insula cere 90 cm liberi de jur împrejur.', gap: x, key: f.key }) })
  }
  return out
}

export interface PathResult { width: number; points: [number, number][]; pinch: { x1: number; y1: number; x2: number; y2: number } | null; reach: [number, number][] }
const G = 2.5
/** Cel mai larg drum de la ușă la fereastră: maximizează trecerea cea mai îngustă, apoi alege varianta scurtă. */
export function widestPath(room: Room): PathResult {
  const W = Math.round(room.w / G) + 1, H = Math.round(room.h / G) + 1, rs = room.items.map(rect)
  const zone = (o: Room['door'], x: number, y: number, s: Side) => o.side === s && (s === 'N' || s === 'S' ? Math.abs(x - o.pos - o.width / 2) <= o.width / 2 : Math.abs(y - o.pos - o.width / 2) <= o.width / 2)
  const near = (x: number, y: number): [number, number, number] => {
    let d = 999, px = x, py = y
    const t = (v: number, a: number, b: number) => { if (v < d) { d = v; px = a; py = b } }
    for (const [s, v, a, b] of [['N', y, x, 0], ['S', room.h - y, x, room.h], ['V', x, 0, y], ['E', room.w - x, room.w, y]] as [Side, number, number, number][]) if (!zone(room.door, x, y, s) && !zone(room.win, x, y, s)) t(v, a, b)
    for (const r of rs) { const cx = clamp(x, r.x, r.x + r.w), cy = clamp(y, r.y, r.y + r.h); t(Math.hypot(x - cx, y - cy), cx, cy) }
    return [d, px, py]
  }
  const clr = new Float32Array(W * H)
  for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) clr[j * W + i] = near(i * G, j * G)[0]
  const at = (x: number, y: number) => clamp(Math.round(y / G), 0, H - 1) * W + clamp(Math.round(x / G), 0, W - 1)
  const mid = (o: Room['door'], inset: number): [number, number] => { const c = o.pos + o.width / 2; return o.side === 'N' ? [c, inset] : o.side === 'S' ? [c, room.h - inset] : o.side === 'V' ? [inset, c] : [room.w - inset, c] }
  const start = at(...mid(room.door, 0)), goals = new Set<number>()
  for (let inset = 30; inset <= 50; inset += G) for (let o = 0; o <= room.win.width; o += G) { const [mx, my] = mid(room.win, inset), vert = room.win.side === 'N' || room.win.side === 'S', q = room.win.pos + o; goals.add(vert ? at(q, my) : at(mx, q)) }
  const CAP = 100, half = (i: number) => Math.min(CAP / 2, clr[i])
  // Dijkstra „maximin” cu găleți pe jumătăți de centimetru
  const B = CAP + 1, buckets: number[][] = Array.from({ length: B }, () => []), best = new Int16Array(W * H).fill(-1)
  const q0 = Math.floor(half(start) * 2 + 0.01); best[start] = q0; buckets[q0].push(start)
  let goal = -1
  outer: for (let b = B - 1; b >= 1; b--) while (buckets[b].length) {
    const c = buckets[b].pop()!; if (best[c] !== b) continue
    if (goals.has(c)) { goal = c; break outer }
    const i = c % W, j = (c / W) | 0
    for (const [di, dj] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const a = i + di, e = j + dj; if (a < 0 || e < 0 || a >= W || e >= H) continue; const n = e * W + a, v = Math.min(b, Math.floor(half(n) * 2 + 0.01)); if (v > best[n]) { best[n] = v; buckets[v].push(n) } }
  }
  if (goal < 0 || best[goal] < 15) return { width: 0, points: [], pinch: null, reach: [] }
  const width = best[goal], need = Math.min(width, 90)
  // drumul scurt care respectă lățimea găsită
  const dist = new Float32Array(W * H).fill(1e9), prev = new Int32Array(W * H).fill(-1), Q: number[][] = [[start]]
  dist[start] = 0; let end = -1
  for (let b = 0; b < Q.length && end < 0; b++) for (const c of Q[b] ?? []) {
    if (dist[c] < b - 0.5 - 1e-3 && Math.round(dist[c]) !== b) continue
    if (goals.has(c)) { end = c; break }
    const i = c % W, j = (c / W) | 0
    for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) { const a = i + di, e = j + dj; if ((!di && !dj) || a < 0 || e < 0 || a >= W || e >= H) continue; const n = e * W + a; if (Math.floor(half(n) * 2 + 0.01) < need) continue; const v = dist[c] + Math.hypot(di, dj); if (v < dist[n] - 1e-4) { dist[n] = v; prev[n] = c; (Q[Math.round(v)] ??= []).push(n) } }
  }
  const raw: number[] = []; for (let c = end; c >= 0; c = prev[c]) raw.push(c)
  raw.reverse()
  const xy = (c: number): [number, number] => [(c % W) * G, ((c / W) | 0) * G]
  const free = (a: number, b: number) => { const [x0, y0] = xy(a), [x1, y1] = xy(b), n = Math.ceil(Math.hypot(x1 - x0, y1 - y0) / G); for (let s = 0; s <= n; s++) if (clr[at(x0 + ((x1 - x0) * s) / n, y0 + ((y1 - y0) * s) / n)] * 2 < need - 0.6) return false; return true }
  const pts: number[] = [raw[0]]
  for (let i = 0; i < raw.length - 1;) { let j = raw.length - 1; while (j > i + 1 && !free(raw[i], raw[j])) j--; pts.push(raw[j]); i = j }
  let pinch: PathResult['pinch'] = null
  if (width < CAP) {
    const c = raw.reduce((m, x) => (clr[x] < clr[m] ? x : m), raw[0]), [x, y] = xy(c), [, px, py] = near(x, y)
    pinch = { x1: px, y1: py, x2: 2 * x - px, y2: 2 * y - py }
  }
  return { width, points: pts.map(xy), pinch, reach: [xy(end)] }
}

const f = (kind: FurnKind, size: number, x: number, y: number, rot: Furn['rot'] = 0): Furn => ({ key: k++, kind, w: FURN[kind].sizes[size][0], d: FURN[kind].sizes[size][1], rot, x, y })
/** Presetările pornesc cu varianta „comodă”: toată mobila lipită de pereți, cu greșelile ei cu tot. */
export const ROOMS: Record<'dormitor' | 'living' | 'bucatarie', () => Room> = {
  dormitor: () => ({ name: 'Dormitor', w: 380, h: 340, door: { side: 'S', pos: 20, width: 90 }, win: { side: 'N', pos: 190, width: 140 }, items: [f('pat', 0, 180, 0, 1), f('dulap', 1, 0, 0, 3), f('birou', 1, 200, 280, 2)] }),
  living: () => ({ name: 'Living', w: 480, h: 400, door: { side: 'V', pos: 290, width: 90 }, win: { side: 'E', pos: 110, width: 180 }, items: [f('canapea', 0, 90, 0, 0), f('masuta', 0, 160, 170, 0), f('tv', 0, 130, 360, 2), f('masa', 1, 400, 130, 1)] }),
  bucatarie: () => ({ name: 'Bucătărie', w: 260, h: 420, door: { side: 'S', pos: 10, width: 80 }, win: { side: 'N', pos: 70, width: 120 }, items: [f('front', 1, 0, 65, 3), f('frigider', 0, 0, 265, 3), f('insula', 0, 150, 120, 1)] }),
}
export const newFurn = (kind: FurnKind, room: Room): Furn => { const [w, d] = FURN[kind].sizes[0]; return { key: k++, kind, w, d, rot: 0, x: Math.round((room.w - w) / 10) * 5, y: Math.round((room.h - d) / 10) * 5 } }
/** Ține piesa în cameră și o lipește de grila de 5 cm. */
export const place = (room: Pick<Room, 'w' | 'h'>, x: Furn): Furn => { const r = rect(x), s = (v: number, m: number) => clamp(Math.round(v / 5) * 5, 0, Math.max(0, m)); return { ...x, x: s(x.x, room.w - r.w), y: s(x.y, room.h - r.h) } }
