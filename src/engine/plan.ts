import { glassGable, hasBalcony, type HouseParams } from './params.ts'

export type RoomKind = 'living' | 'bucatarie' | 'dormitor' | 'baie' | 'hol' | 'birou' | 'tehnic' | 'garaj'
/** x: vest→est, z: nord→sud, în metri, din colțul interior nord-vest. */
export interface Room { id: string; name: string; kind: RoomKind; level: number; x0: number; z0: number; x1: number; z1: number }
export interface Opening { 
  kind: 'window' | 'door' | 'slide' | 'gap' | 'gable'; at: number; width: number; sill: number; height: number; room: string
  /** la frontonul din sticlă, marginea de sus: puncte (de-a lungul peretelui, înălțime de la podea) */
  top?: [number, number][]
}
/** Perete interior: `axis` spune pe ce direcție merge. `pos` e coordonata fixă. */
export interface InnerWall { level: number; axis: 'x' | 'z'; pos: number; from: number; to: number; rooms: [string, string]; opening?: Opening }
export type Side = 'nord' | 'sud' | 'est' | 'vest'
export interface OuterWall { level: number; side: Side; length: number; openings: Opening[] }
export interface Stair { x: number; z: number; width: number; depth: number; risers: number }
/** Balconul ține tot peretele de vest, la etaj. `door` e ușa lui, ca poziție pe perete, iar `room` e camera din care se iese. */
export interface Balcony { depth: number; room: string; door: { at: number; width: number } }
export interface Plan { width: number; depth: number; levels: number; rooms: Room[]; inner: InnerWall[]; outer: OuterWall[]; stair?: Stair; /** adâncimea terasei; lungimea ei e cea a casei, la exterior */ terrace?: number; balcony?: Balcony }

export const STOREY = 2.95
export const CLEAR = 2.7
/** Cât ies din casă terasa și balconul. */
export const TERRACE = 3.3, BALCONY = 1.5
/** Lungimea pergolei, între stâlpi. Podeaua ei trece cu 10 cm la fiecare capăt. */
export const pergolaLength = (p: HouseParams) => Math.min(p.width * 0.625, 7.6)
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v))
export const area = (r: Room) => (r.x1 - r.x0) * (r.z1 - r.z0)
/** Aria unui gol, în mp. Cu `cap` numără doar ce e sub înălțimea aceea. */
export const openingArea = (o: Opening, cap = Infinity) => !o.top ? o.width * o.height : o.top.slice(1).reduce((s, [b, h2], i) => {
  const [a, h1] = o.top![i], lo = Math.min(h1, h2), hi = Math.max(h1, h2), w = b - a
  if (hi <= cap) return s + (w * (lo + hi)) / 2
  if (lo >= cap) return s + w * cap
  const under = (w * (cap - lo)) / (hi - lo)
  return s + (under * (lo + cap)) / 2 + (w - under) * cap
}, 0)

/** Lemnul și vata de sub căpriori, măsurate perpendicular pe pantă. */
export const LINED = 0.12
/** Frontonul din sticlă: cât zid rămâne la colțuri și jumătate din montantul care primește peretele despărțitor. */
export const GABLE = { corner: 0.4, post: 0.08 }
/** Cum se împarte frontonul din sticlă între `a` și `b`, măsurate de la mijlocul peretelui: barele groase și ochiurile dintre ele. */
export function gableGrid(a: number, b: number, posts: number[], frame = 0.07, half = 0.035) {
  // barele groase: marginile, coama și montanții pereților; cele care aproape se ating devin una
  const bars = [[a, a + frame], [b - frame, b], [-half, half], ...posts.map(u => [u - GABLE.post, u + GABLE.post])].sort((m, n) => m[0] - n[0])
    .reduce<number[][]>((o, [m, n]) => { const p = o.at(-1); if (p && m - p[1] < 0.3) p[1] = Math.max(p[1], n); else o.push([m, n]); return o }, [])
  return bars.slice(1).flatMap(([end], i) => {
    const start = bars[i][1], n = Math.ceil((end - start) / 1.2), w = (end - start - (n - 1) * 2 * half) / n
    return Array.from({ length: n }, (_, j): [number, number] => { const l = start + j * (w + 2 * half); return [l, l + w] })
  })
}
/** Montanții din dreptul pereților despărțitori, măsurați de la mijlocul frontonului. */
export const gablePosts = (wall: OuterWall) => wall.openings.slice(1).map(o => o.at - GABLE.post - wall.length / 2)
/** Fața de jos a tavanului înclinat la două ape, de la podeaua ultimului nivel; `z` pornește din colțul interior de nord. */
export function gableTop(p: HouseParams, z: number) {
  const slope = (p.pitch * Math.PI) / 180, wall = (p.wall === 'lemn' ? 0.16 : 0.25) + p.insulationCm / 100 + 0.02
  return CLEAR + 0.02 + (p.depth / 2 + wall - Math.abs(z - p.depth / 2)) * Math.tan(slope) - LINED / Math.cos(slope)
}

function rooms(p: HouseParams): { rooms: Room[]; stair?: Stair } {
  const W = p.width, D = p.depth, out: Room[] = []
  const add = (name: string, kind: RoomKind, level: number, x0: number, z0: number, x1: number, z1: number) =>
    out.push({ id: `${level}-${out.length}`, name, kind, level, x0, z0, x1, z1 })

  if (p.floors === 2) {
    const s = clamp(D * 0.44, 3.9, 4.6), wide = W >= 11.2
    const h0 = wide ? 4.7 : 1.8, h1 = W - (wide ? 2.1 : 1.8), k = clamp(W * 0.6, h0 + 1.6, W - 3)
    if (wide) { add('Birou', 'birou', 0, 0, 0, 3, s); add('Baie', 'baie', 0, 3, 0, h0, s) } else add('Baie', 'baie', 0, 0, 0, h0, s)
    add('Hol', 'hol', 0, h0, 0, h1, s)
    add('Tehnic', 'tehnic', 0, h1, 0, W, s)
    add('Living', 'living', 0, 0, s, k, D)
    add('Bucătărie', 'bucatarie', 0, k, s, W, D)
    if (wide) add('Dormitor 3', 'dormitor', 1, 0, 0, h0, s); else add('Dressing', 'tehnic', 1, 0, 0, h0, s)
    add('Hol etaj', 'hol', 1, h0, 0, h1, s)
    add('Baie etaj', 'baie', 1, h1, 0, W, s)
    if (W >= 13.6) {
      const a = Math.max(W / 3, h0 + 1.2), b = Math.min((2 * W) / 3 + 0.4, h1 - 1.2)
      add('Dormitor principal', 'dormitor', 1, 0, s, a, D); add('Camera copilului', 'dormitor', 1, a, s, b, D); add('Dormitor 2', 'dormitor', 1, b, s, W, D)
    } else {
      const m = clamp(W * 0.52, h0 + 1.2, h1 - 1.2)
      add('Dormitor principal', 'dormitor', 1, 0, s, m, D); add('Dormitor 2', 'dormitor', 1, m, s, W, D)
    }
    return { rooms: out, stair: { x: h0, z: 0, width: 2, depth: 2.84, risers: 16 } }
  }
  const d = clamp(W * 0.44, 4.8, 7.4), c = clamp(D * 0.36, 2.9, 3.8), k = c, c1 = c + 1.3, N = W - d
  add('Bucătărie', 'bucatarie', 0, 0, 0, d, k)
  add('Living', 'living', 0, 0, k, d, D)
  add('Intrare', 'hol', 0, d, 0, d + 1.9, c)
  add('Tehnic', 'tehnic', 0, d + 1.9, 0, d + 3.6, c)
  if (N >= 8.6) { add('Baie', 'baie', 0, d + 3.6, 0, d + 5.8, c); add('Dormitor 3', 'dormitor', 0, d + 5.8, 0, W, c) } else add('Baie', 'baie', 0, d + 3.6, 0, W, c)
  add('Hol', 'hol', 0, d, c, W, c1)
  add('Dormitor principal', 'dormitor', 0, d, c1, d + N * 0.53, D)
  add('Dormitor 2', 'dormitor', 0, d + N * 0.53, c1, W, D)
  return { rooms: out }
}

const OPEN: [RoomKind, RoomKind][] = [['living', 'bucatarie'], ['hol', 'hol']]

function innerWalls(rs: Room[], stair?: Stair): InnerWall[] {
  const walls: InnerWall[] = []
  const eq = (a: number, b: number) => Math.abs(a - b) < 1e-6
  for (let i = 0; i < rs.length; i++) for (let j = i + 1; j < rs.length; j++) {
    const a = rs[i], b = rs[j]
    if (a.level !== b.level) continue
    for (const [axis, pos, f, t] of [
      ['z', eq(a.x1, b.x0) ? a.x1 : eq(b.x1, a.x0) ? a.x0 : NaN, Math.max(a.z0, b.z0), Math.min(a.z1, b.z1)],
      ['x', eq(a.z1, b.z0) ? a.z1 : eq(b.z1, a.z0) ? a.z0 : NaN, Math.max(a.x0, b.x0), Math.min(a.x1, b.x1)],
    ] as ['x' | 'z', number, number, number][])
      if (!Number.isNaN(pos) && t - f > 0.05) walls.push({ level: a.level, axis, pos, from: f, to: t, rooms: [a.id, b.id] })
  }
  const byId = new Map(rs.map(r => [r.id, r]))
  const open = (w: InnerWall) => OPEN.some(([x, y]) => { const [a, b] = w.rooms.map(id => byId.get(id)!.kind); return (a === x && b === y) || (a === y && b === x) })
  for (const w of walls) if (open(w)) {
    const len = w.to - w.from, width = len < 2.6 ? len - 0.3 : Math.min(len - 0.6, len * 0.72)
    w.opening = { kind: 'gap', at: w.from + (len - width) / 2, width, sill: 0, height: 2.45, room: w.rooms[0] }
  }
  // fiecare cameră primește o ușă spre hol; bucătăria intră prin living
  for (const r of rs) {
    if (r.kind === 'hol' || r.kind === 'bucatarie') continue
    const toward = (kind: RoomKind) => walls.filter(w => !w.opening && w.rooms.includes(r.id) && byId.get(w.rooms.find(x => x !== r.id)!)!.kind === kind)
    // biroul nu atinge mereu holul; atunci se intră din living
    const c = [toward('hol'), toward('living')].find(l => l.length)?.map(w => {
        let from = w.from
        // nu pune ușa în dreptul scării
        if (stair && w.axis === 'z' && Math.abs(w.pos - stair.x) < 1e-6) from = Math.max(from, stair.z + stair.depth)
        return { w, from, len: w.to - from }
      }).sort((a, b) => b.len - a.len)[0]
    if (!c || c.len < 0.9) continue
    const width = r.kind === 'living' ? Math.min(1.6, c.len - 0.2) : Math.min(r.kind === 'tehnic' ? 0.8 : 0.9, c.len - 0.1)
    const at = r.kind === 'living' ? c.from + (c.len - width) / 2 : c.from + Math.min(0.15, (c.len - width) / 2)
    c.w.opening = { kind: r.kind === 'living' ? 'gap' : 'door', at, width, sill: 0, height: 2.1, room: r.id }
  }
  return walls
}

function outerWalls(p: HouseParams, rs: Room[], stair?: Stair): OuterWall[] {
  const W = p.width, D = p.depth, g = p.glazing, out: OuterWall[] = []
  for (let level = 0; level < p.floors; level++) for (const side of ['sud', 'nord', 'est', 'vest'] as Side[]) {
    const along = side === 'sud' || side === 'nord', openings: Opening[] = []
    for (const r of rs.filter(r => r.level === level)) {
      const on = side === 'sud' ? r.z1 >= D - 1e-6 : side === 'nord' ? r.z0 <= 1e-6 : side === 'est' ? r.x1 >= W - 1e-6 : r.x0 <= 1e-6
      if (!on) continue
      const a = along ? r.x0 : r.z0, b = along ? r.x1 : r.z1, len = b - a, mid = (a + b) / 2
      const put = (kind: Opening['kind'], width: number, sill: number, height: number, c = mid) => {
        const w = Math.min(width, len - 0.5)
        if (w >= 0.45) openings.push({ kind, at: clamp(c - w / 2, a + 0.25, b - 0.25 - w), width: w, sill, height, room: r.id })
      }
      const facesSouth = r.z1 >= D - 1e-6
      switch (r.kind) {
        case 'living': side === 'sud' ? put('slide', len * (0.4 + g * 0.45), 0, 2.35) : put('window', 0.8 + g, 0.4, 1.95); break
        case 'bucatarie': side === 'sud' ? put('slide', len * (0.35 + g * 0.35), 0, 2.35) : put('window', 1.2 + g * 0.8, 1.05, 1.15); break
        case 'dormitor': if (hasBalcony(p) && level === 1 && side === 'vest' && facesSouth) put('slide', 1.8, 0, 2.15); else side === 'sud' || !facesSouth ? put('window', 1.1 + g * 1.5, g > 0.6 ? 0.15 : 0.8, g > 0.6 ? 2.15 : 1.5) : level === 1 && len > 3.6 && put('window', 0.7, 0.8, 1.5); break
        case 'birou': put('window', 1.1 + g * 0.6, 0.85, 1.45); break
        case 'baie': side === 'nord' && put('window', 0.7, 1.35, 0.85); break
        case 'tehnic': side === 'nord' && put('window', 0.6, 1.5, 0.6); break
        case 'hol':
          if (side !== 'nord') break
          if (level === 0) { const c = stair ? (stair.x + stair.width + r.x1) / 2 : mid; put('door', 1.05, 0, 2.15, c) } else put('window', 0.9, 0.6, 1.7, stair ? stair.x + 1 : mid)
      }
    }
    if (p.annex === 'garaj' && level === 0 && side === 'est') openings.length = 0
    // sticla ține tot frontonul de vest: câte un gol pentru fiecare cameră, cu un montant în dreptul peretelui dintre ele
    if (glassGable(p) && level === p.floors - 1 && side === 'vest') openings.splice(0, Infinity, ...rs.filter(r => r.level === level && r.x0 <= 1e-6).map((r): Opening => {
      const a = r.z0 <= 1e-6 ? GABLE.corner : r.z0 + GABLE.post, b = r.z1 >= D - 1e-6 ? D - GABLE.corner : r.z1 - GABLE.post
      const top = [a, ...(a < D / 2 && b > D / 2 ? [D / 2] : []), b].map((z): [number, number] => [z, gableTop(p, z)])
      return { kind: 'gable', at: a, width: b - a, sill: 0, height: Math.max(...top.map(t => t[1])), room: r.id, top }
    }))
    out.push({ level, side, length: along ? W : D, openings: openings.sort((a, b) => a.at - b.at) })
  }
  return out
}

function balconyOf(p: HouseParams, rs: Room[], outer: OuterWall[]): Balcony {
  const room = rs.find(r => r.level === 1 && r.x0 <= 1e-6 && r.z1 >= p.depth - 1e-6)!, wall = outer.find(o => o.level === 1 && o.side === 'vest')!, o = wall.openings.find(o => o.room === room.id)!
  if (o.kind !== 'gable') return { depth: BALCONY, room: room.id, door: { at: o.at, width: o.width } }
  // în frontonul din sticlă, ușa e cel mai lat ochi din dreptul dormitorului
  const half = p.depth / 2, [l, r] = gableGrid(GABLE.corner - half, half - GABLE.corner, gablePosts(wall)).filter(([l]) => l + half >= o.at - 1e-6).reduce((a, b) => (b[1] - b[0] > a[1] - a[0] + 1e-6 ? b : a))
  return { depth: BALCONY, room: room.id, door: { at: l + half, width: r - l } }
}

export function makePlan(p: HouseParams): Plan {
  const { rooms: rs, stair } = rooms(p)
  const outer = outerWalls(p, rs, stair)
  return { width: p.width, depth: p.depth, levels: p.floors, rooms: rs, inner: innerWalls(rs, stair), outer, stair, terrace: p.terrace ? TERRACE : undefined, balcony: hasBalcony(p) ? balconyOf(p, rs, outer) : undefined }
}
