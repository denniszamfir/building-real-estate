import { glassGable, hasBalcony, metalWalls, type HouseParams } from './params.ts'
import { CLEAR, openingArea, STOREY, type Plan, type Side } from './plan.ts'

/** Coșul stă pe afară, lipit de perete. `at` e mijlocul lui, din colțul interior de nord-vest, iar `top` e vârful zidăriei, de la parter. */
export interface Chimney { side: 'vest' | 'nord'; at: number; width: number; depth: number; top: number }
/** O latură îmbrăcată în piatră la parter, între două poziții de pe perete. */
export interface StoneWall { side: Side; from: number; to: number }
export interface Stone { chimney: Chimney; walls: StoneWall[]; /** mp de placare pe casă, fără goluri */ wallArea: number; /** mp de placare pe garaj */ garageArea: number; /** mp de zid și placare la coș */ mantle: number }

/** Grosimea placării, cu tot cu adeziv. */
export const STONE = 0.05

/** Unde se vede piatra. Fără opțiune, nimic. */
export function stoneOf(p: HouseParams, plan: Plan): Stone | null {
  if (!p.stone) return null
  const W = p.width, D = p.depth, T = (p.wall === 'lemn' ? 0.16 : 0.25) + p.insulationCm / 100 + 0.02, ox = W / 2 + T, oz = D / 2 + T
  const slope = (p.pitch * Math.PI) / 180, tan = Math.tan(slope), base = (p.floors - 1) * STOREY + CLEAR + 0.02
  const openings = (side: Side, level?: number) => plan.outer.filter(o => o.side === side && (level === undefined || o.level === level)).flatMap(o => o.openings)

  // ---------- coșul: pe peretele de vest, la living; dacă acolo e sticlă sau balcon, pe cel de nord ----------
  const side = glassGable(p) || hasBalcony(p) ? 'nord' : 'vest', L = side === 'vest' ? D : W, want = side === 'vest' ? D / 2 : 0, depth = 0.5
  let at = want, width = 0
  for (const w of [1.1, 0.9, 0.7, 0.55]) {
    const free: number[] = []
    for (let c = w / 2 + 0.4; c <= L - w / 2 - 0.4; c += 0.05) if (openings(side).every(o => o.at > c + w / 2 + 0.1 || o.at + o.width < c - w / 2 - 0.1)) free.push(c)
    if (free.length) { at = free.reduce((a, b) => (Math.abs(b - want) < Math.abs(a - want) ? b : a)); width = w; break }
  }
  const z = side === 'vest' ? at - D / 2 : -oz, x = side === 'vest' ? -ox : at - W / 2
  const under = p.roof === 'doua-ape' ? (oz - Math.abs(z)) * tan : p.roof === 'o-apa' ? (z + oz) * tan : 0
  const ridge = p.roof === 'terasa' ? 0.8 : p.roof === 'o-apa' ? 2 * oz * tan : (p.roof === 'patru-ape' ? Math.min(ox, oz) : oz) * tan
  // regula obișnuită: 50 cm peste coamă dacă e la mai puțin de 1,5 m de ea, la nivelul ei până la 3 m, apoi sub o linie de 10°
  const away = p.roof === 'terasa' ? 0 : p.roof === 'o-apa' ? oz - z : p.roof === 'patru-ape' ? Math.hypot(Math.min(0, x + Math.max(0, ox - oz)), Math.max(0, Math.abs(z) - Math.max(0, oz - ox))) : Math.abs(z)
  const cover = p.roof === 'terasa' ? 0 : 0.3 / Math.cos(slope), rule = away < 1.5 ? ridge + 0.5 : away <= 3 ? ridge : ridge - away * Math.tan(Math.PI / 18)
  const top = base + cover + Math.max(rule, under + 1)
  const chimney: Chimney = { side, at, width, depth, top }

  // ---------- volumul: garajul sau, fără el, capătul de est al parterului ----------
  const garage = p.annex === 'garaj', walls: StoneWall[] = []
  if (!garage) {
    walls.push({ side: 'est', from: 0, to: D })
    // unde tabla coboară până jos, pereții lungi rămân ai ei
    if (!metalWalls(p)) for (const s of ['sud', 'nord'] as const) { const r = plan.rooms.find(r => r.level === 0 && r.x1 >= W - 1e-6 && (s === 'sud' ? r.z1 >= D - 1e-6 : r.z0 <= 1e-6))!; walls.push({ side: s, from: r.x0, to: W }) }
  }
  const last = p.floors === 1, wallArea = walls.reduce((sum, w) => {
    const len = w.side === 'est' ? 2 * oz : w.to - w.from + T
    const h = !last ? STOREY : base + (w.side === 'est' ? (p.roof === 'doua-ape' ? oz * tan / 2 : p.roof === 'o-apa' ? oz * tan : 0) : w.side === 'sud' && p.roof === 'o-apa' ? 2 * oz * tan : 0)
    return sum + len * (h + 0.35) - openings(w.side, 0).filter(o => o.at >= w.from - 1e-6).reduce((s, o) => s + openingArea(o), 0)
  }, 0)
  const garageArea = garage ? (3.9 * 2 + 6.2) * 2.8 - 2.8 * 2.3 : 0
  const mantle = (width + 2 * depth) * (top + 0.35) + width * (top - base - under)
  return { chimney, walls, wallArea, garageArea, mantle }
}
