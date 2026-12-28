import { metalRoof, metalWalls, type HouseParams } from './params.ts'
import { area, makePlan, openingArea, pergolaLength, STOREY, type Plan } from './plan.ts'
import { stoneOf } from './stone.ts'

export const LAMBDA = { caramida: 0.2, bca: 0.105, lemn: 0.05, eps: 0.038, vata: 0.036, fibra: 0.038 }
export const WALL_T = { caramida: 0.25, bca: 0.25, lemn: 0.16 }

export interface Loss { id: 'pereti' | 'acoperis' | 'pardoseala' | 'ferestre' | 'aer'; label: string; wPerK: number }
export interface CostRow { layer: string; label: string; lei: number }
export interface Estimate {
  usable: number; built: number; footprint: number; volume: number; wallArea: number; windowArea: number; roofArea: number
  uWall: number; losses: Loss[]; peakKw: number; kwhPerM2: number; kwhYear: number
  costs: CostRow[]; total: number
  /** cât din total e terasa și cât balconul, dacă le are */
  outdoor: { id: 'terasa' | 'balcon'; label: string; area: number; lei: number }[]
  /** la cheie, fără mobilier, pe metru pătrat construit */
  perM2: number
}

/** U = 1 / (Rsi + suma d/lambda + Rse) */
export const uValue = (layers: { m: number; lambda: number }[]) => 1 / (0.13 + 0.04 + layers.reduce((s, l) => s + l.m / l.lambda, 0))

/** Grade-zile pentru București (C107), în K·zi/an. */
export const DEGREE_DAYS = 3170
const T_OUT = -15, T_IN = 20

export function estimate(p: HouseParams, plan: Plan = makePlan(p)): Estimate {
  const t = WALL_T[p.wall] + p.insulationCm / 100, W = p.width + 2 * t, D = p.depth + 2 * t
  const footprint = W * D, built = footprint * p.floors + (p.annex === 'garaj' ? 24 : 0), usable = plan.rooms.reduce((s, r) => s + area(r), 0) * 0.95
  const slope = p.roof === 'terasa' ? 1 : 1 / Math.cos((p.pitch * Math.PI) / 180), eaves = metalWalls(p) ? 0.1 : 0.8, roofArea = (W + eaves) * (D + eaves) * slope
  const gross = 2 * (W + D) * STOREY * p.floors, windowArea = plan.outer.flatMap(o => o.openings).reduce((s, o) => s + openingArea(o), 0)
  // `gross` se oprește la înălțimea nivelului, deci din perete se scade doar sticla de sub ea
  const wallArea = gross - plan.outer.flatMap(o => o.openings).reduce((s, o) => s + openingArea(o, STOREY), 0), volume = usable * 2.7
  const uWall = uValue([{ m: WALL_T[p.wall], lambda: LAMBDA[p.wall] }, { m: p.insulationCm / 100, lambda: LAMBDA[p.insulation] }, { m: 0.02, lambda: 0.7 }])
  const uRoof = 0.14, uFloor = 0.25, uWin = 0.95, air = p.ventilation ? 0.17 : 0.6
  const losses: Loss[] = [
    { id: 'pereti', label: 'Pereți', wPerK: wallArea * uWall * 1.1 },
    { id: 'ferestre', label: 'Ferestre', wPerK: windowArea * uWin },
    { id: 'acoperis', label: 'Acoperiș', wPerK: footprint * uRoof },
    { id: 'pardoseala', label: 'Pardoseală', wPerK: footprint * uFloor * 0.6 },
    { id: 'aer', label: 'Aer schimbat', wPerK: 0.34 * air * volume },
  ]
  const H = losses.reduce((s, l) => s + l.wPerK, 0)
  const south = plan.outer.filter(o => o.side === 'sud').flatMap(o => o.openings).reduce((s, o) => s + o.width * o.height, 0)
  // aporturi: soare prin ferestre și căldura din casă, folosite parțial
  const gains = (south * 260 + (windowArea - south) * 110) * 0.5 * 0.7 * 0.75 + usable * 15
  const loss = 0.024 * DEGREE_DAYS * H, kwhYear = Math.max(loss * 0.2, loss - gains * 0.8)

  // prețuri orientative, lei: cost direct cu manoperă, apoi regia și profitul constructorului (25%) și TVA (21%)
  // Tabla fălțuită montată e o estimare din cifrele lecțiilor: montajul și accesoriile țiglei metalice (circa 150 lei/mp) plus foile (85-120).
  // Ies circa 250 lei/mp, față de 225 la țigla ceramică. Fără regie și TVA: 165 lei pe perete, cu 20 mai mult pe acoperiș.
  const sheet = metalWalls(p) ? 2 * W * STOREY * p.floors - plan.outer.filter(o => o.side === 'sud' || o.side === 'nord').flatMap(o => o.openings).reduce((s, o) => s + o.width * o.height, 0) : 0
  // Piatra montată e o estimare: mijlocul plajei din fișa „Piatră naturală” (190-410 lei/mp, circa 250 fără TVA),
  // manopera 160 (120-200 lei/mp la lucrări cu colțuri) și adezivul 30 (10-50 lei/mp), după prolist.ro/care-este-pretul-placarii-cu-piatra-decorativa.
  // Coșul, tot estimare: circa 840 lei/m canalul ceramic montat, 750 lei fundația, iar în jurul lui zid și piatră.
  const stone = stoneOf(p, plan), cladding = 440, chimney = stone ? (stone.chimney.top + 0.35) * 840 + 750 + stone.mantle * (270 + cladding) : 0
  const facade = { alb: 0, grafit: 10, lemn: 260, caramida: 220 }[p.facade]
  const c: CostRow[] = [
    { layer: 'teren', label: 'Proiect, avize, organizare', lei: 45000 + usable * 90 },
    { layer: 'fundatie', label: 'Fundație și placă pe sol', lei: footprint * 760 },
    { layer: 'pereti', label: 'Pereți', lei: gross * { caramida: 270, bca: 235, lemn: 430 }[p.wall] + plan.inner.reduce((s, w) => s + (w.to - w.from), 0) * 2.7 * 150 + chimney },
    { layer: 'structura', label: 'Stâlpișori, centuri, scară', lei: footprint * p.floors * (p.wall === 'lemn' ? 190 : 270) },
    { layer: 'plansee', label: 'Planșee', lei: footprint * (p.floors === 2 ? 1 : 0.55) * 430 },
    { layer: 'acoperis', label: 'Acoperiș', lei: roofArea * { 'doua-ape': 480, 'patru-ape': 560, 'o-apa': 440, terasa: 620 }[p.roof] + (metalRoof(p) ? roofArea * 20 : 0) },
    { layer: 'ferestre', label: 'Ferestre și uși exterioare', lei: windowArea * 1100 + 5000 },
    { layer: 'izolatie', label: 'Termoizolație și fațadă', lei: wallArea * (170 + p.insulationCm * { eps: 5, vata: 8, fibra: 12 }[p.insulation] + facade) + sheet * (165 - facade) + (stone ? stone.wallArea * (cladding - facade) + stone.garageArea * cladding : 0) },
    { layer: 'electric', label: 'Instalație electrică', lei: usable * 290 },
    { layer: 'sanitare', label: 'Instalații sanitare', lei: 9000 + usable * 190 },
    { layer: 'incalzire', label: 'Încălzire', lei: { pompa: 26000, gaz: 11000, peleti: 16500, electric: 6000 }[p.heating] + usable * (p.floorHeating ? 170 : 120) },
    ...(p.ventilation ? [{ layer: 'ventilatie', label: 'Ventilație cu recuperare', lei: 5000 + usable * 60 }] : []),
    { layer: 'finisaje', label: 'Finisaje interioare', lei: usable * 1150 },
    { layer: 'mobilier', label: 'Mobilier și corpuri de iluminat', lei: usable * 750 },
  ]
  if (p.annex !== 'fara') c.find(x => x.layer === 'structura')!.lei += p.annex === 'garaj' ? 62000 : 21000
  // Terasa și balconul sunt estimări. Podeaua din deck, montată: mijlocul plajei 425-750 lei/mp, circa 485 fără TVA (brig.ro/cat-costa/montaj-deck).
  // Balustrada din sticlă: capătul de sus al plajei 350-550 lei/m, pentru sticlă de exterior, circa 450 fără TVA (brig.ro/cat-costa/balustrade).
  // Fără sursă: placa de sub terasă 200 lei/mp, un stâlp de balcon cu fundația lui 1500 lei. Placa balconului și acoperișul de peste el au prețurile casei.
  const roofLei = c.find(x => x.layer === 'acoperis')!.lei / roofArea, outdoor: Estimate['outdoor'] = []
  const extra = (id: 'terasa' | 'balcon', label: string, area: number, rows: Record<string, number>) => {
    for (const [layer, lei] of Object.entries(rows)) c.find(x => x.layer === layer)!.lei += lei
    outdoor.push({ id, label, area, lei: Object.values(rows).reduce((s, v) => s + v, 0) * 1.25 * 1.21 })
  }
  // pergola vine cu podeaua ei, deci sub ea terasa nu se plătește de două ori
  if (plan.terrace) extra('terasa', 'Terasa', W * plan.terrace, { finisaje: (W - (p.annex === 'pergola' ? pergolaLength(p) + 0.2 : 0)) * plan.terrace * (485 + 200) })
  if (plan.balcony) { const a = D * plan.balcony.depth; extra('balcon', 'Balconul', a, { plansee: a * 430, structura: 4 * 1500, acoperis: a * (p.roof === 'patru-ape' ? 1 : slope) * roofLei, finisaje: a * 485 + (D + 2 * plan.balcony.depth) * 450 }) }
  if (outdoor.length) c.find(x => x.layer === 'finisaje')!.label = 'Finisaje, cu cele de afară'
  for (const x of c) if (x.layer !== 'teren' && x.layer !== 'mobilier') x.lei *= 1.25 * 1.21
  const total = c.reduce((s, x) => s + x.lei, 0)
  return { usable, built, footprint, volume, wallArea, windowArea, roofArea, uWall, losses, peakKw: (H * (T_IN - T_OUT)) / 1000, kwhPerM2: kwhYear / usable, kwhYear, costs: c, total, outdoor, perM2: (total - c.at(-1)!.lei) / built }
}
