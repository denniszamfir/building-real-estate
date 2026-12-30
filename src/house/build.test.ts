import * as THREE from 'three'
import { describe, expect, it } from 'vitest'
import type { HouseLayer } from '../content/types.ts'
import { DEFAULT_PARAMS, LIMITS, normalize, STYLE_SET, type HouseParams, type RoofType } from '../engine/params.ts'
import { phasesFor } from '../engine/phases.ts'
import { makePlan, openingArea } from '../engine/plan.ts'
import { stoneOf } from '../engine/stone.ts'
import { buildHouse, stepOf, type Part } from './build.ts'
import { frame } from './frame.ts'

/** Două materiale cu fețe în același plan, privite din aceeași parte, pâlpâie pe ecran (z-fighting). */
const GAP = 0.0015, MIN_AREA = 0.002
const SYSTEMS = ['electric', 'sanitare', 'incalzire', 'ventilatie']
interface Tri { p: number[]; n: number[]; d: number; part: number; lo: number[]; hi: number[] }
type P2 = [number, number]

/** aria comună a două triunghiuri și centrul ei */
function overlap(A: P2[], B: P2[]): { area: number; c: P2 } {
  const side = (a: P2, b: P2, q: P2) => (b[0] - a[0]) * (q[1] - a[1]) - (b[1] - a[1]) * (q[0] - a[0]), s = Math.sign(side(B[0], B[1], B[2]))
  let o = A
  for (let i = 0; i < 3; i++) {
    const r: P2[] = []
    o.forEach((q, j) => {
      const w = o[(j + 1) % o.length], x = s * side(B[i], B[(i + 1) % 3], q), y = s * side(B[i], B[(i + 1) % 3], w), t = x / (x - y)
      if (x >= 0) r.push(q)
      if (x * y < 0) r.push([q[0] + t * (w[0] - q[0]), q[1] + t * (w[1] - q[1])])
    })
    o = r
  }
  const area = Math.abs(o.reduce((v, q, i) => { const w = o[(i + 1) % o.length]; return v + q[0] * w[1] - w[0] * q[1] }, 0)) / 2
  return { area, c: [o.reduce((v, q) => v + q[0], 0) / o.length, o.reduce((v, q) => v + q[1], 0) / o.length] }
}

/** Perechile de materiale care se bat pentru același loc, în orice etapă a construcției. */
function fights(h: HouseParams): string[] {
  const { parts } = buildHouse(h), order = phasesFor(h).map(p => p.layer as string), tris: Tri[] = [], planes = new Map<string, Tri[]>(), sum = new Map<string, { area: number; at: string }>()
  parts.forEach((q, part) => {
    const a = q.geometry.attributes.position.array
    for (let i = 0; i < a.length; i += 9) {
      const p = [...a.slice(i, i + 9)], u = [0, 1, 2].map(k => p[k + 3] - p[k]), v = [0, 1, 2].map(k => p[k + 6] - p[k])
      const c = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], l = Math.hypot(...c)
      if (l < 1e-5) continue
      const n = c.map(x => x / l), t = { p, n, d: n[0] * p[0] + n[1] * p[1] + n[2] * p[2], part, lo: [0, 1, 2].map(k => Math.min(p[k], p[k + 3], p[k + 6])), hi: [0, 1, 2].map(k => Math.max(p[k], p[k + 3], p[k + 6])) }
      const key = n.map(x => Math.round(x * 50)).join(); tris.push(t); planes.set(key, [...(planes.get(key) ?? []), t])
    }
  })
  // un punct e ascuns dacă o rază care pleacă din el iese din mai multe volume decât intră
  const hiddenBy = (o: number[]) => {
    const w = new Map<string, number>(), [dx, dy, dz] = [0.3217, 0.8431, 0.4306]
    for (const { p, part } of tris) {
      const ax = p[3] - p[0], ay = p[4] - p[1], az = p[5] - p[2], bx = p[6] - p[0], by = p[7] - p[1], bz = p[8] - p[2], sx = o[0] - p[0], sy = o[1] - p[1], sz = o[2] - p[2]
      const hx = dy * bz - dz * by, hy = dz * bx - dx * bz, hz = dx * by - dy * bx, det = ax * hx + ay * hy + az * hz
      if (Math.abs(det) < 1e-12) continue
      const u = (sx * hx + sy * hy + sz * hz) / det; if (u < 0 || u > 1) continue
      const qx = sy * az - sz * ay, qy = sz * ax - sx * az, qz = sx * ay - sy * ax, v = (dx * qx + dy * qy + dz * qz) / det; if (v < 0 || u + v > 1) continue
      if ((bx * qx + by * qy + bz * qz) / det > 0) { const l = stepOf(parts[part]); w.set(l, (w.get(l) ?? 0) + (det < 0 ? 1 : -1)) }
    }
    return [...w].filter(([, n]) => n > 0).map(([l]) => l)
  }
  for (const list of planes.values()) {
    list.sort((a, b) => a.d - b.d)
    list.forEach((a, i) => {
      for (let j = i + 1; j < list.length && list[j].d - a.d < GAP; j++) {
        const b = list[j], A = parts[a.part], B = parts[b.part]
        if (A.mat === B.mat || a.n[0] * b.n[0] + a.n[1] * b.n[1] + a.n[2] * b.n[2] < 0.99999 || [0, 1, 2].some(k => a.lo[k] > b.hi[k] + GAP || b.lo[k] > a.hi[k] + GAP)) continue
        const ax = [0, 1, 2].reduce((m, k) => (Math.abs(a.n[k]) > Math.abs(a.n[m]) ? k : m)), [u, v] = [0, 1, 2].filter(k => k !== ax), flat = (t: Tri) => [0, 3, 6].map(o => [t.p[o + u], t.p[o + v]] as P2)
        const { area, c } = overlap(flat(a), flat(b)); if (!(area > 2e-5)) continue
        const at = [0, 0, 0]; at[u] = c[0]; at[v] = c[1]; at[ax] = (b.d - a.n[u] * c[0] - a.n[v] * c[1]) / a.n[ax]
        const la = stepOf(A) as string, lb = stepOf(B) as string, hide = hiddenBy(at.map((x, k) => x + a.n[k] * 0.004))
        // în raze X instalațiile se văd prin restul casei
        const xray = SYSTEMS.includes(la) && SYSTEMS.includes(lb) && !hide.some(l => SYSTEMS.includes(l))
        const first = Math.max(order.indexOf(la), order.indexOf(lb)), known = order.includes(la) && order.includes(lb)
        if (!xray && (!known || hide.some(l => order.includes(l) && order.indexOf(l) <= first))) continue
        const key = [A.key, B.key].sort().join(' | '), r = sum.get(key) ?? { area: 0, at: '' }
        r.area += area / Math.abs(a.n[ax]); r.at ||= at.map(x => x.toFixed(2)).join(' '); sum.set(key, r)
      }
    })
  }
  return [...sum].filter(([, r]) => r.area > MIN_AREA).map(([k, r]) => `${k}: ${r.area.toFixed(3)} m² la ${r.at}`)
}

const CASES: Record<string, Partial<HouseParams>> = {
  'cărămidă, două ape, pergolă': {},
  'cărămidă, patru ape, parter, pergolă': { roof: 'patru-ape', floors: 1, width: 14 },
  'lemn, terasă, garaj': { wall: 'lemn', roof: 'terasa', annex: 'garaj', insulation: 'fibra', heating: 'gaz', width: 15 },
  'BCA, patru ape, parter, radiatoare': { wall: 'bca', roof: 'patru-ape', floors: 1, floorHeating: false, annex: 'garaj', insulation: 'eps', heating: 'peleti' },
  'lemn, o apă, parter, lată': { wall: 'lemn', roof: 'o-apa', floors: 1, width: 18, depth: 11, facade: 'lemn', annex: 'fara' },
  'BCA, două ape, îngustă, radiatoare': { wall: 'bca', width: 9, depth: 8, floorHeating: false, insulationCm: 10 },
  'cărămidă, tablă neagră, pergolă': { cover: 'tabla' },
  'BCA, patru ape, tablă neagră, garaj': { cover: 'tabla', wall: 'bca', roof: 'patru-ape', annex: 'garaj' },
  'cărămidă, tablă până jos, pergolă': { cover: 'tabla', coverDown: true },
  'lemn, tablă până jos, parter, abruptă': { cover: 'tabla', coverDown: true, wall: 'lemn', floors: 1, width: 14, pitch: 46, insulationCm: 30, facade: 'lemn', annex: 'garaj' },
  'cărămidă, patru ape, mai lată decât lungă': { roof: 'patru-ape', width: 9, depth: 11, pitch: 30 },
  'lemn, o apă, cu etaj, abruptă, garaj': { wall: 'lemn', roof: 'o-apa', pitch: 16, annex: 'garaj' },
  'cărămidă, două ape, parter, pantă mică, garaj': { floors: 1, width: 12, pitch: 22, annex: 'garaj' },
  'cărămidă, fronton din sticlă': { gableGlass: true },
  'lemn, fronton din sticlă, parter, garaj': { gableGlass: true, wall: 'lemn', floors: 1, width: 14, pitch: 22, annex: 'garaj' },
  'BCA, fronton din sticlă, îngustă, tablă până jos': { gableGlass: true, wall: 'bca', width: 9, depth: 11, pitch: 46, cover: 'tabla', coverDown: true, insulationCm: 5 },
  'cărămidă, piatră, cu etaj, pergolă': { stone: true },
  'BCA, piatră, parter, fronton din sticlă': { stone: true, gableGlass: true, wall: 'bca', floors: 1, width: 14, annex: 'fara' },
  'lemn, piatră, terasă, parter': { stone: true, wall: 'lemn', roof: 'terasa', floors: 1, annex: 'fara' },
  'lemn, piatră, tablă și pe pereți': { stone: true, cover: 'tabla', coverDown: true, wall: 'lemn', annex: 'fara' },
  'cărămidă, piatră, patru ape, garaj': { stone: true, roof: 'patru-ape', floors: 1, width: 15, annex: 'garaj' },
  'cărămidă, terasă și balcon, pergolă': { terrace: true, balcony: true },
  'lemn, balcon, patru ape, garaj': { terrace: true, balcony: true, wall: 'lemn', roof: 'patru-ape', annex: 'garaj', pitch: 46 },
  'BCA, balcon, patru ape, tablă, mai lată decât lungă': { balcony: true, wall: 'bca', roof: 'patru-ape', cover: 'tabla', width: 9, depth: 11, pitch: 22 },
  'cărămidă, balcon, o apă': { terrace: true, balcony: true, roof: 'o-apa', pitch: 16, annex: 'fara' },
  'BCA, balcon, acoperiș terasă, piatră': { terrace: true, balcony: true, stone: true, roof: 'terasa', wall: 'bca', annex: 'fara' },
  'cărămidă, balcon, fronton din sticlă, tablă': { balcony: true, gableGlass: true, cover: 'tabla' },
  'lemn, balcon, fronton din sticlă, tablă până jos, abruptă': { terrace: true, balcony: true, gableGlass: true, cover: 'tabla', coverDown: true, wall: 'lemn', pitch: 46, insulationCm: 30 },
  'nordic, cu etaj, garaj': { ...STYLE_SET.nordic, annex: 'garaj' },
  'nordic, parter, lemn, pergolă': { ...STYLE_SET.nordic, wall: 'lemn', floors: 1, width: 15, pitch: 32 },
  'cărămidă, terasă, piatră, parter, tablă până jos': { terrace: true, stone: true, cover: 'tabla', coverDown: true, floors: 1, width: 14 },
}
describe('casa 3D', () => {
  for (const [name, p] of Object.entries(CASES)) it(`nu are materiale suprapuse în același plan: ${name}`, () => expect(fights(normalize({ ...DEFAULT_PARAMS, ...p }))).toEqual([]), 30000)
})

/** Muchiile cu un singur vecin. În secțiune, fața tăiată se umple doar dacă fiecare corp e închis; altfel apar puncte rătăcite. */
function leaks(h: HouseParams): string[] {
  return buildHouse(h).parts.flatMap(q => {
    const a = q.geometry.attributes.position.array, edges = new Map<string, number>(), id = (i: number) => [0, 1, 2].map(j => Math.round(a[i + j] * 5000)).join()
    for (let i = 0; i < a.length; i += 9) for (const [m, n] of [[0, 3], [3, 6], [6, 0]].map(e => e.map(o => id(i + o)))) if (m !== n) { const k = m < n ? `${m}|${n}` : `${n}|${m}`; edges.set(k, (edges.get(k) ?? 0) + (m < n ? 1 : -1)) }
    const open = [...edges.values()].filter(n => n).length
    return open ? [`${q.key}: ${open} muchii`] : []
  })
}
describe('corpurile casei', () => {
  for (const [name, p] of Object.entries(CASES)) it(`sunt închise, ca secțiunea să se umple: ${name}`, () => expect(leaks(normalize({ ...DEFAULT_PARAMS, ...p }))).toEqual([]))
})

/** Golurile subțiri dintre corpurile casei, de jos în sus printr-un punct, la o etapă. Instalațiile și mobila nu se pun. */
function voids(parts: Part[], order: HouseLayer[], step: HouseLayer, x: number, z: number): string[] {
  const n = order.indexOf(step), hits: { y: number; d: number; key: string }[] = [], out: string[] = []
  for (const q of parts) {
    const i0 = order.indexOf(stepOf(q)); if (i0 < 0 || i0 > n || SYSTEMS.includes(q.layer) || q.layer === 'mobilier') continue
    const a = q.geometry.attributes.position.array
    for (let i = 0; i < a.length; i += 9) {
      const [A, B, C] = [0, 3, 6].map(e => [a[i + e] - x, a[i + e + 2] - z, a[i + e + 1]]), side = (m: number[], w: number[]) => m[0] * w[1] - m[1] * w[0], u = side(B, C), v = side(C, A), w = side(A, B), s = u + v + w
      if (Math.abs(s) > 1e-12 && ((u > 0 && v > 0 && w > 0) || (u < 0 && v < 0 && w < 0))) hits.push({ y: (u * A[2] + v * B[2] + w * C[2]) / s, d: Math.sign(s), key: q.key })
    }
  }
  hits.sort((a, b) => a.y - b.y)
  // fața de jos a primului corp arată care sens intră
  let inside = 0, end: (typeof hits)[number] | null = null
  for (const q of hits) {
    if (!inside && end && q.y - end.y > 0.0005 && q.y - end.y < 0.2) out.push(`${step}: ${((q.y - end.y) * 100).toFixed(1)} cm între ${end.key} și ${q.key}, la ${end.y.toFixed(2)}`)
    inside += q.d * hits[0].d; if (!inside) end = q
  }
  return out
}
describe('golurile dintre elemente', () => {
  for (const [name, p] of Object.entries(CASES)) it(`fiecare element stă pe cel de sub el: ${name}`, () => {
    const h = normalize({ ...DEFAULT_PARAMS, ...p }), { parts, plan, outer } = buildHouse(h), order = phasesFor(h).map(f => f.layer), hx = h.width / 2, hz = h.depth / 2, half = (h.wall === 'lemn' ? 0.16 : 0.25) / 2
    // în zidurile de afară, în colț, într-o cameră, în umplutură, sub soclu și în fiecare perete despărțitor
    const at: [number, number][] = [[hx + half, 0.313], [0.4137, -hz - half], [hx + half, hz + half], [hx - 0.913, hz - 1.137], [outer.x + 0.313, 0.4137], [0.313, outer.z - 0.0513], ...plan.inner.map((w): [number, number] => { const u = w.from + (w.to - w.from) * 0.13; return w.axis === 'z' ? [w.pos - hx + 0.003, u - hz + 0.0017] : [u - hx + 0.0017, w.pos - hz + 0.003] })]
    // în acoperiș sunt goluri adevărate: aerul de sub învelitoare și streașina
    const roof = (h.floors - 1) * 2.95 + 2.6, bad = new Set<string>()
    for (const step of order.filter(l => !['teren', 'electric', 'sanitare', 'incalzire', 'ventilatie', 'mobilier'].includes(l))) for (const [x, z] of at) for (const v of voids(parts, order, step, x, z)) if (+v.split('la ').at(-1)! < roof && !v.includes('între acoperis/')) bad.add(v)
    expect([...bad]).toEqual([])
  }, 60000)
})
describe('ordinea pe șantier', () => {
  it('etajul se ridică abia după planșeul de sub el', () => {
    for (const p of Object.values(CASES)) {
      const h = normalize({ ...DEFAULT_PARAMS, ...p }), order = phasesFor(h).map(f => f.layer), slab = order.indexOf('plansee')
      for (const q of buildHouse(h).parts) if (h.floors === 2 && order.indexOf(stepOf(q)) < slab) expect(new THREE.Box3().setFromBufferAttribute(q.geometry.attributes.position as THREE.BufferAttribute).max.y, q.key).toBeLessThan(2.96)
    }
  })
  it('pergola vine după fațadă, odată cu podeaua ei', () => {
    for (const p of Object.values(CASES)) { const h = normalize({ ...DEFAULT_PARAMS, ...p }); if (h.annex === 'pergola' && !h.balcony) expect(buildHouse(h).parts.filter(q => q.layer === 'structura' && q.mat === 'frame')).toEqual([]) }
    expect(buildHouse(DEFAULT_PARAMS).parts.some(q => q.layer === 'finisaje' && q.mat === 'frame')).toBe(true)
  })
})

/** Piesele pergolei (stâlpi, grinzi, lamele, podea) prin care trece acoperișul. */
function pergolaHits(h: HouseParams): number {
  const { parts } = buildHouse(h), boxes: THREE.Box3[] = [], tri = new THREE.Triangle()
  for (const q of parts) if (q.layer === 'finisaje' && ['frame', 'deck'].includes(q.mat)) {
    const a = q.geometry.attributes.position.array as Float32Array
    // fiecare piesă e o cutie de 12 triunghiuri; atingerea de 1 mm nu se pune
    for (let i = 0; i < a.length; i += 108) boxes.push(new THREE.Box3().setFromArray(a.slice(i, i + 108)).expandByScalar(-0.001))
  }
  expect(boxes.length).toBeGreaterThan(10)
  const hit = new Set<THREE.Box3>()
  for (const q of parts) if (q.layer === 'acoperis') {
    const a = q.geometry.attributes.position.array
    for (let i = 0; i < a.length; i += 9) {
      tri.a.fromArray(a, i); tri.b.fromArray(a, i + 3); tri.c.fromArray(a, i + 6)
      for (const b of boxes) if (!hit.has(b) && b.intersectsTriangle(tri)) hit.add(b)
    }
  }
  return hit.size
}
describe('pergola', () => {
  for (const floors of [1, 2] as const) for (const roof of ['doua-ape', 'patru-ape', 'o-apa', 'terasa'] as RoofType[]) it(`nu e tăiată de acoperiș: ${roof}, ${floors === 1 ? 'parter' : 'cu etaj'}`, () => {
    const [lo, hi] = LIMITS.pitch(roof), bad: string[] = []
    for (const pitch of new Set([lo, Math.round((lo + hi) / 2), hi])) for (const insulationCm of [5, 30]) for (const [width, depth] of [[9, 8], [18, 11]]) {
      const n = pergolaHits(normalize({ ...DEFAULT_PARAMS, annex: 'pergola', floors, roof, pitch, insulationCm, width, depth }))
      if (n) bad.push(`${pitch}°, izolație ${insulationCm} cm, ${width} × ${depth} m: ${n} piese`)
    }
    expect(bad).toEqual([])
  }, 30000)
  for (const floors of [1, 2] as const) it(`nu e tăiată de tabla care coboară pe pereți: ${floors === 1 ? 'parter' : 'cu etaj'}`, () => {
    for (const pitch of [22, 34, 46]) for (const insulationCm of [5, 30]) expect(pergolaHits(normalize({ ...DEFAULT_PARAMS, annex: 'pergola', floors, pitch, insulationCm, cover: 'tabla', coverDown: true })), `${pitch}°`).toBe(0)
  }, 30000)
})

/** Punctele învelitorii dintr-un strat al casei. */
function sheet(h: Partial<HouseParams>, layer: string, mat = 'roofing') {
  const b = buildHouse(normalize({ ...DEFAULT_PARAMS, ...h })), out: [number, number, number][] = []
  for (const q of b.parts) if (q.layer === layer && q.mat === mat) { const a = q.geometry.attributes.position.array; for (let i = 0; i < a.length; i += 3) out.push([a[i], a[i + 1], a[i + 2]]) }
  return { pts: out, outer: b.outer }
}
describe('tabla fălțuită', () => {
  it('are falțuri pe ambele fețe, doar când e aleasă', () => {
    const metal = sheet({ cover: 'tabla' }, 'acoperis', 'seam').pts
    expect(sheet({}, 'acoperis', 'seam').pts).toEqual([])
    // casa are peste 13 m: cel puțin 20 de falțuri pe fiecare față, 36 de vârfuri fiecare
    for (const s of [-1, 1]) expect(metal.filter(p => p[2] * s > 0).length).toBeGreaterThanOrEqual(20 * 36)
  })
  it('coboară pe pereții lungi doar la acoperișul în două ape, din tablă', () => {
    for (const h of [{}, { cover: 'tabla' }, { coverDown: true }, { cover: 'tabla', coverDown: true, roof: 'patru-ape' }, { cover: 'tabla', coverDown: true, roof: 'terasa' }] as Partial<HouseParams>[]) expect(sheet(h, 'izolatie').pts).toEqual([])
    expect(sheet({ cover: 'tabla', coverDown: true }, 'izolatie').pts.length).toBeGreaterThan(0)
  })
  it('trece de pe acoperiș pe perete fără treaptă, la orice pantă', () => {
    for (const pitch of [22, 30, 38, 46]) for (const floors of [1, 2] as const) {
      const h: Partial<HouseParams> = { cover: 'tabla', coverDown: true, pitch, floors, annex: 'fara' }, wall = sheet(h, 'izolatie'), roof = sheet(h, 'acoperis')
      for (const s of [-1, 1]) {
        // fața tablei, fără falțuri, e la 7 cm de perete
        const face = wall.outer.z + 0.07, top = Math.max(...wall.pts.filter(p => Math.abs(p[2] * s - face) < 1e-3).map(p => p[1])), edge = roof.pts.filter(p => Math.abs(p[2] * s - face) < 1e-3).map(p => p[1])
        expect(Math.min(...edge.map(y => Math.abs(y - top))), `${pitch}°`).toBeLessThan(0.002)
        expect(Math.min(...wall.pts.filter(p => p[2] * s > 0).map(p => p[1]))).toBeCloseTo(0, 2)
      }
    }
  })
})

const PITCHED: RoofType[] = ['doua-ape', 'patru-ape', 'o-apa']
describe('lemnul de sub acoperiș', () => {
  for (const roof of PITCHED) it(`îmbracă streașina pe toate laturile: ${roof}`, () => {
    for (const floors of [1, 2] as const) {
      const { pts, outer } = sheet({ roof, floors, annex: 'fara', pitch: LIMITS.pitch(roof)[0] }, 'acoperis', 'lining')
      for (const s of [-1, 1]) { expect(Math.max(...pts.map(p => p[0] * s)) - outer.x).toBeGreaterThan(0.6); expect(Math.max(...pts.map(p => p[2] * s)) - outer.z).toBeGreaterThan(0.85) }
      // doar afară: înăuntru e tavanul
      expect(pts.filter(p => Math.abs(p[0]) < outer.x - 0.02 && Math.abs(p[2]) < outer.z - 0.02)).toEqual([])
    }
  })
  it('streașina lasă loc de trecut la parter, la orice pantă', () => {
    for (const roof of PITCHED) for (const pitch of [22, 36, 46]) expect(Math.min(...sheet({ roof, floors: 1, pitch, annex: 'fara' }, 'acoperis', 'lining').pts.map(p => p[1])), `${roof} ${pitch}°`).toBeGreaterThan(2.09)
  })
  it('terasa și tabla care coboară pe pereți nu au streașină din lemn', () => {
    for (const h of [{ roof: 'terasa' }, { cover: 'tabla', coverDown: true }] as Partial<HouseParams>[]) expect(sheet(h, 'acoperis', 'lining').pts).toEqual([])
    expect(sheet({ roof: 'terasa' }, 'finisaje', 'lining').pts).toEqual([])
  })
  it('tavanul urmează panta, sub căpriori', () => {
    for (const roof of PITCHED) for (const [width, depth] of [[9, 11], [16, 8]]) for (const pitch of LIMITS.pitch(roof)) {
      const h: Partial<HouseParams> = { roof, width, depth, pitch }, { pts, outer } = sheet(h, 'finisaje', 'lining'), tan = Math.tan((pitch * Math.PI) / 180), base = 2.95 + 2.72
      // cât e fața de jos a căpriorilor deasupra unui punct
      const y = ([x, , z]: [number, number, number]) => base + tan * (roof === 'o-apa' ? z + outer.z : roof === 'doua-ape' ? outer.z - Math.abs(z) : Math.min(outer.z - Math.abs(z), outer.x - Math.abs(x)))
      const gaps = pts.map(p => y(p) - p[1])
      expect(Math.min(...gaps)).toBeGreaterThan(0.05); expect(Math.max(...gaps)).toBeLessThan(0.2)
      expect(Math.max(...pts.map(p => p[1])) - Math.min(...pts.map(p => p[1]))).toBeGreaterThan(tan * Math.min(width, depth) * 0.45)
    }
  })
  it('căpriorii rămân sub învelitoare și când casa e mai lată decât lungă', () => {
    for (const [width, depth] of [[9, 11], [16, 8]]) {
      const h: Partial<HouseParams> = { roof: 'patru-ape', width, depth, annex: 'fara' }
      expect(Math.max(...sheet(h, 'acoperis', 'wood').pts.map(p => p[1]))).toBeLessThan(Math.max(...sheet(h, 'acoperis').pts.map(p => p[1])))
    }
  })
  it('vederea spre tavan privește de mai jos decât panta', () => {
    for (const roof of PITCHED) for (const pitch of LIMITS.pitch(roof)) for (const floors of [1, 2] as const) {
      const built = buildHouse(normalize({ ...DEFAULT_PARAMS, roof, pitch, floors })), f = frame({ built, view: 'interior', level: floors - 1, vault: true, size: { width: 1440, height: 900 }, inset: {}, zoom: 1 })
      const s = built.vault!.slope
      // fața de jos a tavanului din nord are normala (0, -cos, sin): camera trebuie să stea în fața ei
      expect(-Math.cos(s) * (f.eye[1] - f.ty) + Math.sin(s) * f.eye[2], `${roof} ${pitch}°`).toBeGreaterThan(0)
    }
    expect(buildHouse({ ...DEFAULT_PARAMS, roof: 'terasa' }).vault).toBeNull()
  })
})

describe('frontonul din sticlă', () => {
  it('urmează panta la orice înclinare și ajunge la tavan', () => {
    for (let pitch = LIMITS.pitch('doua-ape')[0]; pitch <= LIMITS.pitch('doua-ape')[1]; pitch += 4) for (const h of [{ floors: 1 }, { floors: 2, depth: 11, wall: 'lemn', insulationCm: 5 }, { floors: 2, depth: 8, width: 9, insulationCm: 30 }] as Partial<HouseParams>[]) {
      const q: Partial<HouseParams> = { ...h, pitch, gableGlass: true }, { pts, outer } = sheet(q, 'ferestre', 'mullion'), slope = (pitch * Math.PI) / 180, floor = ((h.floors ?? 2) - 1) * 2.95
      const under = (z: number) => floor + 2.72 + (outer.z - Math.abs(z)) * Math.tan(slope) - 0.12 / Math.cos(slope)
      expect(Math.max(...pts.map(p => p[0]))).toBeLessThan(0) // doar la vest
      expect(Math.max(...pts.map(p => p[1] - under(p[2]))), `${pitch}°`).toBeLessThan(1e-3)
      // coama și ambele capete ating tavanul
      const ends = Math.max(...pts.map(p => p[2]))
      for (const z of [0, ends, -ends]) expect(Math.min(...pts.filter(p => Math.abs(p[2] - z) < 1e-3).map(p => under(z) - p[1])), `${pitch}° la ${z}`).toBeLessThan(1e-3)
    }
  })
  it('aria din calcule e aria golului desenat', () => {
    for (const pitch of [22, 36, 46]) for (const floors of [1, 2] as const) {
      const h = normalize({ ...DEFAULT_PARAMS, gableGlass: true, pitch, floors }), wall = makePlan(h).outer.find(o => o.openings[0]?.kind === 'gable')!, pane = sheet(h, 'ferestre', 'mullion').pts, floor = (floors - 1) * 2.95
      const ends = Math.max(...pane.map(p => p[2])), at = (z: number) => Math.max(...pane.filter(p => Math.abs(p[2] - z) < 1e-3).map(p => p[1])) - floor
      const drawn = ends * (at(ends) + at(0)), counted = wall.openings.reduce((s, o) => s + openingArea(o), 0)
      // montantul din dreptul peretelui despărțitor, de 16 cm, nu e numărat ca sticlă
      expect(drawn - counted).toBeGreaterThan(0); expect(drawn - counted).toBeLessThan(0.16 * at(0) + 0.01)
    }
  })
  it('apare doar la două ape', () => { for (const roof of ['patru-ape', 'o-apa', 'terasa'] as RoofType[]) expect(sheet({ roof, gableGlass: true }, 'ferestre', 'mullion').pts).toEqual([]) })
})

describe('piatra', () => {
  it('apare doar când e aleasă: coș, plus garajul sau capătul de est al parterului', () => {
    for (const mat of ['fieldstone', 'chimney']) for (const layer of ['pereti', 'izolatie']) expect(sheet({}, layer, mat).pts).toEqual([])
    for (const roof of [...PITCHED, 'terasa'] as RoofType[]) for (const floors of [1, 2] as const) {
      expect(sheet({ stone: true, roof, floors }, 'pereti', 'chimney').pts.length).toBeGreaterThan(0)
      const { pts, outer } = sheet({ stone: true, roof, floors, annex: 'fara' }, 'izolatie', 'fieldstone')
      expect(Math.max(...pts.map(p => p[0]))).toBeCloseTo(outer.x + 0.05, 3)
      if (floors === 2) expect(Math.max(...pts.map(p => p[1]))).toBeCloseTo(2.95, 3) // doar parterul
      expect(sheet({ stone: true, roof, floors, annex: 'garaj' }, 'pereti', 'fieldstone').pts.length).toBeGreaterThan(0)
    }
  })
  it('coșul iese peste învelitoare și nu acoperă ferestre', () => {
    for (const roof of [...PITCHED, 'terasa'] as RoofType[]) for (const pitch of LIMITS.pitch(roof)) for (const floors of [1, 2] as const) for (const [w, d] of [[9, 8], [12.4, 9], [18, 11], [9, 11]]) for (const gableGlass of [false, true]) {
      const h = normalize({ ...DEFAULT_PARAMS, stone: true, roof, pitch, floors, width: w, depth: d, gableGlass, glazing: 1 }), plan = makePlan(h), { chimney: c } = stoneOf(h, plan)!, name = `${roof} ${pitch}° ${floors} ${h.width}x${h.depth}`
      expect(c.width, name).toBeGreaterThan(0.5)
      for (const o of plan.outer.filter(o => o.side === c.side).flatMap(o => o.openings)) expect(o.at > c.at + c.width / 2 || o.at + o.width < c.at - c.width / 2, name).toBe(true)
      const near = sheet(h, 'acoperis', roof === 'terasa' ? 'facade' : 'roofing').pts, b = buildHouse(h)
      const x = c.side === 'vest' ? -b.outer.x : c.at - h.width / 2, z = c.side === 'vest' ? c.at - h.depth / 2 : -b.outer.z
      const local = Math.max(0, ...near.filter(p => Math.hypot(p[0] - x, p[2] - z) < 0.6).map(p => p[1]))
      expect(c.top, name).toBeGreaterThan(local + 0.4)
    }
  }, 30000)
})

/** Punctele unei părți din casă, cu cutia care le cuprinde. */
const bounds = (pts: [number, number, number][]) => new THREE.Box3().setFromPoints(pts.map(p => new THREE.Vector3(...p)))
const SIZES = ([1, 2] as const).flatMap(floors => { const [a, b] = LIMITS.width(floors), out: Partial<HouseParams>[] = []; for (let width = a; width <= b + 1e-6; width += 1) for (const depth of [8, 9.4, 11]) out.push({ floors, width, depth }); return out })
describe('terasa', () => {
  it('e exact cât fațada, la orice mărime a casei', () => {
    for (const [i, s] of SIZES.entries()) {
      const insulationCm = i % 2 ? 5 : 30, { pts, outer } = sheet({ ...s, insulationCm, terrace: true, annex: 'fara' }, 'finisaje', 'deck'), b = bounds(pts.filter(p => p[1] < 0)), name = JSON.stringify({ ...s, insulationCm })
      expect(b.min.x, name).toBeCloseTo(-outer.x, 4); expect(b.max.x, name).toBeCloseTo(outer.x, 4); expect(b.min.z, name).toBeCloseTo(outer.z, 4)
      // sub pardoseala casei, dar cu tot cu treaptă rămâne pe teren
      expect(b.max.y).toBeCloseTo(-0.03, 4); expect(b.max.z).toBeLessThan(outer.z + 4.6)
    }
  }, 30000)
  it('apare doar când e aleasă', () => { expect(sheet({ annex: 'fara' }, 'finisaje', 'deck').pts).toEqual([]) })
})
describe('balconul', () => {
  const ROOFS: Partial<HouseParams>[] = [...PITCHED, 'terasa' as const].flatMap(roof => LIMITS.pitch(roof as RoofType).map(pitch => ({ roof: roof as RoofType, pitch })))
  it('nu apare la casele doar cu parter', () => {
    for (const roof of [...PITCHED, 'terasa'] as RoofType[]) { const h = normalize({ ...DEFAULT_PARAMS, floors: 1, roof }), key = (p: HouseParams) => buildHouse(p).parts.map(q => `${q.key} ${q.geometry.attributes.position.count}`); expect(key({ ...h, balcony: true })).toEqual(key(h)) }
  })
  it('se iese pe el din dormitorul principal, la orice mărime', () => {
    for (const s of SIZES.filter(s => s.floors === 2)) for (const gableGlass of [false, true]) {
      const plan = makePlan(normalize({ ...DEFAULT_PARAMS, ...s, gableGlass, balcony: true })), { room, door } = plan.balcony!, r = plan.rooms.find(r => r.id === room)!, name = JSON.stringify({ ...s, gableGlass })
      expect(r).toMatchObject({ level: 1, kind: 'dormitor', x0: 0 }); expect(door.width, name).toBeGreaterThanOrEqual(0.8)
      expect(door.at, name).toBeGreaterThanOrEqual(r.z0); expect(door.at + door.width, name).toBeLessThanOrEqual(r.z1)
      const o = plan.outer.find(o => o.side === 'vest' && o.level === 1)!.openings.find(o => o.room === room)!
      expect(o.sill).toBe(0); expect(o.at, name).toBeLessThanOrEqual(door.at + 1e-6); expect(o.at + o.width, name).toBeGreaterThanOrEqual(door.at + door.width - 1e-6)
    }
  })
  it('e acoperit pe toată suprafața, cu loc de stat în picioare', () => {
    const down = new THREE.Vector3(0, 1, 0), tri = [0, 3, 6].map(() => new THREE.Vector3()), hit = new THREE.Vector3()
    for (const h of [...ROOFS, { cover: 'tabla', coverDown: true, pitch: 46 }, { cover: 'tabla', coverDown: true, pitch: 22 }] as Partial<HouseParams>[]) for (const [width, depth] of [[9, 11], [16, 8]]) {
      const b = buildHouse(normalize({ ...DEFAULT_PARAMS, ...h, width, depth, balcony: true })), roof = b.parts.filter(q => q.layer === 'acoperis')
      for (const dx of [0.1, 0.75, 1.45]) for (const s of [-0.98, -0.5, 0.01, 0.5, 0.98]) {
        const ray = new THREE.Ray(new THREE.Vector3(-b.outer.x - dx, 2.95, s * b.outer.z), down); let low = Infinity
        for (const q of roof) { const a = q.geometry.attributes.position.array; for (let i = 0; i < a.length; i += 9) { tri.forEach((v, j) => v.fromArray(a, i + 3 * j)); if (ray.intersectTriangle(tri[0], tri[1], tri[2], false, hit)) low = Math.min(low, hit.y - 2.95) } }
        const name = `${JSON.stringify(h)} la ${dx}, ${s}`; expect(low, name).toBeGreaterThan(2.1); expect(low, name).toBeLessThan(Infinity)
      }
    }
  })
  it('are balustradă din sticlă pe toate laturile deschise', () => {
    for (const roof of ['doua-ape', 'patru-ape'] as const) {
      const { pts, outer } = sheet({ roof, balcony: true }, 'finisaje', 'pane'), b = bounds(pts)
      expect(b.min.x).toBeLessThan(-outer.x - 1.4); expect(b.max.x).toBeCloseTo(-outer.x, 3); expect(b.max.z).toBeGreaterThan(outer.z - 0.1); expect(b.min.z).toBeLessThan(0.1 - outer.z)
      expect(b.max.y - 2.92).toBeCloseTo(1, 3)
      expect(sheet({ roof }, 'finisaje', 'pane').pts).toEqual([])
    }
  })
  it('stâlpii ajung până la acoperiș, fără să treacă prin el', () => {
    for (const h of ROOFS) {
      const { pts, outer } = sheet({ ...h, balcony: true, annex: 'fara' }, 'structura', 'frame'), top = Math.max(...pts.map(p => p[1])), cover = sheet({ ...h, balcony: true }, 'acoperis', h.roof === 'terasa' || h.roof === 'patru-ape' ? 'membrane' : 'roofing').pts
      expect(pts.length).toBe(4 * 36); expect(Math.max(...pts.map(p => p[0]))).toBeLessThan(-outer.x)
      expect(top).toBeLessThan(Math.max(...cover.map(p => p[1])))
    }
  })
  it('coșul din piatră îi face loc', () => { const h = normalize({ ...DEFAULT_PARAMS, stone: true, balcony: true }); expect(stoneOf(h, makePlan(h))!.chimney.side).toBe('nord') })
})
