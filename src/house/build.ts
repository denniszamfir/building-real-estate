import * as THREE from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import type { HouseLayer, Texture } from '../content/types.ts'
import { metalRoof, metalWalls, mulberry, type HouseParams } from '../engine/params.ts'
import { CLEAR, GABLE, gableGrid, gablePosts, LINED, makePlan, pergolaLength, STOREY, type Opening, type Plan, type Room, type Side } from '../engine/plan.ts'
import { STONE, stoneOf, type StoneWall } from '../engine/stone.ts'
import { TILE_M } from '../lib/textures.ts'
import { piecesOf, type Piece } from './pieces.ts'
import { schedule, type Body } from './site.ts'

/** Materialele scenei. Cheia spune atât textura, cât și felul de material (vezi materials.ts). */
export type Mat =
  | Texture | 'steel' | 'frame' | 'pane' | 'facade' | 'plinth' | 'wire' | 'cold' | 'hot' | 'drain' | 'heat' | 'air-in' | 'air-out' | 'device'
  | 'floor' | 'wallpaint' | 'joinery' | 'fabric' | 'fabric2' | 'accent' | 'ceramic' | 'door' | 'deck' | 'grass' | 'string' | 'worktop' | 'leaf' | 'roofing' | 'seam' | 'wetfloor' | 'lining' | 'mullion' | 'fieldstone' | 'chimney'
  // betonul, pe piese, ca lecțiile să o poată arăta pe fiecare
  | 'stalpisor' | 'centura' | 'buiandrug'

export interface Part {
  layer: HouseLayer; mat: Mat; geometry: THREE.BufferGeometry; key: string
  /** ce vârfuri țin de fiecare bucată a casei desfăcute (`piece` e locul ei în Built.pieces) */
  slices: { piece: number; start: number; count: number }[]
  /** zidurile și betonul de deasupra planșeului (vezi stepOf) */
  upper: boolean
}
/** Etapa la care apare: ce stă pe planșeu, cum sunt pereții etajului, se ridică abia după el. */
export const stepOf = (p: Pick<Part, 'layer' | 'upper'>): HouseLayer => (p.upper ? 'plansee' : p.layer)
export interface Built {
  parts: Part[]; pieces: Piece[]; plan: Plan; topY: number; outer: { x: number; z: number }; pins: Pin[]
  /** Tavanul înclinat: `z` e tăietura din fața camerelor din nord, `slope` e panta în radiani. Terasa nu are. */
  vault: { z: number; slope: number } | null
}
export interface Pin { layer: HouseLayer; at: [number, number, number]; title: string; text: string }

export const BETOANE: Mat[] = ['stalpisor', 'centura', 'buiandrug']
type V3 = [number, number, number]
/** Un gol în perete; `top` e marginea de sus, dacă nu e dreaptă. */
interface Hole { u: number; y: number; w: number; h: number; top?: [number, number][] }
export const GROUND = -0.35
/** Fața de sus a betonului, față de pardoseala gata: placa de pe sol, apoi planșeul. Pe ea stau zidurile; până la pardoseală urmează izolația și șapa. */
const BASE = -0.12, DECK = -0.09
/** Fața de jos a planșeului. */
const SOFFIT = CLEAR + 0.02
/** Cât iese un material peste altul cu care s-ar suprapune. Două fețe în același plan pâlpâie; build.test.ts le caută. */
const LIP = 0.005
/** Tabla fălțuită: distanța dintre falțuri, lățimea și înălțimea lor. */
const SEAM = 0.5, SEAM_W = 0.025, SEAM_H = 0.03
/** Căpriorul, apoi fața de sus a învelitorii, măsurate perpendicular pe pantă. */
const RAFTER = 0.18, COVER = RAFTER + 0.11
/** Scândura de sub acoperiș. Deasupra ei, în interior, stă vata prinsă sub căpriori (vezi LINED). */
const BOARD = 0.02
/** Tabla de pe pereții lungi: șipci cu aer în spate, apoi foaia. */
const AIR = 0.03, CLAD = AIR + 0.04
/** Falțurile de pe acoperiș continuă pe perete, deci stau la aceleași distanțe, simetric față de mijloc. */
const seams = (half: number, west = half) => {
  const n = Math.round((2 * half) / SEAM), step = (2 * half) / n
  // peste balcon acoperișul merge mai departe spre vest, cu falțurile la aceleași distanțe
  const more = Math.max(0, Math.ceil((west - half) / step - 0.2))
  return Array.from({ length: n - 1 + more }, (_, i) => -half + step * (i + 1 - more)).filter(u => west >= half || u > -west + 0.1)
}
/** Fața de jos a copertinei balconului, de la podeaua etajului, și cât trece acoperișul de marginea balconului. */
const CANOPY = 2.45, PORCH = 0.25
export const scaleOf = (m: Mat) => TILE_M[m as Texture] ?? (BETOANE.includes(m) ? TILE_M.concrete : undefined) ?? { facade: 2, floor: 1.6, deck: 1.2, roofing: 1.8, wetfloor: 1.2, joinery: 1.2, plinth: 2, lining: 1.2, fieldstone: 2, chimney: 1.52 }[m as string] ?? 1

class Kit {
  private bins = new Map<string, { layer: HouseLayer; mat: Mat; upper: boolean; list: (Body & { piece: number })[] }>()
  /** bucata în care intră corpurile următoare; fără ea, o spune stratul */
  piece: number | null = null
  /** corpurile următoare așteaptă planșeul, chiar dacă nu sunt în bucata etajului */
  late = false
  /** corpurile următoare vin împreună pe șantier (vezi site.ts) */
  unit: number | null = null
  private pulled = new Map<HouseLayer, number>()
  constructor(private pieces: Piece[]) {}
  at(layer: HouseLayer, level = 0) { return this.pieces.findIndex(q => q.layer === layer && q.level === level) }
  /** Curtea și terenul rămân jos; ce nu are bucata lui stă cu pereții parterului. */
  private home(layer: HouseLayer) {
    if (layer === 'acoperis') return this.pieces.length - 1
    return layer === 'fundatie' || layer === 'plansee' ? this.at(layer) : ['teren', 'capac', 'trasare', 'finisaje'].includes(layer) ? 0 : this.at('pereti')
  }
  add(layer: HouseLayer, mat: Mat, g: THREE.BufferGeometry, keepUv = false, kind: Body['kind'] = 'solid', path?: Body['path']) {
    let geo = g.index ? g.toNonIndexed() : g.type === 'ExtrudeGeometry' ? stitch(g) : g
    if (!keepUv) worldUv(geo, scaleOf(mat))
    for (const k of Object.keys(geo.attributes)) if (!['position', 'normal', 'uv'].includes(k)) geo.deleteAttribute(k)
    const piece = this.piece ?? this.home(layer), on = this.pieces[piece], upper = (layer === 'pereti' || layer === 'structura') && (this.late || (on.layer === 'pereti' && on.level > 0)), id = `${layer}/${mat}/${upper}`
    if (!this.bins.has(id)) this.bins.set(id, { layer, mat, upper, list: [] })
    this.bins.get(id)!.list.push({ geo, piece, kind, unit: this.unit, path, after: this.pulled.get(layer) })
    if (path) this.pulled.set(layer, path.at + path.len)
  }
  /** cutie dată prin două colțuri */
  box(layer: HouseLayer, mat: Mat, a: V3, b: V3) {
    const s = a.map((v, i) => Math.abs(b[i] - v)) as V3
    if (s.some(v => v < 1e-4)) return
    this.add(layer, mat, new THREE.BoxGeometry(...s).translate((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2), false, 'box')
  }
  /** cutie centrată, stă pe y */
  put(layer: HouseLayer, mat: Mat, x: number, y: number, z: number, w: number, h: number, d: number, rot = 0) {
    this.add(layer, mat, new THREE.BoxGeometry(w, h, d).translate(0, h / 2, 0).rotateY(rot).translate(x, y, z), false, 'box')
  }
  cyl(layer: HouseLayer, mat: Mat, x: number, y: number, z: number, r: number, h: number, r2 = r) {
    this.add(layer, mat, new THREE.CylinderGeometry(r2, r, h, 28).translate(x, y + h / 2, z))
  }
  /** țeavă sau cablu pe un traseu */
  run(layer: HouseLayer, mat: Mat, pts: V3[], r: number) {
    let at = 0
    for (let i = 0; i < pts.length; i++) {
      const a = new THREE.Vector3(...pts[i])
      if (i) {
        const b = new THREE.Vector3(...pts[i - 1]), d = a.clone().sub(b), l = d.length()
        if (l > 1e-4) this.add(layer, mat, new THREE.CylinderGeometry(r, r, l, 8).applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize())).translate((a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2), false, 'run', { from: pts[i - 1], dir: d.toArray(), at, len: l })
        at += l
      }
      if (i && i < pts.length - 1) this.add(layer, mat, new THREE.SphereGeometry(r, 8, 6).translate(a.x, a.y, a.z), false, 'run', { from: pts[i], dir: [0, 0, 0], at, len: 0 })
    }
  }
  /** bară cu secțiune dreptunghiulară între două puncte */
  beam(layer: HouseLayer, mat: Mat, a: V3, b: V3, w: number, h: number) {
    const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A), l = d.length()
    if (l < 0.05) return
    const m = new THREE.Matrix4().lookAt(A, B, new THREE.Vector3(0, 1, 0))
    const g = new THREE.BoxGeometry(w, h, l); worldUv(g.toNonIndexed(), 1)
    this.add(layer, mat, g.applyMatrix4(m).translate((A.x + B.x) / 2, (A.y + B.y) / 2, (A.z + B.z) / 2), false, 'beam')
  }
  /** placă poligonală extrudată pe normală; textura urmează panta */
  slab(layer: HouseLayer, mat: Mat, poly: THREE.Vector3[], t: number, along = new THREE.Vector3(1, 0, 0)) {
    const n = new THREE.Vector3().crossVectors(poly[1].clone().sub(poly[0]), poly[2].clone().sub(poly[0])).normalize()
    if (n.y < 0) { poly = [...poly].reverse(); n.negate() }
    const up = n.clone().multiplyScalar(t), top = poly.map(p => p.clone().add(up)), pos: number[] = [], uv: number[] = [], s = scaleOf(mat)
    const v = new THREE.Vector3().crossVectors(n, along).normalize()
    const push = (...ps: THREE.Vector3[]) => ps.forEach(p => { pos.push(p.x, p.y, p.z); uv.push(p.dot(along) / s, -p.dot(v) / s) })
    for (let i = 1; i < poly.length - 1; i++) { push(top[0], top[i], top[i + 1]); push(poly[0], poly[i + 1], poly[i]) }
    for (let i = 0; i < poly.length; i++) { const j = (i + 1) % poly.length; push(poly[i], poly[j], top[j]); push(poly[i], top[j], top[i]) }
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.computeVertexNormals()
    this.add(layer, mat, g, true, 'slab')
  }
  /** perete cu goluri; `outline` în planul (u, y), pornind cu latura de jos; `place` îl duce în scenă */
  wall(layer: HouseLayer, mat: Mat, outline: [number, number][], holes: Hole[], t: number, place: (g: THREE.BufferGeometry) => THREE.BufferGeometry) {
    // o ușă pornește de la podea, deci taie conturul; ca gaură ar lăsa o peliculă pe prag
    const doors = holes.filter(o => o.y < 1e-6).sort((a, b) => a.u - b.u), [first, ...rest] = outline
    const line = [first, ...doors.flatMap((o): [number, number][] => [[o.u, first[1]], ...(o.top ?? [[o.u, o.y + o.h], [o.u + o.w, o.y + o.h]] as [number, number][]), [o.u + o.w, first[1]]]), ...rest]
    const sh = new THREE.Shape(line.map(([x, y]) => new THREE.Vector2(x, y)))
    for (const o of holes) if (!doors.includes(o)) sh.holes.push(new THREE.Path([new THREE.Vector2(o.u, o.y), new THREE.Vector2(o.u, o.y + o.h), new THREE.Vector2(o.u + o.w, o.y + o.h), new THREE.Vector2(o.u + o.w, o.y)]))
    this.add(layer, mat, place(new THREE.ExtrudeGeometry(sh, { depth: t, bevelEnabled: false })), false, 'wall')
  }
  parts(site: Parameters<typeof schedule>[1]): Part[] {
    const move = schedule([...this.bins.values()], site)
    return [...this.bins.values()].map(b => {
      const list = [...b.list].sort((m, n) => m.piece - n.piece), slices: Part['slices'] = []
      let start = 0
      for (const { geo, piece } of list) {
        const count = geo.attributes.position.count, last = slices.at(-1)
        if (last?.piece === piece) last.count += count; else slices.push({ piece, start, count })
        start += count
      }
      const geometry = mergeGeometries(list.map(q => q.geo), false)!; move(geometry, list)
      return { key: `${b.layer}/${b.mat}`, layer: b.layer, mat: b.mat, upper: b.upper, geometry, slices }
    })
  }
}

/** Triangularea sare peste colțurile aflate în linie dreaptă, cum sunt cele a două ferestre alăturate. Rămân rosturi, iar secțiunea are puncte rătăcite; aici fiecare muchie primește colțurile sărite. */
function stitch(g: THREE.BufferGeometry) {
  const p = g.attributes.position, n = g.attributes.normal, all = new Map<string, THREE.Vector3>(), pos: number[] = [], nor: number[] = [], ab = new THREE.Vector3(), ac = new THREE.Vector3()
  for (let i = 0; i < p.count; i++) { const v = new THREE.Vector3().fromBufferAttribute(p, i); all.set(v.toArray().map(x => Math.round(x * 5000)).join(), v) }
  const corners = [...all.values()]
  for (let i = 0; i < p.count; i += 3) {
    const todo = [[0, 1, 2].map(j => new THREE.Vector3().fromBufferAttribute(p, i + j))]
    split: for (let t = todo.pop(); t; t = todo.pop()) {
      for (let j = 0; j < 3; j++) {
        const a = t[j], b = t[(j + 1) % 3], c = t[(j + 2) % 3], l = ab.subVectors(b, a).length()
        const mid = corners.find(v => { const u = ac.subVectors(v, a).dot(ab) / l; return u > 1e-3 && u < l - 1e-3 && ac.addScaledVector(ab, -u / l).length() < 1e-4 })
        if (mid) { todo.push([a, mid, c], [mid, b, c]); continue split }
      }
      for (const v of t) { pos.push(v.x, v.y, v.z); nor.push(n.getX(i), n.getY(i), n.getZ(i)) }
    }
  }
  return new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)).setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3))
}

export function worldUv(g: THREE.BufferGeometry, s: number) {
  const p = g.attributes.position, n = g.attributes.normal, uv = new Float32Array(p.count * 2)
  for (let i = 0; i < p.count; i++) {
    const nx = Math.abs(n.getX(i)), ny = Math.abs(n.getY(i)), nz = Math.abs(n.getZ(i))
    const [u, v] = ny > nx && ny > nz ? [p.getX(i), p.getZ(i)] : nx > nz ? [p.getZ(i), p.getY(i)] : [p.getX(i), p.getY(i)]
    uv[i * 2] = u / s; uv[i * 2 + 1] = v / s
  }
  g.setAttribute('uv', new THREE.BufferAttribute(uv, 2))
}

export function buildHouse(p: HouseParams, plan: Plan = makePlan(p)): Built {
  const W = p.width, D = p.depth, hx = W / 2, hz = D / 2
  const tm = p.wall === 'lemn' ? 0.16 : 0.25, ti = p.insulationCm / 100, T = tm + ti + 0.02
  const X = (x: number) => x - hx, Z = (z: number) => z - hz
  const ox = hx + T, oz = hz + T, H = STOREY * p.floors, pieces = piecesOf(p, { x: ox, z: oz }), k = new Kit(pieces)
  const wallMat: Mat = p.wall === 'caramida' ? 'hollowbrick' : p.wall === 'bca' ? 'bca' : 'osb'
  const insMat: Mat = p.insulation === 'eps' ? 'eps' : p.insulation === 'vata' ? 'mineralwool' : 'cellulose'

  // ---------- forma acoperișului: înălțimea feței inferioare deasupra ultimului nivel ----------
  const slope = (p.pitch * Math.PI) / 180, tan = Math.tan(slope), down = metalWalls(p), clad = down ? CLAD : 0, cos = Math.cos(slope), hip = p.roof === 'patru-ape', sloped = p.roof !== 'terasa', base = H - (STOREY - CLEAR) + 0.02
  // streașina adâncă nu coboară sub 2,15 m la parter, ca să treci pe sub ea, și sub 2 m de la podeaua etajului, ca să nu acopere ferestrele
  const lowest = p.floors === 1 ? 2.15 : STOREY + 2, deep = hip && p.floors === 1 && p.annex === 'garaj' ? 0.45 /* mai lungă ar intra în garaj */ : Math.min(0.9, (base - lowest) / tan)
  // când tabla coboară pe perete nu mai e streașină: fața acoperișului se termină exact în fața tablei de pe zid
  const over = down ? CLAD - COVER * Math.sin(slope) : deep, overX = down ? 0.05 : hip ? over : 0.7
  // la două ape și la o apă, acoperișul iese peste balcon; la patru ape streașina ar coborî prea mult, deci se oprește la perete și lasă loc copertinei
  const west = !plan.balcony ? ox + overX : hip ? ox + 0.05 : ox + plan.balcony.depth + PORCH
  const roofY = (x: number, z: number): number => {
    const a = (oz - Math.abs(z)) * tan
    if (p.roof === 'doua-ape') return base + a
    if (p.roof === 'patru-ape') return base + Math.min(a, (ox - Math.abs(x)) * tan)
    if (p.roof === 'o-apa') return base + (z + oz) * tan
    return base
  }
  /** fața de jos a tavanului dintr-un nivel */
  const ceiling = (level: number, x: number, z: number) => (sloped && level === p.floors - 1 ? roofY(x, z) - LINED / cos : level * STOREY + CLEAR)
  /** marginea de sus a unui perete dus până la tavan, între `a` și `b`; intră cu `into` în scândură */
  const under = (axis: 'x' | 'z', pos: number, a: number, b: number, into = 0.01): [number, number][] => {
    const kinks = [0, ...(hip ? [-1, 1].map(s => s * (axis === 'z' ? oz - ox + Math.abs(pos) : ox - oz + Math.abs(pos))) : [])].filter(u => u > a + 1e-3 && u < b - 1e-3)
    return [a, ...kinks.sort((m, n) => m - n), b].map(u => [u, (axis === 'z' ? ceiling(p.floors - 1, pos, u) : ceiling(p.floors - 1, u, pos)) + into])
  }

  // ---------- teren: bloc cu straturi de sol și groapă ----------
  const gx = ox + (p.annex === 'garaj' ? 6.2 : 4.2), gz = oz + 4.6, pit = 0.55, px = ox + pit, pz = oz + pit, bottom = GROUND - 2.1
  const ring = (mat: Mat, y0: number, y1: number, layer: HouseLayer = 'teren') => {
    k.box(layer, mat, [-gx, y0, -gz], [gx, y1, -pz]); k.box(layer, mat, [-gx, y0, pz], [gx, y1, gz])
    k.box(layer, mat, [-gx, y0, -pz], [-px, y1, pz]); k.box(layer, mat, [px, y0, -pz], [gx, y1, pz])
  }
  ring('grass', GROUND - 0.12, GROUND); ring('soil', GROUND - 1.25, GROUND - 0.12)
  k.box('teren', 'sand', [-gx, GROUND - 1.62, -gz], [gx, GROUND - 1.25, gz]); k.box('teren', 'gravel', [-gx, bottom, -gz], [gx, GROUND - 1.62, gz])
  // capacul de iarbă dispare când începe săpătura (vezi HouseScene)
  k.box('capac' as HouseLayer, 'grass', [-px, GROUND - 0.12, -pz], [px, GROUND, pz]); k.box('capac' as HouseLayer, 'soil', [-px, GROUND - 0.9, -pz], [px, GROUND - 0.12, pz])
  k.piece = k.at('teren') // umplutura din jurul fundației rămâne în groapă
  for (const [m, a, b] of [['soil', GROUND - 1.25, GROUND - 0.14], ['gravel', GROUND - 0.14, GROUND - 0.02]] as [Mat, number, number][]) {
    const ix = ox - 0.03, iz = oz - 0.03 // până la soclu
    for (const s of [-1, 1]) { k.box('izolatie', m, [-px, a, s * iz], [px, b, s * pz]); k.box('izolatie', m, [s * ix, a, -iz], [s * px, b, iz]) }
  }
  // sub soclu, pământul ajunge până la fundație
  const fw = hx + tm / 2 + 0.135, fl = hz + tm / 2 + 0.135, ux = ox - 0.03, uz = oz - 0.03
  if (ux > fw) for (const s of [-1, 1]) { k.box('izolatie', 'soil', [-ux, GROUND - 0.85, s * fl], [ux, GROUND - 0.3, s * uz]); k.box('izolatie', 'soil', [s * fw, GROUND - 0.85, -fl], [s * ux, GROUND - 0.3, fl]) }
  for (const [sx, sz] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
    const c = [sx * (px + 0.5), sz * (pz + 0.5)]
    for (const [dx, dz] of [[0, 0], [-sx * 0.8, 0], [0, -sz * 0.8]]) k.put('trasare' as HouseLayer, 'wood', c[0] + dx, GROUND, c[1] + dz, 0.06, 0.75, 0.06)
    k.beam('trasare' as HouseLayer, 'wood', [c[0], GROUND + 0.62, c[1]], [c[0] - sx * 0.85, GROUND + 0.62, c[1]], 0.03, 0.12)
    k.beam('trasare' as HouseLayer, 'wood', [c[0], GROUND + 0.62, c[1]], [c[0], GROUND + 0.62, c[1] - sz * 0.85], 0.03, 0.12)
  }
  for (const s of [-1, 1]) { k.run('trasare' as HouseLayer, 'string', [[-px - 0.5, GROUND + 0.7, s * hz], [px + 0.5, GROUND + 0.7, s * hz]], 0.008); k.run('trasare' as HouseLayer, 'string', [[s * hx, GROUND + 0.7, -pz - 0.5], [s * hx, GROUND + 0.7, pz + 0.5]], 0.008) }

  // ---------- fundație ----------
  k.piece = null
  const fy = GROUND - 1.25, footH = 0.4, ew = 0.62, cx = hx + tm / 2, cz = hz + tm / 2
  const strip = (mat: Mat, y0: number, y1: number, w: number) => {
    for (const s of [-1, 1]) { k.box('fundatie', mat, [-cx - w / 2, y0, s * cz - w / 2], [cx + w / 2, y1, s * cz + w / 2]); k.box('fundatie', mat, [s * cx - w / 2, y0, -cz + w / 2], [s * cx + w / 2, y1, cz - w / 2]) }
    const mids = plan.inner.filter(w => w.level === 0 && w.to - w.from > 2.5), xs = mids.filter(m => m.axis === 'x').map(m => m.pos), zs = mids.filter(m => m.axis === 'z').map(m => m.pos)
    const zc = xs[0]; if (zc) k.box('fundatie', mat, [-cx + w / 2, y0, Z(zc) - w / 2], [cx - w / 2, y1, Z(zc) + w / 2])
    const xc = zs.sort((a, b) => Math.abs(a - W / 2) - Math.abs(b - W / 2))[0]; if (xc) k.box('fundatie', mat, [X(xc) - w / 2, y0, -cz + w / 2], [X(xc) + w / 2, y1, cz - w / 2])
  }
  strip('concrete', fy, fy + footH, ew); strip('concrete', fy + footH, -0.28, 0.27)
  for (const s of [-1, 1]) for (const o of [-0.09, 0.09]) for (const y of [fy + 0.08, fy + 0.5]) { k.run('fundatie', 'steel', [[-cx, y, s * cz + o], [cx, y, s * cz + o]], 0.012); k.run('fundatie', 'steel', [[s * cx + o, y, -cz], [s * cx + o, y, cz]], 0.012) }
  // pământul dintre tălpi, tăiat pe celule ca să nu se suprapună cu betonul (altfel secțiunea arată greșit)
  for (const [y0, y1, w] of [[fy, fy + footH, ew / 2], [fy + footH, -0.625, 0.136]] as V3[]) {
    const cells = (c: number, mid?: number) => (mid === undefined ? [[-c + w, c - w]] : [[-c + w, mid - w], [mid + w, c - w]]).filter(([a, b]) => b > a)
    const mids = plan.inner.filter(q => q.level === 0 && q.to - q.from > 2.5), zc = mids.find(m => m.axis === 'x')?.pos, xc = mids.filter(m => m.axis === 'z').map(m => m.pos).sort((a, b) => Math.abs(a - W / 2) - Math.abs(b - W / 2))[0]
    for (const [a, b] of cells(cx, xc === undefined ? undefined : X(xc))) for (const [c, d] of cells(cz, zc === undefined ? undefined : Z(zc))) k.box('fundatie', 'soil', [a, y0, c], [b, y1, d])
  }
  k.box('fundatie', 'gravel', [-cx + 0.136, -0.625, -cz + 0.136], [cx - 0.136, -0.42, cz - 0.136])
  k.box('fundatie', 'xps', [-cx + 0.136, -0.42, -cz + 0.136], [cx - 0.136, -0.28, cz - 0.136])
  k.box('fundatie', 'concrete', [-hx - tm, -0.28, -hz - tm], [hx + tm, BASE, hz + tm])

  // ---------- piatră ----------
  const rock = stoneOf(p, plan)
  if (rock) {
    const { side, at, width, depth, top } = rock.chimney, c = side === 'vest' ? Z(at) : X(at)
    const block = (layer: HouseLayer, mat: Mat, y0: number, y1: number, e: number) => (side === 'vest' ? k.box(layer, mat, [-ox - depth - e, y0, c - width / 2 - e], [-ox + (y0 >= top ? e : -LIP), y1, c + width / 2 + e]) : k.box(layer, mat, [c - width / 2 - e, y0, -oz - depth - e], [c + width / 2 + e, y1, -oz + (y0 >= top ? e : -LIP)]))
    block('fundatie', 'concrete', GROUND - 1.24, GROUND - 0.1, 0.1); block('pereti', 'chimney', GROUND - 0.1, p.floors === 2 ? STOREY : top, 0)
    // coșul crește odată cu pereții de lângă el
    k.late = p.floors === 2; if (k.late) block('pereti', 'chimney', STOREY, top, 0)
    block('pereti', 'concrete', top, top + 0.08, 0.06)
    for (const s of [-0.22, 0.22]) k.cyl('pereti', 'frame', side === 'vest' ? -ox - depth / 2 : c + s * width, top + 0.08, side === 'vest' ? c + s * width : -oz - depth / 2, 0.1, 0.32)
    k.late = false
  }
  /** placarea unei laturi a parterului: fâșia de la pământ, apoi peretele cu goluri */
  const dress = (w: StoneWall, holes: Hole[], flip: boolean, place: (out: number) => (g: THREE.BufferGeometry) => THREE.BufferGeometry) => {
    const east = w.side === 'est', half = (east ? D : W) / 2, u0 = east ? -oz : w.from - half, u1 = east ? oz : half + T + STONE, [a, b] = flip && !east ? [-u1, -u0] : [u0, u1]
    const y = (u: number) => (p.floors > 1 ? STOREY : roofY(east ? ox : 0, east ? -u : w.side === 'sud' ? oz : -oz) - 0.01)
    k.wall('izolatie', 'fieldstone', [[a, 0], [b, 0], [b, y(b)], ...(east && p.floors === 1 && p.roof === 'doua-ape' ? [[0, y(0)]] as [number, number][] : []), [a, y(a)]], holes.filter(h => h.u > a && h.u + h.w < b), STONE, place(T))
    k.wall('izolatie', 'fieldstone', [[a, GROUND - 0.1], [b, GROUND - 0.1], [b, 0], [a, 0]], [], STONE + 0.03, place(T - 0.03))
    // unde piatra se oprește sub alt perete, o tablă duce apa peste muchie
    if (p.floors > 1 || !sloped) k.add('izolatie', 'steel', place(T)(new THREE.BoxGeometry(b - a + (east ? (down ? -2 * LIP : 2 * STONE + 0.02) : 0.01), 0.02, STONE + 0.015).translate((a + b) / 2 + (east ? 0 : flip ? -0.005 : 0.005), y(a) + 0.01, (STONE + 0.015) / 2)))
  }

  // ---------- pereți exteriori ----------
  /** până unde urcă vopseaua sub un tavan drept */
  const paintTop = (level: number) => (level < p.floors - 1 ? SOFFIT : CLEAR) - LIP
  const holesOf = (level: number, side: Side, flip: boolean, L: number, grow = 0): Hole[] => {
    const all = plan.outer.find(o => o.level === level && o.side === side)!.openings
    // frontonul din sticlă e un singur gol, chiar dacă dă în două camere
    if (all[0]?.top) { const a = all[0].at - L / 2, w = L - 2 * GABLE.corner; return [{ u: a, y: 0, w, h: Math.max(...all.map(o => o.height)), top: [a, 0, a + w].map((u): [number, number] => [u, ceiling(level, -hx, u) - level * STOREY]) }] }
    return all.map(o => ({ u: (flip ? L - o.at - o.width : o.at) - L / 2 - grow, y: o.sill - (o.sill ? grow : 0), w: o.width + 2 * grow, h: o.height + grow + (o.sill ? grow : 0) }))
  }
  /** duce un contur (u,y) pe latura dorită; `out` e distanța de la fața interioară */
  const onSide = (side: Side, out: number, y: number) => (g: THREE.BufferGeometry) => {
    if (side === 'sud') return g.translate(0, y, hz + out)
    if (side === 'nord') return g.rotateY(Math.PI).translate(0, y, -hz - out)
    if (side === 'est') return g.rotateY(Math.PI / 2).translate(hx + out, y, 0)
    return g.rotateY(-Math.PI / 2).translate(-hx - out, y, 0)
  }
  // u crește: sud → est; nord (rotit) → vest; est (rotit) → nord; vest → sud
  const flips: Record<Side, boolean> = { sud: false, nord: true, est: true, vest: false }
  const zOf: Record<Side, (u: number) => number> = { sud: () => hz, nord: () => -hz, est: u => -u, vest: u => u }
  const outline = (side: Side, level: number, half: number, out: number, low = 0, /** cât se oprește sub etaj */ short = 0): [number, number][] => {
    const y0 = level * STOREY, last = level === p.floors - 1, top = STOREY - short
    const gable = side === 'est' || side === 'vest'
    if (!last) return [[-half, low], [half, low], [half, top], [-half, top]]
    const at = (u: number) => {
      const v = roofY(side === 'est' ? hx + out : side === 'vest' ? -hx - out : 0, gable ? zOf[side](u) : side === 'sud' ? hz + out : -hz - out) - y0 - 0.01
      return Math.abs(v - STOREY) < LIP ? STOREY - LIP : v // la unele pante zidul s-ar opri exact la fața centurii
    }
    if (gable && p.roof === 'doua-ape') return [[-half, low], [half, low], [half, at(half)], [0, at(0)], [-half, at(-half)]]
    return [[-half, low], [half, low], [half, at(half)], [-half, at(-half)]]
  }
  let units = 0
  for (let l = 0; l < p.floors; l++) for (const side of ['sud', 'nord', 'est', 'vest'] as Side[]) {
    k.piece = k.at('pereti', l)
    const long = side === 'sud' || side === 'nord', L = long ? W : D, f = flips[side], y = l * STOREY, low = l ? 0 : BASE
    const half = (out: number) => L / 2 + (long ? out : 0)
    const put = (layer: HouseLayer, mat: Mat, out: number, t: number, grow: number, low = 0, short = 0) =>
      k.wall(layer, mat, outline(side, l, half(out + t) - (long ? 0 : -out), out + t / 2, low, short), holesOf(l, side, f, L, grow), t, onSide(side, out, y))
    const glass = holesOf(l, side, f, L)[0]?.top
    // sub un perete din sticlă sau o ușă de balcon, zidul și centura de la nivelul de jos rămân descoperite: se opresc puțin sub podea, ca să nu pâlpâie cu ea
    const bare = l + 1 < p.floors && holesOf(l + 1, side, f, L).some(h => h.y < 1e-6) ? LIP : 0
    // lângă sticlă rămâne zid doar la colțuri; deasupra ei, o grindă pe pantă
    if (glass) {
      const top = (u: number) => roofY(0, u) - y - 0.01, g = L / 2 - GABLE.corner
      for (const [a, b] of [[-L / 2, -g], [g, L / 2]]) k.wall('pereti', wallMat, [[a, low], [b, low], [b, top(b)], [a, top(a)]], [], tm, onSide(side, 0, y))
      k.wall('structura', p.wall === 'lemn' ? 'wood' : 'concrete', [...glass, [g, top(g)], [0, top(0)], [-g, top(-g)]], [], tm, onSide(side, 0, y))
      k.unit = units++
      glassWall(k, glass, gablePosts(plan.outer.find(o => o.level === l && o.side === side)!), tm, l, T, plan.balcony ? plan.balcony.door.at - L / 2 : null, out => onSide(side, out, y))
      k.unit = null
    } else if (bare) k.wall('pereti', wallMat, [[-L / 2, low], [L / 2, low], [L / 2, STOREY - 2 * bare], [-L / 2, STOREY - 2 * bare]], holesOf(l, side, f, L), tm, onSide(side, 0, y))
    // zidul se oprește puțin sub fața centurii, care rămâne la vedere până vine planșeul
    else put('pereti', wallMat, 0, tm, 0, low, p.wall === 'lemn' ? 0 : LIP)
    put('izolatie', insMat, tm, ti, 0)
    put('izolatie', down && long ? 'membrane' : 'facade', tm + ti, 0.02, 0)
    if (down && long) cladding(k, holesOf(l, side, f, L), { half: ox, ex: ox + overX, y1: l === p.floors - 1 ? base - (CLAD * tan) + COVER / Math.cos(slope) - y : STOREY, last: l === p.floors - 1 }, onSide(side, T, y))
    const wrap = l === 0 ? rock?.walls.find(w => w.side === side) : undefined
    if (wrap) dress(wrap, holesOf(l, side, f, L), f, out => onSide(side, out, y))
    const inner = plan.rooms.some(r => r.level === l && r.kind === 'garaj') ? null : 0.015
    const s = side === 'sud' || side === 'est' ? 1 : -1, edge = sloped && l === p.floors - 1 ? under(long ? 'x' : 'z', s * (long ? hz : hx), -L / 2, L / 2).map(([u, h]): [number, number] => [f ? -u : u, h - y]).sort((a, b) => b[0] - a[0]) : [[L / 2, paintTop(l)], [-L / 2, paintTop(l)]] as [number, number][]
    if (inner) k.wall('finisaje', 'wallpaint', [[-L / 2, 0], [L / 2, 0], ...edge], holesOf(l, side, f, L).map(h => (h.top ? { ...h, top: h.top.map(([u, v]): [number, number] => [u, v + LIP]) } : h)), inner, onSide(side, -inner, y))
    // ferestre și uși
    if (!glass) for (const h of holesOf(l, side, f, L)) {
      const o = plan.outer.find(o => o.level === l && o.side === side)!.openings.find(o => Math.abs((f ? L - o.at - o.width : o.at) - L / 2 - h.u) < 1e-6)!
      k.unit = units++
      joinery(k, o, h, onSide(side, tm - 0.06, y), onSide(side, tm + ti - 0.01 + (long ? clad : 0) + (wrap && o.at >= wrap.from - 1e-6 ? STONE : 0), y), onSide(side, -0.02, y), tm + ti)
      if (!o.sill) k.add('ferestre', 'stone', onSide(side, 0, y)(new THREE.BoxGeometry(h.w, l ? LIP : 0.12, tm).translate(h.u + h.w / 2, l ? -LIP / 2 : -0.06, tm / 2)))
      // la etaj, tabla acoperă izolația de sub ușa balconului
      if (!o.sill && l) k.add('ferestre', 'steel', onSide(side, tm + 0.02, y)(new THREE.BoxGeometry(h.w, 0.015, ti + 0.02).translate(h.u + h.w / 2, 0.0075, (ti + 0.02) / 2)))
      k.unit = null
    }
    // stâlpișori + centuri (zidărie) sau montanți (lemn)
    if (p.wall === 'lemn') {
      const sole = l ? LIP : BASE - LIP // talpa de jos
      for (let u = -L / 2; u <= L / 2 + 0.01; u += 0.6) if (!holesOf(l, side, f, L).some(h => u > h.u - 0.03 && u < h.u + h.w + 0.03)) k.add('structura', 'wood', onSide(side, tm - 0.15 - LIP, y)(new THREE.BoxGeometry(0.05, CLEAR - sole, 0.15).translate(Math.min(u, L / 2 - 0.03), (CLEAR + sole) / 2, 0.075)))
      for (const yy of glass ? [] : [sole, CLEAR]) k.add('structura', 'wood', onSide(side, tm - 0.15 - LIP, y)(new THREE.BoxGeometry(L + 0.3, 0.05, 0.15).translate(0, yy + 0.025, 0.075)))
    } else if (glass) {
      for (const s of [-1, 1]) k.add('structura', 'centura', onSide(side, -0.004, y)(new THREE.BoxGeometry(GABLE.corner + LIP, 0.25, tm + 0.012).translate(s * (L - GABLE.corner - LIP) / 2, CLEAR + 0.125, tm / 2 + 0.002)))
    } else {
      k.add('structura', 'centura', onSide(side, -0.004, y)(new THREE.BoxGeometry(L + (long ? 2 * tm + 0.008 : 0), 0.25 - bare, tm + 0.012).translate(0, CLEAR + (0.25 - bare) / 2, tm / 2 + 0.002)))
      for (const h of holesOf(l, side, f, L)) k.add('structura', 'buiandrug', onSide(side, -0.004, y)(new THREE.BoxGeometry(h.w + 0.5, 0.2 + LIP, tm + 0.012).translate(h.u + h.w / 2, h.y + h.h + (0.2 - LIP) / 2, tm / 2 + 0.002)))
    }
  }
  if (p.wall !== 'lemn') for (let l = 0; l < p.floors; l++) {
    k.piece = k.at('pereti', l)
    const y = l * STOREY, c = 0.262, low = (l ? 0 : BASE) - LIP, tall = CLEAR - low
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) k.put('structura', 'stalpisor', sx * (hx + tm / 2), y + low, sz * (hz + tm / 2), c, tall, c)
    for (const w of plan.inner.filter(w => w.level === l && w.axis === 'x' && w.to - w.from > 1)) for (const [x, s] of [[w.from, -1], [w.to, 1]]) if ((x < 0.01 && !holesOf(l, 'vest', false, D)[0]?.top) || x > W - 0.01) k.put('structura', 'stalpisor', X(x) + s * tm / 2, y + low, Z(w.pos), c, tall, c)
  }
  const plinthH = 0.35
  k.piece = k.at('pereti')
  for (const s of [-1, 1]) { k.box('izolatie', 'plinth', [-ox + 0.03, GROUND - 0.3, s * (hz + tm)], [ox - 0.03, GROUND + plinthH, s * (oz - 0.03)]); k.box('izolatie', 'plinth', [s * (hx + tm), GROUND - 0.3, -hz - tm], [s * (ox - 0.03), GROUND + plinthH, hz + tm]) }

  // ---------- pereți interiori ----------
  const ph = 0.115
  for (const w of plan.inner) {
    k.piece = k.at('pereti', w.level)
    const y = w.level * STOREY, o = w.opening, roofed = w.level === p.floors - 1, seg = (layer: HouseLayer, mat: Mat, a: number, b: number, y0: number, y1: number, t: number) =>
      w.axis === 'z' ? k.box(layer, mat, [X(w.pos) - t / 2, y + y0, Z(a)], [X(w.pos) + t / 2, y + y1, Z(b)]) : k.box(layer, mat, [X(a), y + y0, Z(w.pos) - t / 2], [X(b), y + y1, Z(w.pos) + t / 2])
    // vopseaua trece cu `e` peste zid la capete, în goluri și sub nivelul podelei
    for (const [layer, mat, t, h, e, low] of [['pereti', p.wall === 'lemn' ? 'gypsum' : wallMat, ph, roofed && sloped ? CLEAR : SOFFIT, 0, w.level ? DECK : BASE], ['finisaje', 'wallpaint', ph + 0.03, paintTop(w.level), LIP, -LIP]] as [HouseLayer, Mat, number, number, number, number][]) {
      if (!o) { seg(layer, mat, w.from - e, w.to + e, low, h, t); continue }
      seg(layer, mat, w.from - e, o.at + e, low, h, t); seg(layer, mat, o.at + o.width - e, w.to + e, low, h, t); seg(layer, mat, o.at + e, o.at + o.width - e, o.height - e, h, t)
    }
    // la ultimul nivel, peretele urcă până sub tavanul înclinat
    if (sloped && w.level === p.floors - 1) for (const [layer, mat, t, h, e] of [['pereti', p.wall === 'lemn' ? 'gypsum' : wallMat, ph, CLEAR, 0], ['finisaje', 'wallpaint', ph + 0.03, CLEAR - LIP, LIP]] as [HouseLayer, Mat, number, number, number][]) {
      const at = w.axis === 'z' ? X(w.pos) : Z(w.pos), o = w.axis === 'z' ? Z : X, y0 = y + h - 0.02 /* peste zidul de jos, altfel rostul lasă puncte luminoase */, into = e ? (hip ? 0.04 : 0.01) : -0.02, top = under(w.axis, at, o(w.from) - e, o(w.to) + e, into)
      // la o apă, partea joasă a tavanului poate fi deja sub capătul zidului
      const line = top.flatMap(([u, v], i): [number, number][] => { const n = top[i + 1], own: [number, number][] = v > y0 + 1e-3 ? [[u, v]] : []; return n && (v - y0) * (n[1] - y0) < 0 ? [...own, [u + ((n[0] - u) * (y0 - v)) / (n[1] - v), y0]] : own })
      if (line.length < 2) continue
      const [a, b] = [line[0][0], line.at(-1)![0]], shape = [[a, y0], [b, y0], ...line.reverse()].filter(([u, v], i) => i < 2 || v > y0 + 1e-6) as [number, number][]
      k.wall(layer, mat, shape, [], t, g => {
        if (w.axis === 'z') g.rotateY(-Math.PI / 2).translate(at + t / 2, 0, 0); else g.translate(0, 0, at - t / 2)
        // tăiat pe pantă și în grosime; zidul se oprește sub vopsea, iar la patru ape vopseaua intră mai adânc, ca să nu rămână gol la muchie
        const q = g.attributes.position
        for (let i = 0; i < q.count; i++) if (q.getY(i) > y0 + 1e-4) q.setY(i, Math.max(y0 + 1e-3, ceiling(w.level, q.getX(i), q.getZ(i)) + into))
        return g
      })
    }
    if (o?.kind === 'door') {
      const a = o.at, b = o.at + o.width, th = 0.17
      seg('finisaje', 'door', a, a + 0.05, 0, o.height, th); seg('finisaje', 'door', b - 0.05, b, 0, o.height, th); seg('finisaje', 'door', a, b, o.height - 0.05, o.height, th)
      const lw = o.width - 0.1, dir = w.axis === 'z' ? 1 : 0, room = plan.rooms.find(r => r.id === o.room)!
      const into = w.axis === 'z' ? Math.sign((room.x0 + room.x1) / 2 - w.pos) : Math.sign((room.z0 + room.z1) / 2 - w.pos)
      if (dir) k.box('finisaje', 'door', [X(w.pos) + into * 0.06, y, Z(a + 0.05)], [X(w.pos) + into * (0.06 + lw), y + o.height - 0.06, Z(a + 0.09)])
      else k.box('finisaje', 'door', [X(a + 0.05), y, Z(w.pos) + into * 0.06], [X(a + 0.09), y + o.height - 0.06, Z(w.pos) + into * (0.06 + lw)])
    }
  }

  // ---------- planșee ----------
  const slabMat: Mat = p.wall === 'lemn' ? 'wood' : 'concrete', st = plan.stair
  if (p.floors === 2) {
    k.piece = k.at('plansee') // cu tot cu scară
    const y0 = SOFFIT, y1 = STOREY + DECK
    if (st) {
      // lângă scară, planșeul trece pe sub toată grosimea peretelui, nu doar până la axa lui
      const rest = (x: number) => (plan.inner.some(w => w.axis === 'z' && Math.abs(w.pos - x) < 1e-6 && w.from < st.z + st.depth && w.to > st.z) ? ph / 2 : 0)
      const a = X(st.x) + rest(st.x), b = X(st.x + st.width) - rest(st.x + st.width), c = Z(st.z + st.depth)
      k.box('plansee', slabMat, [-hx, y0, -hz], [a, y1, hz]); k.box('plansee', slabMat, [b, y0, -hz], [hx, y1, hz]); k.box('plansee', slabMat, [a, y0, c], [b, y1, hz])
      stairs(k, X(st.x), Z(st.z), st.width, st.depth, st.risers)
    }
  }
  const cy = H - (STOREY - CLEAR) + 0.02
  k.piece = k.at(sloped ? 'pereti' : 'plansee', p.floors - 1)
  if (p.roof === 'terasa') k.box('plansee', slabMat, [-hx - tm, cy, -hz - tm], [hx + tm, cy + 0.18, hz + tm])
  // sub tavanul înclinat rămân doar grinzile care leagă pereții lungi; cele din dreptul unui perete despărțitor se văd în el
  else for (const x of ties(hx)) if (!plan.inner.some(w => w.level === p.floors - 1 && w.axis === 'z' && Math.abs(X(w.pos) - x) < 0.16)) k.box('plansee', 'wood', [x - 0.06, cy, -hz], [x + 0.06, cy + 0.2, hz])
  if (!sloped) k.box('finisaje', 'wallpaint', [-hx, cy - 0.035, -hz], [hx, cy - 0.012, hz])
  else {
    k.piece = k.at('acoperis', p.floors - 1)
    const face = (q: P2[], d: number) => q.map(([x, z]) => new THREE.Vector3(x, roofY(x, z) + d / cos, z)), inset = 0.03 + RAFTER * Math.sin(slope)
    for (const f of panes(p.roof, hx, hz)) { k.slab('izolatie', 'mineralwool', face(f.poly, BOARD - LINED), LINED - BOARD + LIP, f.along); k.slab('finisaje', 'lining', face(f.poly, -LINED), BOARD, f.along) }
    for (const f of panes(p.roof, ox - (hip ? inset : 0.03), oz - inset)) k.slab('izolatie', 'mineralwool', face(f.poly, LIP), RAFTER - 2 * LIP, f.along)
  }

  k.piece = null
  roof(k, p, { ox, oz, over, overX, west, porch: !!plan.balcony, base, tan, roofY, face: rock?.walls.length ? STONE : 0 })

  // ---------- pardoseli ----------
  for (const r of plan.rooms) {
    const wet = ['baie', 'tehnic', 'garaj'].includes(r.kind) || (r.kind === 'hol' && r.level === 0), y = r.level * STOREY
    const x0 = X(r.x0), x1 = X(r.x1), z0 = Z(r.z0), z1 = Z(r.z1)
    k.piece = r.level ? k.at('plansee') : k.at('fundatie')
    const cut = st && r.level === 1 && r.kind === 'hol' && Math.abs(r.x0 - st.x) < 1e-6
    const lay = (layer: HouseLayer, mat: Mat, a: number, b: number) => {
      if (!cut) k.box(layer, mat, [x0, y + a, z0], [x1, y + b, z1])
      else { k.box(layer, mat, [x0 + st!.width, y + a, z0], [x1, y + b, z1]); k.box(layer, mat, [x0, y + a, z0 + st!.depth], [x0 + st!.width, y + b, z1]) }
    }
    lay('izolatie', 'eps', r.level ? DECK : BASE, -0.055); lay('finisaje', 'screed', -0.055, -0.015); lay('finisaje', wet ? 'wetfloor' : 'floor', -0.015, 0)
  }

  k.piece = null
  systems(k, p, plan, X, Z, ceiling)
  for (const r of plan.rooms) { k.unit = units++; furnish(k, r, plan, X, Z, ceiling) }
  k.unit = units
  annex(k, p, { ox, oz, hx, hz, T, over, clad })
  if (plan.terrace) terrace(k, ox, oz, plan.terrace)
  if (plan.balcony) balcony(k, p, plan.balcony.depth, { ox, oz, wall: hx + tm, slabMat, roofY })
  garden(k, p, gx, gz, ox, oz)

  const ridgeY = p.roof === 'terasa' ? base + 0.9 : p.roof === 'o-apa' ? roofY(0, oz) + 0.4 : p.roof === 'doua-ape' ? roofY(0, 0) + 0.4 : roofY(0, 0) + 0.4
  const topY = Math.max(ridgeY, rock?.chimney.top ?? 0)
  // camerele din nord nu mai au alt perete în față până la tavan, deci de aici se vede cel mai mult din el
  const north = Math.min(...plan.inner.filter(w => w.level === p.floors - 1 && w.axis === 'x').map(w => Z(w.pos)))
  return { parts: k.parts({ x: ox, z: oz, wood: p.wall === 'lemn', metal: metalRoof(p) || p.roof === 'o-apa', floors: p.floors, ground: GROUND }), pieces, plan, topY, vault: sloped ? { z: north - 0.09, slope } : null, outer: { x: ox, z: oz }, pins: makePins(p, plan, { ox, oz, clad, hx, hz, fy, topY, tm, ti, X, Z, H }) }
}

/** Frontonul din sticlă: o singură ramă neagră, tăiată pe pantă, cu ochiuri de sticlă. `posts` sunt pereții despărțitori care ajung la ea. */
function glassWall(k: Kit, top: [number, number][], posts: number[], tm: number, level: number, T: number, /** marginea din stânga a ochiului care se deschide spre balcon */ door: number | null, at: (out: number) => (g: THREE.BufferGeometry) => THREE.BufferGeometry) {
  const F = 0.07, half = 0.035, rail = 2.35, [[a, ya], [, yr], [b]] = top, k1 = (yr - ya) / -a, cos = 1 / Math.hypot(1, k1), y = (u: number) => yr - Math.abs(u) * k1
  const shape = new THREE.Shape([[a, 0], [b, 0], ...[...top].reverse()].map(([u, v]) => new THREE.Vector2(u, v)))
  const cell = (q: [number, number][]) => shape.holes.push(new THREE.Path(q.map(([u, v]) => new THREE.Vector2(u, v))))
  const L: HouseLayer = 'ferestre', w = b - a
  for (const [l, r] of gableGrid(a, b, posts, F, half)) {
    cell([[l, F], [r, F], [r, rail - half], [l, rail - half]]); cell([[l, rail + half], [r, rail + half], [r, y(r) - F / cos], [l, y(l) - F / cos]])
    if (door === null || Math.abs(l - door) > 1e-6) continue
    // ușa: o cercevea care iese puțin din ramă, cu mâner
    const bar = (mat: Mat, u0: number, u1: number, y0: number, y1: number, z0: number, z1: number) => k.add(L, mat, at(tm)(new THREE.BoxGeometry(u1 - u0, y1 - y0, z1 - z0).translate((u0 + u1) / 2, (y0 + y1) / 2, (z0 + z1) / 2)))
    const s = 0.06, top = rail - half + 0.01, low = F - 0.01
    bar('mullion', l - 0.01, l + s, low, top, 0, 0.035); bar('mullion', r - s, r + 0.01, low, top, 0, 0.035); bar('mullion', l + s, r - s, low, low + s, 0, 0.035); bar('mullion', l + s, r - s, top - s, top, 0, 0.035)
    bar('steel', l + 0.015, l + 0.04, 0.8, 1.35, 0.03, 0.075)
  }
  k.add(L, 'mullion', at(tm - 0.06)(new THREE.ExtrudeGeometry(shape, { depth: 0.08, bevelEnabled: false })))
  k.wall(L, 'pane', [[a + 0.03, 0.03], [b - 0.03, 0.03], [b - 0.03, y(b) - 0.03 / cos], [0, yr - 0.03 / cos], [a + 0.03, y(a) - 0.03 / cos]], [], 0.03, at(tm - 0.035))
  // montantul e adânc cât zidul, ca peretele despărțitor să se închidă în el
  for (const u of posts) { const m = u - GABLE.post, n = u + GABLE.post; k.wall(L, 'mullion', [[m, 0], [n, 0], [n, y(n)], ...(m < 0 && n > 0 ? [[0, yr]] as [number, number][] : []), [m, y(m)]], [], tm - 0.06, at(0)) }
  // marginile golului, zugrăvite până la ramă
  const e = 0.012, d = tm - 0.06
  for (const s of [-1, 1]) k.wall('finisaje', 'wallpaint', [[s * b, 0.015], [s * (b - e), 0.015], [s * (b - e), y(b - e)], [s * b, y(b)]], [], d, at(0))
  k.wall('finisaje', 'wallpaint', [[a + e, y(b - e) - e], [0, yr - e], [b - e, y(b - e) - e], [b - e, y(b - e)], [0, yr], [a + e, y(b - e)]], [], d, at(0))
  // pragul: piatră înăuntru, tablă afară
  const low = level ? -LIP : -0.12
  k.add(L, 'stone', at(0)(new THREE.BoxGeometry(w, 0.015 - low, tm - 0.06).translate(0, (0.015 + low) / 2, (tm - 0.06) / 2)))
  k.add(L, 'steel', at(tm + 0.02)(new THREE.BoxGeometry(w, 0.015, T - tm + 0.02).translate(0, 0.0075, (T - tm + 0.02) / 2)))
}

function joinery(k: Kit, o: Opening, h: { u: number; y: number; w: number; h: number }, place: (g: THREE.BufferGeometry) => THREE.BufferGeometry, sillOut: (g: THREE.BufferGeometry) => THREE.BufferGeometry, sillIn: (g: THREE.BufferGeometry) => THREE.BufferGeometry, reveal: number) {
  const bar = (mat: Mat, x: number, y: number, w: number, hh: number, d: number, z = 0) => k.add('ferestre', mat, place(new THREE.BoxGeometry(w, hh, d).translate(x + w / 2, y + hh / 2, z + d / 2)))
  const f = 0.07, d = 0.08, { u, y, w } = h, H = h.h
  bar('frame', u, y, w, f, d); bar('frame', u, y + H - f, w, f, d); bar('frame', u, y + f, f, H - 2 * f, d); bar('frame', u + w - f, y + f, f, H - 2 * f, d)
  if (o.kind === 'door') { bar('door', u + f, y + f, w - 2 * f, H - 2 * f, 0.06, 0.01); bar('steel', u + w - 0.2, y + 0.75, 0.03, 0.7, 0.03, 0.09); return }
  const n = o.kind === 'slide' ? Math.max(2, Math.round(w / 1.5)) : w > 1.5 ? 2 : 1
  for (let i = 1; i < n; i++) bar('frame', u + (w * i) / n - 0.035, y + f, 0.07, H - 2 * f, d)
  bar('pane', u + f, y + f, w - 2 * f, H - 2 * f, 0.03, 0.025)
  if (o.sill > 0) {
    k.add('ferestre', 'steel', sillOut(new THREE.BoxGeometry(w + 0.06, 0.02, 0.09).translate(u + w / 2, y - 0.005, 0.03)))
    k.add('ferestre', 'stone', sillIn(new THREE.BoxGeometry(w, 0.025, Math.min(0.2, reveal * 0.5)).translate(u + w / 2, y + 0.01, 0.06)))
  }
}

function stairs(k: Kit, x: number, z: number, w: number, d: number, n: number) {
  const rise = STOREY / n, half = n / 2, fw = w / 2 - 0.06, land = 0.95, tread = (d - land) / (half - 1)
  for (let i = 0; i < half - 1; i++) {
    k.box('plansee', 'concrete', [x + 0.03, Math.max(BASE, rise * i - 0.14), z + d - tread * (i + 1)], [x + 0.03 + fw, rise * (i + 1) - 0.03, z + d - tread * i])
    k.box('finisaje', 'floor', [x + 0.03, rise * (i + 1) - 0.03, z + d - tread * (i + 1)], [x + 0.03 + fw, rise * (i + 1), z + d - tread * i + 0.02])
    const y = rise * (half + 1 + i)
    k.box('plansee', 'concrete', [x + w - 0.03 - fw, y - rise - 0.14, z + land + tread * i], [x + w - 0.03, y - 0.03, z + land + tread * (i + 1)])
    k.box('finisaje', 'floor', [x + w - 0.03 - fw, y - 0.03, z + land + tread * i - 0.02], [x + w - 0.03, y, z + land + tread * (i + 1)])
  }
  k.box('plansee', 'concrete', [x + 0.03, rise * half - 0.18, z], [x + w - 0.03, rise * half - 0.03, z + land]); k.box('finisaje', 'floor', [x + 0.03, rise * half - 0.03, z], [x + w - 0.03, rise * half, z + land])
  const top = STOREY
  for (let i = 0; i <= 10; i++) k.put('finisaje', 'steel', x + 0.05 + ((w - 0.1) * i) / 10, top, z + d + 0.02, 0.014, 0.95, 0.014)
  k.put('finisaje', 'door', x + w / 2, top + 0.95, z + d + 0.02, w - 0.06, 0.04, 0.05)
}

/** Tabla de pe un perete lung, văzut din față: șipci, foaie, falțuri, margini la goluri și la colțuri. */
function cladding(k: Kit, holes: { u: number; y: number; w: number; h: number }[], g: { half: number; ex: number; y1: number; last: boolean }, place: (q: THREE.BufferGeometry) => THREE.BufferGeometry) {
  const L: HouseLayer = 'izolatie', edge = 0.02
  const bar = (mat: Mat, u0: number, u1: number, y0: number, y1: number, z0: number, z1: number) => { if (u1 - u0 > 1e-3 && y1 - y0 > 1e-3) k.add(L, mat, place(new THREE.BoxGeometry(u1 - u0, y1 - y0, z1 - z0).translate((u0 + u1) / 2, (y0 + y1) / 2, (z0 + z1) / 2))) }
  /** fâșie verticală, întreruptă în dreptul golurilor */
  const strip = (mat: Mat, u: number, w: number, y1: number, z0: number, z1: number, gap: number) => {
    let y = mat === 'seam' ? LIP : 0
    for (const h of holes.filter(h => u + w / 2 > h.u - gap && u - w / 2 < h.u + h.w + gap).sort((a, b) => a.y - b.y)) { bar(mat, u - w / 2, u + w / 2, y, h.y - gap, z0, z1); y = Math.max(y, h.y + h.h + gap) }
    bar(mat, u - w / 2, u + w / 2, y, y1, z0, z1)
  }
  k.wall(L, 'roofing', [[-g.half, 0], [g.half, 0], [g.half, g.y1], [-g.half, g.y1]], holes, CLAD - AIR, q => place(q.translate(0, 0, AIR)))
  for (const u of seams(g.ex)) if (Math.abs(u) < g.half - 0.05) { strip('wood', u, 0.05, g.last ? g.y1 - 0.3 : g.y1, 0, AIR, edge); strip('seam', u, SEAM_W, g.last ? g.y1 - LIP : g.y1, CLAD - 0.002, CLAD + SEAM_H, LIP) }
  // marginea golurilor închide aerul din spatele foii
  for (const h of holes) {
    const y0 = h.y ? h.y - edge : 0
    bar('roofing', h.u - edge, h.u, y0, h.y + h.h + edge, 0, AIR); bar('roofing', h.u + h.w, h.u + h.w + edge, y0, h.y + h.h + edge, 0, AIR); bar('roofing', h.u, h.u + h.w, h.y + h.h, h.y + h.h + edge, 0, AIR)
    if (h.y) bar('roofing', h.u, h.u + h.w, y0, h.y, 0, AIR)
  }
  for (const s of [-1, 1]) { const a = s * g.half, b = s * (g.ex + 0.02); bar('roofing', Math.min(a, b), Math.max(a, b), 0, g.y1, -0.06, CLAD) }
}

type P2 = [number, number]
/** Ce rămâne dintr-un poligon convex la est de `x0`. */
const clipWest = (q: P2[], x0: number): P2[] => q.flatMap((a, i) => {
  const b = q[(i + 1) % q.length], own = a[0] >= x0 - 1e-9 ? [a] : []
  return (a[0] - x0) * (b[0] - x0) < -1e-12 ? [...own, [x0, a[1] + ((b[1] - a[1]) * (x0 - a[0])) / (b[0] - a[0])] as P2] : own
})
/** Fețele acoperișului văzute de sus, ca puncte (x, z), peste un dreptunghi cu jumătățile `ex` și `ez`. */
function panes(type: HouseParams['roof'], ex: number, ez: number): { poly: P2[]; along: THREE.Vector3 }[] {
  const x = new THREE.Vector3(1, 0, 0), z = new THREE.Vector3(0, 0, 1)
  if (type === 'o-apa') return [{ poly: [[-ex, -ez], [ex, -ez], [ex, ez], [-ex, ez]], along: x }]
  if (type === 'doua-ape') return [1, -1].map(s => ({ poly: [[-s * ex, s * ez], [s * ex, s * ez], [s * ex, 0], [-s * ex, 0]], along: x }))
  const m = Math.min(ex, ez), rx = ex - m, rz = ez - m
  return [1, -1].flatMap(s => [
    { poly: [[-s * ex, s * ez], [s * ex, s * ez], [s * rx, s * rz], ...(rx > 1e-6 ? [[-s * rx, s * rz]] : [])] as P2[], along: x },
    { poly: [[s * ex, s * ez], [s * ex, -s * ez], [s * rx, -s * rz], ...(rz > 1e-6 ? [[s * rx, s * rz]] : [])] as P2[], along: z },
  ])
}
/** Unde stau grinzile care leagă pereții lungi, la cel mult 2,6 m una de alta. */
const ties = (hx: number) => { const n = Math.ceil((2 * hx) / 2.6); return Array.from({ length: n - 1 }, (_, i) => -hx + (2 * hx * (i + 1)) / n) }

function roof(k: Kit, p: HouseParams, g: { ox: number; oz: number; over: number; overX: number; /** unde se termină acoperișul spre vest */ west: number; /** acoperă un balcon */ porch: boolean; base: number; tan: number; roofY: (x: number, z: number) => number; /** cât iese piatra din colțul de est */ face: number }) {
  const { ox, oz, over, base, tan, roofY } = g, v = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z), rh = RAFTER, metal = metalRoof(p), cos = Math.cos(Math.atan(tan))
  if (p.roof === 'terasa') {
    const y = base + 0.18
    k.box('acoperis', 'membrane', [-ox + 0.2, y, -oz + 0.2], [ox - 0.2, y + 0.02, oz - 0.2]); k.box('acoperis', 'xps', [-ox + 0.2, y + 0.02, -oz + 0.2], [ox - 0.2, y + 0.24, oz - 0.2])
    k.box('acoperis', 'membrane', [-ox + 0.2, y + 0.24, -oz + 0.2], [ox - 0.2, y + 0.26, oz - 0.2]); k.box('acoperis', 'gravel', [-ox + 0.22, y + 0.26, -oz + 0.22], [ox - 0.22, y + 0.32, oz - 0.22])
    const t = 0.24, h = y + 0.62
    for (const s of [-1, 1]) { k.box('acoperis', 'facade', [-ox, base, s * (oz - t)], [ox, h, s * oz]); k.box('acoperis', 'facade', [s * (ox - t), base, -oz + t], [s * ox, h, oz - t]); k.box('acoperis', 'steel', [-ox - 0.02, h, s * (oz - t - 0.02)], [ox + 0.02, h + 0.03, s * (oz + 0.02)]); k.box('acoperis', 'steel', [s * (ox - t - 0.02), h, -oz + t], [s * (ox + 0.02), h + 0.03, oz - t]) }
    return
  }
  const ex = ox + g.overX, ez = oz + over, xAxis = v(1, 0, 0), eave = base - over * tan
  // spre vest: lungit peste balcon sau, la patru ape, tăiat la perete
  const wx = g.west, trim = (q: P2[]) => (wx < ex ? clipWest(q, -wx) : q.map(([x, z]): P2 => [Math.abs(x + ex) < 1e-6 ? -wx : x, z]))
  const faces = panes(p.roof, ex, ez).map(f => ({ poly: trim(f.poly).map(([x, z]) => v(x, roofY(x, z), z)), along: f.along }))
  // coama la patru ape merge pe latura lungă a casei
  const rx = Math.max(0, ox - oz), rz = Math.max(0, oz - ox), top = base + (p.roof === 'patru-ape' ? Math.min(ox, oz) : oz) * tan

  const lift = (f: { poly: THREE.Vector3[]; along: THREE.Vector3 }, d: number) => {
    const n = v(0, 0, 0).crossVectors(f.poly[1].clone().sub(f.poly[0]), f.poly[2].clone().sub(f.poly[0])).normalize(); if (n.y < 0) n.negate()
    return f.poly.map(q => q.clone().addScaledVector(n, d))
  }
  for (const f of faces) {
    k.slab('acoperis', 'wood', lift(f, rh), 0.02, f.along); k.slab('acoperis', 'membrane', lift(f, rh + 0.02), 0.01, f.along); 
    const sheet = lift(f, rh + 0.07)
    // tabla urcă până la coamă, unde cele două fețe se întâlnesc
    if (metal && p.roof === 'doua-ape') for (const q of sheet.slice(2)) q.set(q.x, base + oz * tan + (rh + 0.07) / cos, 0)
    k.slab('acoperis', 'roofing', sheet, COVER - rh - 0.07, f.along)
    if (metal) ribs(k, lift(f, COVER), f.along, f.along.x ? [ex, wx] : [ez, ez])
  }
  if (metal && p.roof === 'doua-ape') {
    // un punct de pe fața `s`, la `d` peste căpriori și la `z` metri de coamă
    const on = (x: number, s: number, d: number, z: number) => v(x, base + (oz - z) * tan + d / cos, s * z)
    for (const s of [-1, 1]) {
      k.slab('acoperis', 'roofing', [on(-wx - 0.02, s, COVER, 0.16), on(ex + 0.02, s, COVER, 0.16), on(ex + 0.02, s, COVER, 0), on(-wx - 0.02, s, COVER, 0)], SEAM_H + 0.006, xAxis)
      // marginea dinspre fronton
      const m = 0.23, z = ez + m * Math.sin(Math.atan(tan))
      for (const x of [-wx - 0.01, ex + 0.01]) k.beam('acoperis', 'roofing', on(x, s, m, z).toArray(), on(x, s, m, 0).toArray(), 0.02, 0.14)
    }
  }
  if (p.roof === 'patru-ape') {
    const r = top + 0.3, e = eave + 0.3
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) k.beam('acoperis', metal ? 'roofing' : 'membrane', sx < 0 && wx < ex ? [-wx, base - (wx - ox) * tan + 0.3, sz * (oz + wx - ox)] : [sx * ex, e, sz * ez], [sx * rx, r, sz * rz], 0.3, 0.07)
  }
  // căpriori
  const y = (x: number, z: number) => { const s = p.roof === 'o-apa' ? base + (z + oz) * tan : roofY(x, z); return s + rh / 2 / Math.cos(Math.atan(tan)) }
  const line = (pts: [number, number][]) => { for (let i = 1; i < pts.length; i++) k.beam('acoperis', 'wood', [pts[i - 1][0], y(...pts[i - 1]), pts[i - 1][1]], [pts[i][0], y(...pts[i]), pts[i][1]], 0.08, rh) }
  const nR = Math.round((2 * ox) / 0.85)
  for (let i = 0; i <= nR; i++) {
    const x = -ox + 0.05 + ((2 * ox - 0.1) * i) / nR
    if (p.roof === 'o-apa') { line([[x, -oz - over + 0.05], [x, oz + over - 0.05]]); continue }
    const end = p.roof === 'patru-ape' ? Math.max(0, oz - Math.max(0, ox - Math.abs(x))) : 0
    for (const s of [-1, 1]) line([[x, s * (oz + over - 0.05)], [x, s * end]])
  }
  if (p.roof === 'patru-ape') for (const sx of [-1, 1]) for (let z = -oz + 0.6; z < oz - 0.3; z += 0.85) line([[sx < 0 ? 0.05 - Math.min(wx, ox + over) : ox + over - 0.05, z], [sx * Math.max(0, ox - (oz - Math.abs(z))), z]])
  if (p.roof !== 'o-apa') {
    const hip = p.roof === 'patru-ape', along = (d: number, x: number, y: number): [V3, V3] => (hip && rz ? [[0, y, -rz - d], [0, y, rz + d]] : [[-x - d - (!hip && x > ox ? wx - ex : 0), y, 0], [x + d, y, 0]])
    k.beam('acoperis', 'wood', ...along(hip && !rx && !rz ? 0.1 : 0, hip ? rx : ox - 0.03, top - 0.02), 0.14, 0.2)
    if (!metal) k.beam('acoperis', 'steel', ...along(hip && !rx && !rz ? 0.1 : 0, hip ? rx : ex + LIP, top + 0.31), 0.26, 0.05)
    // la patru ape, coama acoperă toată deschiderea dintre fețe
    else if (hip) k.beam('acoperis', 'roofing', ...along(hip && !rx && !rz ? 0.1 : 0, rx, top + COVER * cos + 0.01), 2 * COVER * Math.sin(Math.atan(tan)) + 0.12, 0.06)
  }
  // sub streașină: scândură de lemn pe fața de jos a căpriorilor, apoi pazia care le închide capetele
  const soffit = (q: P2[]) => { const w = trim(q); if (w.length > 2) k.slab('acoperis', 'lining', w.map(([x, z]) => v(x, roofY(x, z) - BOARD / cos, z)), BOARD, q[0][1] === q[1][1] ? xAxis : v(0, 0, 1)) }
  const fascia = (ring: P2[]) => {
    for (let i = 1; i < ring.length; i++) {
      const [a, b] = [ring[i - 1], ring[i]], at = ([x, z]: P2, d: number) => v(x, roofY(x, z) + d / cos, z)
      k.slab('acoperis', 'lining', [at(a, -0.035), at(b, -0.035), at(b, rh - 0.004), at(a, rh - 0.004)], 0.025, v(b[0] - a[0], 0, b[1] - a[1]).normalize())
    }
  }
  const ix = ox - 0.01, iz = oz - 0.01, E = 0.02
  if (metalWalls(p)) {
    // jgheabul stă ascuns la îndoitura dintre acoperiș și perete, deci lemn se vede doar deasupra balconului
    const c = ox + CLAD + 0.03
    if (g.porch) { for (const s of [-1, 1]) soffit([[-ix, 0], [E - wx, 0], [E - wx, s * (ez - E)], [-ix, s * (ez - E)]]); fascia([[-c, ez], [-wx, ez], [-wx, 0], [-wx, -ez], [-c, -ez]]) }
    return
  }
  for (const s of [-1, 1]) {
    const x = p.roof === 'patru-ape' ? ix : ex
    soffit([[-ex, s * (ez - E)], [ex, s * (ez - E)], [x, s * iz], [-x, s * iz]])
    if (p.roof === 'patru-ape') soffit([[s * (ex - E), -ez], [s * (ex - E), ez], [s * ix, iz], [s * ix, -iz]])
    else for (const [a, b] of p.roof === 'o-apa' ? [[-iz, iz]] : [[-iz, 0], [0, iz]]) soffit([[s * ix, a], [s < 0 ? E - wx : ex - E, a], [s < 0 ? E - wx : ex - E, b], [s * ix, b]])
  }
  // unde streașina de vest e tăiată, marginea urcă până la muchia dintre fețe, apoi merge drept
  const gable = p.roof === 'doua-ape', kink = oz + wx - ox, turn: P2[] = gable ? [[-wx, 0]] : wx < ex ? [[-wx, kink], [-wx, -kink]] : []
  fascia([[ex, ez], [-wx, ez], ...turn, [-wx, -ez], [ex, -ez], ...(gable ? [[ex, 0]] as P2[] : []), [ex, ez]])
  const gutter: Mat = metal ? 'roofing' : 'steel'
  for (const s of p.roof === 'o-apa' ? [-1] : [-1, 1]) { k.run('acoperis', gutter, [[-wx, eave + 0.1, s * (ez + 0.07)], [ex, eave + 0.1, s * (ez + 0.07)]], 0.065); for (const sx of [-1, 1]) k.run('acoperis', gutter, [[sx * (ox - 0.25), eave + 0.06, s * (ez + 0.07)], [sx * (ox - 0.25), eave - 0.1, s * (ez + 0.07)], [sx * (ox - 0.25), eave - 0.15 - 0.3 * over, s * (oz + 0.09 + (sx > 0 ? g.face : 0))], [sx * (ox - 0.25), GROUND + 0.1, s * (oz + 0.09 + (sx > 0 ? g.face : 0))]], 0.045) }
}

/** Camera are peretele de vest din sticlă sau o ușă spre balcon, deci lângă el nu stau patul și prizele. */
const glazed = (plan: Plan, r: Room) => plan.balcony?.room === r.id || plan.outer.some(o => o.openings.some(g => g.kind === 'gable' && g.room === r.id))

type Ceiling = (level: number, x: number, z: number) => number
function systems(k: Kit, p: HouseParams, plan: Plan, X: (n: number) => number, Z: (n: number) => number, ceiling: Ceiling) {
  const tech = plan.rooms.find(r => r.kind === 'tehnic' && r.level === 0)!, y = (r: Room) => r.level * STOREY
  const tx = X(tech.x1) - 0.12, tz = Z(tech.z0) + 0.9
  // --- electric ---
  k.box('electric', 'device', [tx - 0.02, 1.35, tz - 0.3], [tx + 0.1, 2.05, tz + 0.3])
  for (const r of plan.rooms) {
    const cy = y(r) + CLEAR - 0.12, x0 = X(r.x0) + 0.12, x1 = X(r.x1) - 0.12, z0 = Z(r.z0) + 0.12, z1 = Z(r.z1) - 0.12, mx = (x0 + x1) / 2, mz = (z0 + z1) / 2, r0 = 0.013
    // sub tavanul înclinat, cablul lămpii urcă pe el, apoi lampa atârnă la înălțimea obișnuită
    const up = (z: number) => Math.max(cy, ceiling(r.level, mx, z) - 0.12)
    k.run('electric', 'wire', [[tx, 2.05, tz], [tx, cy, tz], [tx, cy, z1], [mx, cy, z1], [mx, up(z1), z1], [mx, up(mz), mz], [mx, cy, mz]], r0)
    k.cyl('electric', 'accent', mx, cy - 0.16, mz, 0.09, 0.05)
    const drops: V3[] = [[x0, 0.35, mz], [x1, 0.35, mz], [x0 + 0.4, 1.1, z1]]
    if (r.kind === 'living') drops.push([x0, 0.35, z0 + 0.5], [mx, 0.35, z0]); if (r.kind === 'bucatarie') drops.push([x1, 1.1, z0 + 0.6], [x1, 1.1, z1 - 0.8]); if (r.kind === 'dormitor') drops.push([x0, 0.6, z0 + 0.5])
    // pe sticlă nu se pun prize: trec pe peretele de alături
    if (glazed(plan, r)) drops.splice(0, Infinity, ...drops.filter(d => d[0] !== x0), [x0 + 0.4, 0.35, z1])
    for (const d of drops) { k.run('electric', 'wire', [[mx, cy, z1], [d[0], cy, z1], [d[0], cy, d[2]], [d[0], y(r) + d[1], d[2]]], r0); k.put('electric', 'device', d[0], y(r) + d[1] - 0.045, d[2], 0.09, 0.09, 0.09) }
  }
  // --- sanitare: un distribuitor în camera tehnică ---
  const wet = plan.rooms.filter(r => ['baie', 'bucatarie', 'tehnic'].includes(r.kind)), hz = plan.depth / 2, hx = plan.width / 2
  const mx = X(tech.x0) + 0.35, mz = Z(tech.z0) + 0.2
  k.run('sanitare', 'cold', [[mx, -0.9, -hz - 3.4], [mx, -0.9, mz], [mx, 0.9, mz]], 0.03); k.put('sanitare', 'device', mx, 0.7, mz, 0.4, 0.14, 0.12)
  for (const r of wet) {
    const tx2 = X(r.x0) + (r.x1 - r.x0) * 0.72, tz2 = r.kind === 'bucatarie' ? Z(r.z0) + 0.3 : Z(r.z0) + 0.25, fy = y(r) - 0.06
    ;[['cold', 0], ['hot', 0.09]].forEach(([m, o]) => { const e = o as number; k.run('sanitare', m as Mat, [[mx + e, 0.75, mz], [mx + e, fy, mz + 0.05 + e], [mx + e, fy, tz2 + 0.35 + e], [tx2 + e, fy, tz2 + 0.35 + e], [tx2 + e, y(r) + 0.55, tz2 + 0.02]], 0.017) })
    const dx = tx2 - 0.3, main = -0.75
    k.run('sanitare', 'drain', [[dx, y(r) + 0.2, tz2], [dx, r.level ? y(r) - 0.16 : -0.3, tz2], ...(r.level ? [[dx, y(r) - 0.2, -hz + 0.2], [dx, -0.5, -hz + 0.2]] as V3[] : []), [dx, main + 0.1, -hz + 0.2], [dx, main, -hz - 1.4]], 0.05)
  }
  k.run('sanitare', 'drain', [[-hx, -0.72, -hz - 1.4], [hx + 1.5, -0.98, -hz - 1.4]], 0.07)
  const col = plan.rooms.filter(r => r.kind === 'baie').at(-1)!, vx = X(col.x0) + (col.x1 - col.x0) * 0.72 - 0.3
  k.run('sanitare', 'drain', [[vx, y(col) - 0.2, -hz + 0.2], [vx, plan.levels * STOREY + 0.2, -hz + 0.2]], 0.05)

  // --- încălzire ---
  const lift = 0.02
  for (const r of plan.rooms) {
    const x0 = X(r.x0) + 0.22, x1 = X(r.x1) - 0.22, z0 = Z(r.z0) + 0.22, z1 = Z(r.z1) - 0.22, fy = y(r) - 0.03
    const st = plan.stair && r.kind === 'hol' && r.level === 1 ? plan.stair : undefined
    if (p.floorHeating) {
      const pts: V3[] = [], step = 0.24, n = Math.floor((z1 - (st ? z0 + st.depth : z0)) / step), zs = st ? z0 + st.depth : z0
      for (let i = 0; i <= n; i++) { const zz = zs + i * step; pts.push(...(i % 2 ? [[x1, fy, zz], [x0, fy, zz]] : [[x0, fy, zz], [x1, fy, zz]]) as V3[]) }
      k.run('incalzire', 'heat', pts, 0.016)
    } else {
      const o = plan.outer.filter(o => o.level === r.level).flatMap(o => o.openings.map(g => ({ g, s: o.side }))).find(q => q.g.room === r.id && q.g.kind !== 'door')
      const c = o ? o.g.at + o.g.width / 2 : 0, w = 1.1, h = o && o.g.sill < 0.7 ? 0.22 : 0.6
      const at: V3 = !o ? [x0, y(r) + 0.15, (z0 + z1) / 2] : o.s === 'sud' ? [X(c), y(r) + 0.12, hz - 0.12] : o.s === 'nord' ? [X(c), y(r) + 0.12, -hz + 0.12] : o.s === 'est' ? [hx - 0.12, y(r) + 0.12, Z(c)] : [-hx + 0.12, y(r) + 0.12, Z(c)]
      const side = !o || o.s === 'est' || o.s === 'vest'
      k.put('incalzire', 'device', at[0], at[1], at[2], side ? 0.1 : w, h, side ? w : 0.1)
      for (const [m, e] of [['hot', 0], ['cold', 0.07]] as [Mat, number][]) k.run('incalzire', m, [[tx - 0.3 - e, 0.9, Z(tech.z0) + 1.8], [tx - 0.3 - e, fy - lift, Z(tech.z0) + 1.8], [tx - 0.3 - e, fy - lift, at[2] + e], [at[0] + e, fy - lift, at[2] + e], [at[0] + e, at[1] + 0.05, at[2]]], 0.014)
    }
  }
  const bx = X(tech.x1) - 0.45, bz = Z(tech.z1) - 0.55
  k.cyl('incalzire', 'device', bx, 0, bz, 0.3, 1.75); k.cyl('incalzire', 'steel', bx, 1.75, bz, 0.3, 0.05, 0.22)
  if (p.heating === 'pompa') {
    const ex = X(tech.x0) + 0.6, ez = -hz - 1.75
    k.put('incalzire', 'device', ex, GROUND + 0.12, ez, 1.1, 0.95, 0.42); k.put('incalzire', 'concrete', ex, GROUND, ez, 1.3, 0.12, 0.6)
    k.add('incalzire', 'steel', new THREE.TorusGeometry(0.33, 0.02, 8, 32).translate(ex - 0.14, GROUND + 0.6, ez - 0.22)); for (let i = 1; i < 4; i++) k.add('incalzire', 'steel', new THREE.TorusGeometry(0.08 * i, 0.007, 6, 28).translate(ex - 0.14, GROUND + 0.6, ez - 0.22))
    for (const [m, e] of [['hot', 0], ['cold', 0.12]] as [Mat, number][]) k.run('incalzire', m, [[ex + 0.3 + e, GROUND + 0.3, ez + 0.2], [ex + 0.3 + e, -0.6, ez + 0.4], [ex + 0.3 + e, -0.6, bz - e], [bx - 0.1 + e, -0.6, bz - e], [bx - 0.1 + e, 0.1, bz - e]], 0.028)
  } else if (p.heating === 'gaz') k.put('incalzire', 'device', X(tech.x0) + 0.35, 1.3, Z(tech.z1) - 0.6, 0.36, 0.72, 0.44)
  else if (p.heating === 'peleti') { k.put('incalzire', 'steel', X(tech.x0) + 0.45, 0, Z(tech.z1) - 0.7, 0.6, 1.25, 0.6); k.run('incalzire', 'steel', [[X(tech.x0) + 0.45, 1.25, Z(tech.z1) - 0.7], [X(tech.x0) + 0.45, plan.levels * STOREY + 1.4, Z(tech.z1) - 0.7]], 0.09) }

  // --- ventilație ---
  if (p.ventilation) {
    const ux = (X(tech.x0) + X(tech.x1)) / 2, uz = Z(tech.z0) + 1.3
    k.put('ventilatie', 'device', ux, 2.0, uz, 0.8, 0.5, 0.55)
    for (const r of plan.rooms) {
      const supply = ['living', 'dormitor', 'birou'].includes(r.kind); if (!supply && !['baie', 'bucatarie'].includes(r.kind)) continue
      const cy = y(r) + CLEAR - (supply ? 0.24 : 0.4), mx2 = (X(r.x0) + X(r.x1)) / 2 + 0.6, mz2 = (Z(r.z0) + Z(r.z1)) / 2, o = supply ? -0.2 : 0.2, m: Mat = supply ? 'air-in' : 'air-out'
      k.run('ventilatie', m, [[ux + o, 2.4, uz], [ux + o, cy, uz], [ux + o, cy, mz2], [mx2, cy, mz2]], 0.06); k.cyl('ventilatie', m, mx2, cy - 0.12, mz2, 0.11, 0.12, 0.07)
    }
    for (const [o, m] of [[-0.2, 'air-in'], [0.2, 'air-out']] as [number, Mat][]) k.run('ventilatie', m, [[ux + o, 2.25, uz], [ux + o, 2.25, -hz - 0.6]], 0.08)
  }
}

function furnish(k: Kit, r: Room, plan: Plan, X: (n: number) => number, Z: (n: number) => number, ceiling: Ceiling) {
  const y = r.level * STOREY, x0 = X(r.x0) + 0.1, x1 = X(r.x1) - 0.1, z0 = Z(r.z0) + 0.1, z1 = Z(r.z1) - 0.1, w = x1 - x0, d = z1 - z0, L: HouseLayer = 'mobilier'
  const plant = (x: number, z: number, s = 1) => { k.cyl(L, 'ceramic', x, y, z, 0.13 * s, 0.32 * s, 0.17 * s); for (let i = 0; i < 9; i++) { const a = i * 2.4, q = 0.16 * s + (i % 3) * 0.05; k.add(L, 'grass', new THREE.SphereGeometry(0.17 * s, 8, 6).scale(1, 1.5, 0.45).rotateY(a).translate(x + Math.cos(a) * q, y + (0.6 + (i % 4) * 0.17) * s, z + Math.sin(a) * q)) } }
  const door = plan.inner.find(w => w.opening?.room === r.id)
  if (r.kind === 'living') {
    const cx = x0 + Math.min(w * 0.36, 2.4), cz = z0 + d * 0.5
    k.put(L, 'fabric2', cx + 0.3, y, cz, 2.9, 0.015, 2.1)
    k.put(L, 'fabric', cx - 0.75, y + 0.12, cz, 0.95, 0.3, 2.3); k.put(L, 'fabric', cx - 1.1, y + 0.3, cz, 0.24, 0.45, 2.3); for (const s of [-1, 1]) k.put(L, 'fabric', cx - 0.75, y + 0.12, cz + s * 1.08, 0.95, 0.45, 0.18)
    for (const s of [-0.65, 0.65]) k.put(L, 'accent', cx - 0.85, y + 0.44, cz + s, 0.14, 0.36, 0.4, 0.1)
    k.cyl(L, 'joinery', cx + 0.4, y + 0.3, cz, 0.42, 0.045); k.cyl(L, 'steel', cx + 0.4, y, cz, 0.04, 0.3); k.cyl(L, 'ceramic', cx + 0.4, y + 0.345, cz + 0.1, 0.05, 0.16, 0.035)
    k.put(L, 'fabric', cx + 1.3, y + 0.15, cz + 0.75, 0.7, 0.26, 0.7, -0.5); k.put(L, 'fabric', cx + 1.55, y + 0.35, cz + 0.9, 0.7, 0.4, 0.14, -0.5 + Math.PI / 2 - 0.3)
    k.put(L, 'joinery', Math.min(cx + 1.4, x1 - 1.2), y + 0.12, z0 + 0.22, 1.8, 0.4, 0.4)
    k.cyl(L, 'steel', x0 + 0.35, y, z1 - 0.5, 0.012, 1.55); k.cyl(L, 'ceramic', x0 + 0.35, y + 1.5, z1 - 0.5, 0.2, 0.25, 0.12); plant(x1 - 0.4, z0 + 0.45, 1.15)
  } else if (r.kind === 'bucatarie') {
    const north = plan.levels === 2
    // blat pe peretele de nord, turn la capăt, insulă sau masă
    k.put(L, 'joinery', (x0 + x1) / 2, y + 0.08, z0 + 0.3, w - 0.1, 0.78, 0.6); k.put(L, 'worktop', (x0 + x1) / 2, y + 0.86, z0 + 0.31, w - 0.08, 0.035, 0.63)
    k.put(L, 'joinery', (x0 + x1) / 2 - 0.4, y + 1.5, z0 + 0.18, w - 0.95, 0.75, 0.36); k.put(L, 'joinery', x1 - 0.35, y + 0.05, z0 + 0.31, 0.61, 2.2, 0.62)
    k.put(L, 'steel', x0 + 0.8, y + 0.9, z0 + 0.3, 0.5, 0.012, 0.4); k.put(L, 'membrane', x0 + 1.9, y + 0.897, z0 + 0.3, 0.6, 0.012, 0.5)
    const tz = z0 + Math.min(d - 0.9, north ? 2.6 : 2.1), tx = (x0 + x1) / 2, tl = Math.min(1.8, w - 1.4)
    k.put(L, 'joinery', tx, y + 0.71, tz, tl, 0.04, 0.88); for (const a of [-1, 1]) for (const b of [-1, 1]) k.put(L, 'joinery', tx + a * (tl / 2 - 0.08), y, tz + b * 0.36, 0.05, 0.71, 0.05)
    for (const a of tl > 1.3 ? [-0.45, 0.45] : [0]) for (const b of [-1, 1]) { k.put(L, 'fabric', tx + a, y + 0.43, tz + b * 0.62, 0.42, 0.05, 0.42); k.put(L, 'fabric', tx + a, y + 0.48, tz + b * 0.82, 0.42, 0.36, 0.04); for (const q of [-1, 1]) for (const e of [-1, 1]) k.put(L, 'steel', tx + a + q * 0.18, y, tz + b * 0.62 + e * 0.18, 0.02, 0.43, 0.02) }
    for (const a of [-0.35, 0.35]) { k.run(L, 'steel', [[tx + a, y + 1.75, tz], [tx + a, ceiling(r.level, tx + a, tz), tz]], 0.005); k.cyl(L, 'accent', tx + a, y + 1.55, tz, 0.16, 0.2, 0.05) }
  } else if (r.kind === 'dormitor') {
    const big = w * d > 12, bw = big ? 1.65 : 1.25, south = r.z1 >= plan.depth - 1e-6, glass = glazed(plan, r), dir = r.x1 >= plan.width - 1e-6 || glass ? 1 : -1 // patul nu stă cu tăblia în sticlă
    const hx = dir > 0 ? x1 : x0, bz = z0 + d * (south ? 0.56 : glass ? 0.42 : 0.5), bx = hx - dir * 1.1
    k.put(L, 'joinery', bx, y + 0.08, bz, 2.1, 0.2, bw + 0.1); k.put(L, 'joinery', hx - dir * 0.05, y + 0.08, bz, 0.07, 0.95, bw + 0.5); k.put(L, 'ceramic', bx, y + 0.28, bz, 2, 0.2, bw)
    k.put(L, 'fabric', bx - dir * 0.35, y + 0.47, bz, 1.35, 0.05, bw + 0.08); k.put(L, 'accent', bx - dir * 0.75, y + 0.52, bz, 0.5, 0.02, bw + 0.09)
    for (const s of big ? [-0.4, 0.4] : [0]) k.put(L, 'ceramic', hx - dir * 0.38, y + 0.48, bz + s, 0.4, 0.12, 0.62)
    for (const s of glass && !south ? [1] : [-1, 1]) if (bz + s * (bw / 2 + 0.3) > z0 + 0.2 && bz + s * (bw / 2 + 0.3) < z1 - 0.2) { k.put(L, 'joinery', hx - dir * 0.25, y + 0.15, bz + s * (bw / 2 + 0.3), 0.4, 0.3, 0.4); k.cyl(L, 'accent', hx - dir * 0.25, y + 0.45, bz + s * (bw / 2 + 0.3), 0.07, 0.22, 0.1) }
    k.put(L, 'fabric2', bx - dir * 0.6, y, bz, 1.9, 0.015, bw + 1)
    const wl = Math.min(1.8, w * 0.42), dx = door?.axis === 'x' && door.opening && door.opening.at + door.opening.width / 2 > (r.x0 + r.x1) / 2 ? x0 + wl / 2 + 0.05 : x1 - wl / 2 - 0.05
    k.put(L, 'joinery', dx, y, z0 + 0.32, wl, 2.35, 0.6)
  } else if (r.kind === 'birou') {
    k.put(L, 'joinery', (x0 + x1) / 2, y + 0.71, z0 + 0.5, 1.6, 0.035, 0.75); for (const s of [-1, 1]) k.put(L, 'joinery', (x0 + x1) / 2 + s * 0.76, y, z0 + 0.5, 0.04, 0.71, 0.7)
    k.put(L, 'membrane', (x0 + x1) / 2, y + 0.85, z0 + 0.3, 0.75, 0.42, 0.03); k.put(L, 'fabric', (x0 + x1) / 2, y + 0.42, z0 + 1.2, 0.5, 0.08, 0.5); k.put(L, 'fabric', (x0 + x1) / 2, y + 0.55, z0 + 1.44, 0.48, 0.55, 0.06); k.cyl(L, 'steel', (x0 + x1) / 2, y, z0 + 1.2, 0.25, 0.42, 0.03)
    k.put(L, 'joinery', x0 + 0.17, y, z1 - 1, 0.32, 2, 1.4); plant(x1 - 0.3, z1 - 0.4)
  } else if (r.kind === 'baie') {
    const along = d > 2.6
    k.put(L, 'joinery', x0 + (w * 0.72 - 0.05), y + 0.5, z0 + 0.25, Math.min(0.9, w * 0.5), 0.32, 0.46); k.cyl(L, 'ceramic', x0 + (w * 0.72 - 0.05), y + 0.82, z0 + 0.25, 0.17, 0.12, 0.21)
    k.put(L, 'pane', x0 + (w * 0.72 - 0.05), y + 1.1, z0 + 0.02, 0.6, 0.9, 0.02)
    k.put(L, 'ceramic', x0 + 0.36, y + 0.35, z0 + 0.3, 0.36, 0.08, 0.5); k.put(L, 'ceramic', x0 + 0.36, y + 0.18, z0 + 0.22, 0.28, 0.18, 0.32); k.put(L, 'ceramic', x0 + 0.36, y, z0 + 0.06, 0.58, 1.1, 0.12)
    if (along) { k.put(L, 'ceramic', x0 + 0.45, y, z0 + 1.75, 0.88, 0.05, 1.2); k.put(L, 'pane', x0 + 0.9, y + 0.05, z0 + 1.65, 0.012, 1.95, 1); k.run(L, 'steel', [[x0 + 0.03, y + 0.9, z0 + 1.75], [x0 + 0.03, y + 2.1, z0 + 1.75], [x0 + 0.4, y + 2.1, z0 + 1.75]], 0.012); k.cyl(L, 'steel', x0 + 0.4, y + 2.07, z0 + 1.75, 0.12, 0.015) }
  } else if (r.kind === 'tehnic' && r.level === 0) { k.put(L, 'ceramic', x0 + 0.35, y, z1 - 0.4 - (d > 3 ? 1 : 0.82), 0.6, 0.85, 0.6) }
  else if (r.kind === 'hol' && r.level === 0 && w < 6) { if (!plan.stair) k.put(L, 'joinery', x0 + 0.2, y, z0 + d * 0.5, 0.32, 1.9, Math.min(1.2, d - 1)) }
  else if (r.name === 'Dressing') { const g = glazed(plan, r); k.put(L, 'joinery', g ? x1 - 0.32 : x0 + 0.32, y, z0 + d * (g ? 0.36 : 0.4), 0.6, 2.3, d * (g ? 0.62 : 0.7)) }
}

function garden(k: Kit, p: HouseParams, gx: number, gz: number, ox: number, oz: number) {
  const r = mulberry(p.seed + 11), L: HouseLayer = 'finisaje'
  const tree = (x: number, z: number, s: number) => {
    k.cyl(L, 'wood', x, GROUND, z, 0.07 * s, 1.3 * s, 0.045 * s)
    for (let i = 0; i < 16; i++) { const a = i * 2.4, q = (0.15 + r() * 0.55) * s; k.add(L, 'leaf', new THREE.IcosahedronGeometry((0.34 + r() * 0.24) * s, 1).translate(x + Math.cos(a) * q, GROUND + (1.35 + r() * 1.5) * s, z + Math.sin(a) * q)) }
  }
  tree(-gx + 1.3, -gz + 1.6, 1.5); tree(-gx + 1.5, gz - 1.5, 1.05); if (p.annex !== 'garaj') { tree(gx - 1.4, -gz + 2.4, 1.25); tree(gx - 1.6, gz - 2.2, 0.85) }
  for (let i = 0; i < 9; i++) k.add(L, 'leaf', new THREE.IcosahedronGeometry(0.24 + r() * 0.16, 1).translate(ox * 0.35 + i * 0.42, GROUND + 0.16, oz + 3.9 + r() * 0.2))
  if (!p.terrace) for (let i = 0; i < 4; i++) k.put(L, 'stone', ox * 0.62, GROUND, oz + 1.2 + i * 0.75, 1.1, 0.035, 0.5)
}

function annex(k: Kit, p: HouseParams, g: { ox: number; oz: number; hx: number; hz: number; T: number; over: number; clad: number }) {
  const { ox, oz } = g
  if (p.annex === 'garaj') {
    const skin: Mat = p.stone ? 'fieldstone' : 'facade'
    const x0 = ox, x1 = ox + 3.9, z0 = -oz + 0.6, z1 = z0 + 6.2, h = 2.55
    k.box('fundatie', 'concrete', [x0 - 0.02, GROUND - 0.05, z0], [x1, GROUND + 0.1, z1])
    k.box('pereti', skin, [x0, GROUND + 0.1, z0], [x1, h, z0 + 0.2]); k.box('pereti', skin, [x1 - 0.2, GROUND + 0.1, z0 + 0.2], [x1, h, z1])
    k.box('pereti', skin, [x0, GROUND + 0.1, z1 - 0.2], [x0 + 0.45, h, z1]); k.box('pereti', skin, [x1 - 0.65, GROUND + 0.1, z1 - 0.2], [x1 - 0.2, h, z1]); k.box('pereti', skin, [x0 + 0.45, 2.05, z1 - 0.2], [x1 - 0.65, h, z1])
    for (let i = 0; i < 5; i++) k.box('ferestre', 'frame', [x0 + 0.46, GROUND + 0.12 + i * 0.456, z1 - 0.12], [x1 - 0.66, GROUND + 0.56 + i * 0.456, z1 - 0.07])
    k.piece = k.at('pereti') + 1 // stă imediat peste zidurile garajului, nu sus, cu acoperișul casei
    k.box('acoperis', 'membrane', [x0, h, z0 - 0.05], [x1 + 0.05, h + 0.14, z1 + 0.05]); k.box('acoperis', 'steel', [x0, h + 0.14, z0 - 0.08], [x1 + 0.08, h + 0.17, z1 + 0.08])
    k.piece = null
    k.box('finisaje', 'stone', [x0 + 0.2, GROUND, z1], [x1 - 0.4, GROUND + 0.04, oz + 4.6])
  }
  if (p.annex === 'pergola') {
    const w = pergolaLength(p), x0 = -g.hx + 0.2, x1 = x0 + w, z0 = oz, z1 = oz + 3.1, h = 2.62
    // la parter, streașina coboară până în dreptul pergolei: atunci ea stă separat, dincolo de jgheab, pe stâlpii ei
    k.piece = k.at('pereti') // în casa desfăcută urcă întreagă, fără podea
    const free = p.floors === 1 && (p.roof === 'doua-ape' || p.roof === 'patru-ape'), zb = free ? oz + Math.max(g.over, g.clad) + 0.3 : z0 + (g.clad ? g.clad + SEAM_H : 0), zs = zb + (free ? 0.12 : 0.08)
    if (!p.terrace) { k.piece = null; k.box('finisaje', 'deck', [x0 - 0.1, GROUND, z0], [x1 + 0.1, -0.03, z1 + 0.2]); k.piece = k.at('pereti') }
    for (const x of [x0 + 0.08, (x0 + x1) / 2, x1 - 0.08]) { k.put('finisaje', 'frame', x, -0.03, z1 - 0.08, 0.1, h, 0.1); if (free) k.put('finisaje', 'frame', x, -0.03, zb + 0.06, 0.1, h, 0.1) }
    k.box('finisaje', 'frame', [x0, h - 0.03, z1 - 0.14], [x1, h + 0.13, z1 - 0.02]); k.box('finisaje', 'frame', [x0, h - 0.03, zb], [x1, h + 0.13, zs]); for (const x of [x0, x1 - 0.1]) k.box('finisaje', 'frame', [x, h - 0.03, zs], [x + 0.1, h + 0.13, z1 - 0.14])
    for (let x = x0 + 0.25; x < x1 - 0.15; x += 0.24) k.box('finisaje', 'deck', [x, h, zs], [x + 0.045, h + 0.12, z1 - 0.14])
    k.piece = null
    k.put('mobilier', 'fabric', x0 + 1.4, 0.1, z0 + 1.7, 1.9, 0.3, 0.75); k.put('mobilier', 'fabric', x0 + 1.4, 0.35, z0 + 1.4, 1.9, 0.35, 0.16); k.put('mobilier', 'joinery', x0 + 1.5, 0.2, z0 + 2.55, 0.9, 0.04, 0.5); k.put('mobilier', 'joinery', x0 + 1.5, -0.03, z0 + 2.55, 0.6, 0.23, 0.3)
  }
}

/** Terasa: exact cât fațada de sud, cu o treaptă spre grădină. */
function terrace(k: Kit, ox: number, oz: number, depth: number) {
  const z1 = oz + depth, top = -0.03, board = 0.03
  k.box('finisaje', 'concrete', [-ox + 0.02, GROUND, oz], [ox - 0.02, top - board, z1 - 0.02]); k.box('finisaje', 'deck', [-ox, top - board, oz], [ox, top, z1])
  k.box('finisaje', 'concrete', [-ox * 0.6, GROUND, z1 - 0.02], [0, GROUND + 0.13, z1 + 0.33]); k.box('finisaje', 'deck', [-ox * 0.6 - 0.02, GROUND + 0.13, z1 - 0.02], [0.02, GROUND + 0.16, z1 + 0.35])
}

/** Balconul de la etaj: placă pe stâlpi, podea din lemn, balustradă din sticlă. Acoperișul iese peste el; la patru ape și la terasă are copertină. */
function balcony(k: Kit, p: HouseParams, depth: number, g: { ox: number; oz: number; /** fața de afară a zidului */ wall: number; slabMat: Mat; roofY: (x: number, z: number) => number }) {
  const { ox, oz } = g, x1 = -ox - depth, y = STOREY - 0.03, e = 0.03, board = 0.025, rx = x1 + 0.09, rz = oz - 0.09
  k.box('plansee', g.slabMat, [x1 + e, y - board - 0.16, -oz + e], [-g.wall, y - board, oz - e])
  k.box('plansee', 'frame', [x1, y - 0.21, -oz], [x1 + e, y + LIP, oz]); for (const s of [-1, 1]) k.box('plansee', 'frame', [x1 + e, y - 0.21, s * oz], [-ox, y + LIP, s * (oz - e)])
  k.piece = k.at('plansee')
  k.box('finisaje', 'deck', [x1 + e, y - board, -oz + e], [-ox, y, oz - e])
  k.piece = null
  // stâlpii ocolesc mijlocul, ca să nu stea în fața coamei
  const flat = p.roof === 'patru-ape' || p.roof === 'terasa', half = 0.05, cover = STOREY + CANOPY
  k.late = true // țin placa balconului, deci vin odată cu ea
  for (const z of [-rz, -rz / 3, rz / 3, rz]) {
    k.box('structura', 'frame', [rx - half, GROUND + 0.04, z - half], [rx + half, flat ? cover + 0.01 : Math.max(g.roofY(rx, z - half), g.roofY(rx, z + half)) + LIP, z + half])
    k.box('fundatie', 'concrete', [rx - 0.17, GROUND - 1, z - 0.17], [rx + 0.17, GROUND + 0.04, z + 0.17])
  }
  k.late = false
  // balustrada: profil jos, sticlă, mână curentă
  const rail = (y0: number, y1: number, w: number, mat: Mat) => { k.box('finisaje', mat, [rx - w, y0, -rz - w], [rx + w, y1, rz + w]); for (const s of [-1, 1]) k.box('finisaje', mat, [rx + w, y0, s * rz - w], [-ox, y1, s * rz + w]) }
  k.piece = k.at('plansee')
  rail(y, y + 0.07, 0.025, 'steel'); rail(y + 0.07, y + 1, 0.01, 'pane'); rail(y + 1, y + 1.04, 0.025, 'steel')
  k.piece = null
  if (!flat) return
  const x2 = x1 - PORCH, t = 0.04
  k.box('acoperis', 'lining', [x2 + t, cover, -oz + t], [-ox, cover + BOARD, oz - t]); k.box('acoperis', 'membrane', [x2 + t, cover + BOARD, -oz + t], [-ox, cover + 0.13, oz - t])
  k.box('acoperis', 'frame', [x2, cover - 0.01, -oz], [x2 + t, cover + 0.15, oz]); for (const s of [-1, 1]) k.box('acoperis', 'frame', [x2 + t, cover - 0.01, s * oz], [-ox, cover + 0.15, s * (oz - t)])
}

/** Falțurile de pe o față a acoperișului: linii pe pantă, tăiate la marginile feței. */
function ribs(k: Kit, poly: THREE.Vector3[], along: THREE.Vector3, [east, west]: [number, number]) {
  const n = new THREE.Vector3().crossVectors(poly[1].clone().sub(poly[0]), poly[2].clone().sub(poly[0])).normalize(); if (n.y < 0) n.negate()
  const up = n.multiplyScalar(SEAM_H / 2 - 0.002)
  for (const at of seams(east, west)) {
    const cuts = poly.flatMap((a, i) => { const b = poly[(i + 1) % poly.length], da = a.dot(along) - at, db = b.dot(along) - at; return da * db < 0 ? [a.clone().lerp(b, da / (da - db)).add(up)] : [] })
    if (cuts.length !== 2) continue
    // capetele stau cu LIP în spatele marginii foii, ca să nu pâlpâie
    const [a, b] = cuts, d = b.clone().sub(a).setLength(LIP)
    k.beam('acoperis', 'seam', a.add(d).toArray(), b.sub(d).toArray(), SEAM_W, SEAM_H)
  }
}

function makePins(p: HouseParams, plan: Plan, g: { ox: number; oz: number; clad: number; hx: number; hz: number; fy: number; topY: number; tm: number; ti: number; X: (n: number) => number; Z: (n: number) => number; H: number }): Pin[] {
  const { ox, oz, hx, hz, fy, tm, X, Z, H } = g, tech = plan.rooms.find(r => r.kind === 'tehnic' && r.level === 0)!, liv = plan.rooms.find(r => r.kind === 'living')!, bath = plan.rooms.find(r => r.kind === 'baie')!
  const lx = (X(liv.x0) + X(liv.x1)) / 2, lz = (Z(liv.z0) + Z(liv.z1)) / 2, tx = (X(tech.x0) + X(tech.x1)) / 2, tz = (Z(tech.z0) + Z(tech.z1)) / 2, bx = (X(bath.x0) + X(bath.x1)) / 2
  const wood = p.wall === 'lemn', south = plan.outer.find(o => o.side === 'sud' && o.level === 0)!.openings[0], sx = south ? X(south.at + south.width / 2) : 0
  const pins: Pin[] = [
    { layer: 'teren', at: [ox + 1.05, GROUND + 0.7, oz + 1.05], title: 'Trasarea', text: 'Sfori întinse între țăruși arată unde vin axele zidurilor. Diagonalele egale înseamnă colțuri drepte.' },
    { layer: 'teren', at: [ox + 3, GROUND - 0.7, oz + 4.6], title: 'Straturile de sol', text: 'Pământul vegetal se îndepărtează. Casa stă pe stratul bun de sub el, găsit prin studiul geotehnic.' },
    { layer: 'fundatie', at: [0, fy + 0.4, hz + tm], title: 'Talpa', text: 'E mai lată decât zidul, ca să împartă greutatea pe mai mult pământ. Coboară sub adâncimea de îngheț.' },
    { layer: 'fundatie', at: [-hx * 0.5, -0.12, -hz * 0.2], title: 'Placa pe sol', text: 'Pietriș care rupe capilaritatea, izolație rigidă, apoi beton armat.' },
    { layer: 'pereti', at: [-hx + 0.5, 1.6, hz + tm], title: wood ? 'Placă OSB' : p.wall === 'bca' ? 'Zidărie BCA' : 'Zidărie din cărămidă cu goluri', text: wood ? 'Închide scheletul și îl ține drept la vânt și cutremur.' : 'Rândurile se țes: rosturile verticale nu se suprapun niciodată.' },
    { layer: 'structura', at: [hx + tm, 1.4, hz + tm], title: wood ? 'Montanți la 60 cm' : 'Stâlpișor la colț', text: wood ? 'Scheletul duce greutatea. Între montanți intră izolația.' : 'Beton armat turnat între ziduri. Împreună cu centura strânge zidăria la cutremur.' },
    { layer: 'structura', at: [-hx * 0.2, CLEAR + 0.12, hz + tm], title: wood ? 'Talpă superioară' : 'Centura', text: wood ? 'Leagă toți montanții și primește planșeul.' : 'Un inel de beton armat peste ziduri. Leagă pereții și planșeul într-o cutie.' },
    plan.levels === 1 && p.roof !== 'terasa'
      ? { layer: 'plansee', at: [ties(hx)[1], CLEAR + 0.2, hz * 0.5], title: 'Grinzile de legătură', text: 'Leagă pereții lungi între ei, ca acoperișul să nu îi împingă în afară. Peste ele rămâne tavanul înclinat.' }
      : { layer: 'plansee', at: [0, plan.levels === 2 ? STOREY : H, hz * 0.5], title: 'Planșeul', text: 'Duce greutatea oamenilor și a mobilei la ziduri și ține pereții să nu se deschidă.' },
    { layer: 'acoperis', at: [0, p.roof === 'terasa' ? H + 0.6 : H + 0.6, p.roof === 'terasa' ? 0 : oz * 0.55], title: p.roof === 'terasa' ? 'Terasă cu izolație' : 'Șarpanta și învelitoarea', text: p.roof === 'terasa' ? 'Panta de 2% duce apa la guri. Hidroizolația nu iartă greșeli de montaj.' : metalWalls(p) ? 'Căpriori, folie, strat de aer, apoi tabla, care coboară și pe perete. Jgheabul stă ascuns la îndoitură.' : `Căpriori, folie, strat de aer, apoi învelitoare. Aerul de sub ${metalRoof(p) ? 'tablă' : 'țiglă'} usucă umezeala.` },
    { layer: 'ferestre', at: [sx, 1.7, hz + tm], title: 'Fereastră spre sud', text: 'Iarna aduce căldură gratis, vara are nevoie de umbră. De aceea sticla mare stă aici.' },
    { layer: 'izolatie', at: [hx * 0.55, plan.levels === 2 ? STOREY + 0.6 : 0.7, oz + g.clad], title: `Termoizolație de ${p.insulationCm} cm`, text: 'Îmbracă zidul pe afară, fără întreruperi. Zidul rămâne cald, deci nu apare condens.' },
    { layer: 'electric', at: [X(tech.x1) - 0.1, 2, Z(tech.z0) + 0.9], title: 'Tabloul electric', text: 'De aici pleacă fiecare circuit, cu siguranța lui. Diferențialul oprește curentul când atingi ceva defect.' },
    { layer: 'electric', at: [lx, CLEAR - 0.1, lz], title: 'Trasee drepte', text: 'Pe pereți, cablurile merg doar orizontal și vertical, ca să știi unde nu ai voie să dai gaură.' },
    { layer: 'sanitare', at: [X(tech.x0) + 0.35, 0.85, Z(tech.z0) + 0.2], title: 'Distribuitorul', text: 'O țeavă separată pentru fiecare consumator, fără îmbinări îngropate.' },
    { layer: 'sanitare', at: [hx * 0.5, -0.88, -hz - 1.4], title: 'Scurgerea în pantă', text: 'În jur de 2 cm la fiecare metru. Apa trebuie să ducă totul cu ea.' },
    { layer: 'incalzire', at: [lx, 0.05, lz + 0.4], title: p.floorHeating ? 'Serpentina din pardoseală' : 'Radiator sub fereastră', text: p.floorHeating ? 'Suprafață mare, apă la doar 30-35 °C. Exact ce îi place unei pompe de căldură.' : 'Căldura care urcă oprește curentul rece de la geam.' },
    { layer: 'incalzire', at: [X(tech.x1) - 0.45, 1.7, Z(tech.z1) - 0.55], title: 'Boilerul', text: 'Rezerva de apă caldă. Camera tehnică aproape de băi înseamnă apă caldă repede.' },
    { layer: 'finisaje', at: [lx, 0.05, lz], title: 'Șapă, apoi pardoseală', text: 'Șapa trebuie să se usuce 6-12 săptămâni înainte de parchet. Graba aici umflă lemnul.' },
    { layer: 'finisaje', at: [bx, 0.6, tz], title: 'Zona umedă', text: 'Sub gresie stă o hidroizolație. Gresia și chitul nu țin apa.' },
    { layer: 'mobilier', at: [lx - 0.6, 0.8, lz], title: 'Locul de trecere', text: 'Lasă cam 90 cm pe traseele principale. Mobila se decide odată cu prizele, nu după.' },
  ]
  if (plan.terrace) pins.push({ layer: 'finisaje', at: [-hx * 0.4, 0, oz + plan.terrace * 0.6], title: 'Terasa', text: 'Stă puțin sub pardoseala casei și coboară ușor spre grădină, ca apa de ploaie să nu intre pe ușă.' })
  if (plan.balcony) pins.push({ layer: 'plansee', at: [-ox - plan.balcony.depth + 0.09, 1.6, oz - 0.09], title: 'Stâlpii balconului', text: 'Duc greutatea balconului și a acoperișului de peste el până la fundațiile lor.' })
  if (p.ventilation) pins.push({ layer: 'ventilatie', at: [tx, 2.5, Z(tech.z0) + 1.3], title: 'Recuperatorul de căldură', text: 'Aerul viciat iese și îi lasă căldura celui proaspăt care intră. Primești aer curat fără să pierzi căldura.' })
  return pins
}
