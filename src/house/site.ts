import * as THREE from 'three'
import type { HouseLayer } from '../content/types.ts'
import { STOREY } from '../engine/plan.ts'
import type { Mat } from './build.ts'

/** Șantierul: când și cum ajunge fiecare corp la locul lui, cât ține etapa lui. Mișcarea o face shaderul din moving(); la sfârșit casa e exact cea din build.ts. */

type V3 = [number, number, number]
type Axis = 0 | 1 | 2
/** Un corp din casă, cu ce știe Kit despre el. */
export interface Body {
  geo: THREE.BufferGeometry
  kind: 'box' | 'slab' | 'wall' | 'beam' | 'run' | 'solid'
  /** corpurile unei ferestre sau mobila unei camere vin împreună */
  unit: number | null
  /** bucata dintr-un traseu: de unde pornește, încotro merge și la câți metri de început e */
  path?: { from: V3; dir: V3; at: number; len: number }
  /** metri de traseu trași înaintea lui în același strat: aparatul de la capăt vine după ei */
  after?: number
}
export interface Lot { layer: HouseLayer; mat: Mat; upper: boolean; list: Body[] }

/** Secunde, când etapa e cea explicată. `HURRY` e pentru celelalte straturi, `DIG` pentru pământul scos din groapă. */
export const LASTS: Partial<Record<HouseLayer, number>> = { teren: 2, fundatie: 3, pereti: 2.6, structura: 2.2, plansee: 3, acoperis: 3, ferestre: 2.2, izolatie: 3, electric: 2.4, sanitare: 2.4, incalzire: 2.4, ventilatie: 2, finisaje: 3, mobilier: 2.2 }
export const HURRY = 0.5, DIG = 0.9, AWAY = 0.25
/** Cât așteaptă etapa, ca să apară întâi ce e sub ea. */
export const HOLD = 0.4

/** Cum vine: dintr-o parte (`by` e drumul rămas), crește dintr-un punct, se umple pe rânduri sau se trage pe traseu. */
type How = { by: V3 } | { grow: V3 } | { fill: Axis; across?: Axis; rows?: number } | { pull: NonNullable<Body['path']> }
type Plan = [start: number, end: number, how: How]
type Box = { lo: V3; hi: V3; mid: V3; size: V3; /** latura orizontală lungă */ long: Axis }

const clamp = (v: number) => Math.min(1, Math.max(0, v))
/** al `f`-lea la rând, între `a` și `b`; fiecare durează `len` */
const turn = (f: number, a: number, b: number, len: number): [number, number] => { const s = a + (b - a - len) * clamp(f); return [s, s + len] }
const boxOf = (g: THREE.BufferGeometry): Box => {
  const p = g.attributes.position.array, lo: V3 = [Infinity, Infinity, Infinity], hi: V3 = [-Infinity, -Infinity, -Infinity]
  for (let j = 0; j < p.length; j++) { const a = j % 3, v = p[j]; if (v < lo[a]) lo[a] = v; if (v > hi[a]) hi[a] = v }
  const size: V3 = [hi[0] - lo[0], hi[1] - lo[1], hi[2] - lo[2]]
  return { lo, hi, size, mid: [(hi[0] + lo[0]) / 2, (hi[1] + lo[1]) / 2, (hi[2] + lo[2]) / 2], long: size[0] >= size[2] ? 0 : 2 }
}
const outward = (m: V3, o: { x: number; z: number }, d: number): V3 => (Math.abs(m[0]) / o.x > Math.abs(m[2]) / o.z ? [Math.sign(m[0]) * d, 0, 0] : [0, 0, Math.sign(m[2]) * d])

/** Hotărăște mișcarea fiecărui corp. Întoarce funcția care o scrie pe vârfurile stratului lipit: `aFrom` și `aWhen` (început, sfârșit, fel). */
export function schedule(lots: Lot[], o: { x: number; z: number; wood: boolean; /** învelitoarea e din foi de tablă */ metal: boolean; floors: number; ground: number }) {
  const boxes = new Map<Body, Box>(); for (const l of lots) for (const b of l.list) boxes.set(b, boxOf(b.geo))
  const units = new Map<string, { m: V3; f: number }>(), spans = new Map<string, { y0: number; y1: number; far: number }>()
  for (const l of lots) for (const b of l.list) {
    const q = boxes.get(b)!, id = `${l.layer}/${l.upper}`, s = spans.get(id) ?? { y0: Infinity, y1: -Infinity, far: 0.01 }
    if (b.kind === 'wall' || b.kind === 'box') { s.y0 = Math.min(s.y0, q.lo[1]); s.y1 = Math.max(s.y1, q.hi[1]) }
    if (b.path) s.far = Math.max(s.far, b.path.at + b.path.len)
    spans.set(id, s)
  }
  for (const layer of ['ferestre', 'mobilier']) {
    const sets = new Map<number, THREE.Box3>()
    for (const l of lots) if (l.layer === layer) for (const b of l.list) if (b.unit !== null) sets.set(b.unit, (sets.get(b.unit) ?? new THREE.Box3()).union(new THREE.Box3(new THREE.Vector3(...boxes.get(b)!.lo), new THREE.Vector3(...boxes.get(b)!.hi))))
    const ids = [...sets.keys()].sort((a, b) => a - b)
    ids.forEach((u, i) => units.set(`${layer}/${u}`, { m: sets.get(u)!.getCenter(new THREE.Vector3()).toArray() as V3, f: i / Math.max(1, ids.length - 1) }))
  }
  const plans = new Map<Body, Plan>(); for (const l of lots) l.list.forEach((b, i) => plans.set(b, plan(l, b, i)))
  /** `list` e în ordinea în care corpurile au fost lipite în `geo` */
  return (geo: THREE.BufferGeometry, list: Body[]) => {
    const p = geo.attributes.position.array, from = new Float32Array(p.length), when = new Float32Array(p.length)
    let start = 0
    for (const b of list) { const end = start + b.geo.attributes.position.count * 3; write(p, start, end, boxes.get(b)!, plans.get(b)!, from, when); start = end }
    geo.setAttribute('aFrom', new THREE.BufferAttribute(from, 3)); geo.setAttribute('aWhen', new THREE.BufferAttribute(when, 3))
  }

  function plan(l: Lot, b: Body, i: number): Plan {
    const q = boxes.get(b)!, { layer, mat, upper } = l, { lo, hi, mid, size, long } = q, span = spans.get(`${layer}/${upper}`)!, wide = (2 - long) as Axis
    const fx = (mid[0] + o.x) / (2 * o.x), around = Math.atan2(mid[2] / o.z, mid[0] / o.x) / (2 * Math.PI) + 0.5
    const down = (d: number): How => ({ by: [0, d, 0] })
    /** pe înălțime, toate corpurile stratului deodată, ca rândurile să fie la același nivel */
    const rise = (a: number, z: number, course = 0): Plan => {
      const h = Math.max(0.1, span.y1 - span.y0), at = (y: number) => a + (z - a) * clamp((y - span.y0) / h)
      return [at(lo[1]), Math.max(at(hi[1]), at(lo[1]) + 0.02), { fill: 1, across: long, rows: course ? Math.max(1, Math.round(size[1] / course)) : 0 }]
    }
    /** traseele pornesc toate de la capăt și înaintează cu aceeași viteză */
    const pull = (a: number, z: number): Plan => { const p = b.path!, k = (z - a) / span.far; return [a + p.at * k, a + (p.at + p.len) * k, { pull: p }] }
    /** un interval dintr-o etapă care are mai multe părți */
    const part = ([s, e, how]: Plan, a: number, z: number): Plan => [a + s * (z - a), a + e * (z - a), how]
    const two = o.floors === 2

    switch (layer as string) {
      case 'capac': return rise(0, 1)
      case 'trasare': return b.path ? [0.6, 1, { pull: b.path }] : b.kind === 'beam' ? [...turn(around, 0.35, 0.65, 0.15), down(0.4)] : [...turn(around, 0, 0.45, 0.12), down(0.7)]

      case 'fundatie':
        // la început se sapă groapa (vezi DIG)
        if (mat === 'soil') return [0, 0.01, { fill: 1 }]
        if (b.path) return [0.2, 0.38, { pull: b.path }]
        if (mat === 'gravel') return [0.68, 0.78, { fill: 0 }]
        if (mat === 'xps') return [0.76, 0.86, { fill: 0, across: 2, rows: Math.round(size[0] / 0.6) }]
        if (lo[1] > -0.3) return [0.85, 1, { fill: 0 }]
        return hi[1] < o.ground - 0.8 ? [0.34, 0.52, { fill: 1 }] : [0.5, 0.7, { fill: 1 }]

      case 'pereti': {
        const own: Plan = mat === 'frame' ? [0.93, 1, down(0.5)] : mat === 'osb' ? [...turn(around, 0, 0.7, 0.3), { by: outward(mid, o, 1) }] : mat === 'gypsum' ? [...turn(fx, 0.5, 1, 0.25), down(0.8)] : rise(0, 0.95, mat === 'concrete' ? 0 : 0.25)
        return upper ? part(own, o.wood ? 0.6 : 0.38, o.wood ? 0.9 : 0.78) : own
      }
      case 'structura': {
        const own: Plan = mat === 'frame' ? [0, 0.4, down(1)] : mat === 'wood' && o.wood && size[1] > 1
          // montanții se ridică unul după altul, între talpa de jos și cea de sus
          ? [...turn(around, 0.12, 0.85, 0.14), down(0.9)] : mat === 'wood' ? (mid[1] % STOREY < 1 ? [0, 0.14, down(0.5)] : [0.84, 1, down(0.5)])
          : mat === 'stalpisor' ? [0, 0.5, { fill: 1 }] : mat === 'buiandrug' ? [0.45, 0.65, { fill: long }] : [0.6, 1, { fill: long }]
        return upper ? part(own, o.wood ? 0.35 : 0.72, o.wood ? 0.68 : 0.92) : own
      }
      case 'plansee': {
        const top = two && mid[1] > STOREY + 1, big = size[0] > 1 && size[2] > 2
        // turnarea trece dintr-un capăt în altul al casei, peste toate bucățile
        const over = (x: number) => 0.65 * clamp((x + o.x) / (2 * o.x)), from = over(lo[0]), to = Math.max(from + 0.02, over(hi[0]))
        const own: Plan = big ? [from, to, o.wood ? { fill: 0, across: 2, rows: Math.max(1, Math.round(size[0] / 0.6)) } : { fill: 0 }] : mat === 'wood' ? [...turn(fx, 0, 1, 0.35), down(1)] : mat === 'frame' ? [0.65, 0.9, down(0.4)]
          // scara, treaptă cu treaptă
          : [...turn(mid[1] / STOREY, 0.5, 1, 0.12), { fill: 1 }]
        return !two ? own : top ? part(own, 0.86, 1) : part(own, 0, 0.4)
      }
      case 'acoperis':
        if (b.path) return [0.92, 1, { pull: b.path }]
        if (b.kind === 'box') {
          // terasa: aticul, apoi straturile unul peste altul
          if (mat === 'facade') return [0, 0.22, { fill: 1 }]
          if (mat === 'membrane') return i ? [0.6, 0.76, { fill: 0 }] : [0.18, 0.36, { fill: 0 }]
          if (mat === 'xps') return [0.34, 0.62, { fill: 0, across: 2, rows: Math.round(size[0] / 0.6) }]
          if (mat === 'gravel') return [0.74, 0.92, { fill: 0 }]
          return [0.85, 1, down(0.4)]
        }
        if (b.kind === 'beam') return mat === 'wood' ? (size[1] < 0.45 ? [0, 0.12, down(1.2)] : [...turn(fx, 0.06, 0.42, 0.12), down(1.2)]) : mat === 'seam' ? [...turn(fx, 0.75, 0.96, 0.08), down(0.25)] : [0.92, 1, down(0.4)]
        if (mat === 'wood') return [0.38, 0.56, { fill: 1, across: long, rows: 8 }]
        if (mat === 'membrane') return [0.52, 0.68, { fill: 1 }]
        if (mat === 'lining') return [0.82, 0.96, down(-0.5)]
        if (mat === 'roofing') return size[1] < 0.35 && size[wide] < 0.6 ? [0.92, 1, down(0.3)] : o.metal ? [0.66, 0.92, { fill: long, across: 1, rows: Math.max(1, Math.round(size[long] / 0.5)) }] : [0.66, 0.92, { fill: 1, across: long, rows: 14 }]
        return [...turn(fx, 0.75, 0.96, 0.08), down(0.25)]

      case 'ferestre': { const u = units.get(`ferestre/${b.unit}`) ?? { m: mid, f: fx }; return [...turn(u.f, 0, 1, 0.32), { by: outward(u.m, o, 0.9) }] }

      case 'izolatie':
        if (b.kind === 'slab') return [0.5, 0.7, { fill: 1, across: long, rows: 6 }]
        if (mat === 'plinth') return [0, 0.14, { fill: long }]
        if (mat === 'soil' || mat === 'gravel') return [mat === 'soil' ? 0.1 : 0.2, mat === 'soil' ? 0.2 : 0.26, { fill: 1 }]
        if (b.kind === 'box' && size[1] < 0.2) return [0.16, 0.36, { fill: 0, across: 2, rows: Math.max(1, Math.round(size[0] / 0.6)) }]
        if (['facade', 'membrane'].includes(mat)) return rise(0.62, mat === 'facade' ? 1 : 0.76)
        if (mat === 'fieldstone') return rise(0.66, 1, 0.3)
        if (mat === 'roofing' && b.kind === 'wall') return [0.74, 0.94, { fill: long, across: 1, rows: Math.max(1, Math.round(size[long] / 0.5)) }]
        if (['wood', 'roofing', 'seam'].includes(mat)) return [mat === 'wood' ? 0.68 : 0.88, mat === 'wood' ? 0.8 : 1, { fill: 1 }]
        if (mat === 'steel') return [0.94, 1, { by: outward(mid, o, 0.3) }]
        return rise(0.26, 0.62, 0.5)

      case 'electric': case 'sanitare': case 'incalzire': case 'ventilatie': {
        const [a, z] = layer === 'sanitare' ? ({ drain: [0, 0.5], cold: [0.3, 0.85], hot: [0.45, 1] }[mat as string] ?? [0, 0.9]) : layer === 'incalzire' ? [0.18, 1] : [0.06, 0.94]
        if (b.path) return pull(a, z)
        // întâi aparatul mare, apoi, la capătul fiecărui traseu, ce se leagă de el
        const s = b.after && layer !== 'incalzire' ? Math.min(0.9, a + ((z - a) * b.after) / span.far) : 0; return [s, s + 0.1, down(0.35)]
      }

      case 'finisaje':
        if (mat === 'leaf' || (mat === 'wood' && lo[1] < o.ground + 0.1)) return [...turn(fx, 0.55, 1, 0.3), { grow: [mid[0], o.ground, mid[2]] }]
        if (b.path) return [0.85, 1, { pull: b.path }]
        if (mat === 'lining') return [0.12, 0.4, { fill: 1, across: long, rows: 10 }]
        if (mat === 'wallpaint') return [0, 0.35, { fill: size[1] < 0.1 ? 0 : 1 }]
        if (mat === 'screed') return [0.3, 0.5, { fill: 0 }]
        if (mat === 'concrete') return [0.35, 0.55, { fill: 1 }]
        if (['floor', 'wetfloor', 'deck'].includes(mat) && size[0] > 0.2 && size[1] < 0.1) return [0.5, 0.78, { fill: 2, across: 0, rows: Math.min(30, Math.max(1, Math.round(size[2] / 0.2))) }]
        if (mat === 'frame') return [0.4, 0.62, down(1)]
        if (mat === 'deck') return [...turn(fx, 0.6, 0.9, 0.1), down(0.6)]
        if (mat === 'door') return [...turn(fx, 0.72, 0.95, 0.12), down(0.4)]
        return [...turn(fx, 0.7, 1, 0.2), down(0.4)]

      case 'mobilier': return [...turn(units.get(`mobilier/${b.unit}`)?.f ?? fx, 0, 1, 0.35), down(0.7)]
    }
    return [...turn(fx, 0, 1, 0.3), down(0.6)]
  }

  /** Trece prin toate punctele casei la fiecare schimbare, deci nu face obiecte noi pe drum. */
  function write(p: ArrayLike<number>, i: number, n: number, box: Box, [s, e, how]: Plan, from: Float32Array, when: Float32Array) {
    // 0: drept, pe traseu; 1: încetinește la sosire; 2: se umple
    const kind = 'fill' in how ? 2 : 'pull' in how ? 0 : 1
    for (let j = i; j < n; j += 3) { when[j] = s; when[j + 1] = e; when[j + 2] = kind }
    if ('by' in how) { const [x, y, z] = how.by; for (let j = i; j < n; j += 3) { from[j] = x; from[j + 1] = y; from[j + 2] = z } }
    else if ('grow' in how) { const [x, y, z] = how.grow; for (let j = i; j < n; j += 3) { from[j] = x - p[j]; from[j + 1] = y - p[j + 1]; from[j + 2] = z - p[j + 2] } }
    else if ('pull' in how) {
      const { from: [x, y, z], dir: [dx, dy, dz], len } = how.pull
      for (let j = i; j < n; j += 3) { const d = Math.min(len, Math.max(0, dx * (p[j] - x) + dy * (p[j + 1] - y) + dz * (p[j + 2] - z))); from[j] = -dx * d; from[j + 1] = -dy * d; from[j + 2] = -dz * d }
    } else {
      const { fill, across, rows = 0 } = how, side = across ?? 0, lo = box.lo[fill], size = Math.max(1e-6, box.size[fill]), lo2 = box.lo[side], size2 = Math.max(1e-6, box.size[side])
      for (let j = i; j < n; j += 3) { from[j] = across === undefined ? 0 : clamp((p[j + side] - lo2) / size2); from[j + 1] = clamp((p[j + fill] - lo) / size); from[j + 2] = rows }
    }
  }
}

const HEAD = /* glsl */`
uniform float uT; varying vec4 vLay;`
const VERT = /* glsl */`
attribute vec3 aFrom; attribute vec3 aWhen;`
/** Un corp care n-a început se strânge într-un punct, deci nu se vede. */
const MOVE = /* glsl */`
float go = clamp((uT - aWhen.x) / max(aWhen.y - aWhen.x, 1e-4), 0.0, 1.0);
vLay = vec4(aFrom, aWhen.z > 1.5 ? go : 2.0);
if (go <= 0.0) transformed = vec3(0.0, -50.0, 0.0);
else if (aWhen.z < 1.5) transformed += aFrom * (aWhen.z > 0.5 ? pow(1.0 - go, 3.0) : 1.0 - go);`
const LAY = /* glsl */`
if (vLay.w < 1.0 && (vLay.z > 0.5 ? (min(floor(vLay.y * vLay.z), vLay.z - 1.0) + vLay.x) / vLay.z : vLay.y) > vLay.w) discard;`

/** Pune mișcarea în shaderul unui material. `t` e timpul etapei, același pentru toate corpurile stratului; `core` e culoarea din interior, cât corpul nu e încă întreg. */
export function moving<M extends THREE.Material>(m: M, t: { value: number }, core?: THREE.Color): M {
  const inner = { value: core ?? new THREE.Color() }
  m.onBeforeCompile = s => {
    s.uniforms.uT = t; s.uniforms.uCore = inner
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>${HEAD}${VERT}`).replace('#include <begin_vertex>', `#include <begin_vertex>${MOVE}`)
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>${HEAD}\nuniform vec3 uCore;`).replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>${LAY}`)
      .replace('#include <opaque_fragment>', '#ifdef DOUBLE_SIDED\nif (!gl_FrontFacing) outgoingLight = uCore;\n#endif\n#include <opaque_fragment>')
  }
  m.customProgramCacheKey = () => 'santier'
  return m
}
