import * as THREE from 'three'
import { STOREY } from '../engine/plan.ts'
import { GROUND, type Built, type Pin } from './build.ts'
import type { SceneProps, View } from './HouseScene.tsx'

export const FOV = 26
/** Cât ocupă un punct cu eticheta închisă, în pixeli, măsurat de la centrul punctului (vezi house.css). */
export const PIN_BOX = { DOT: 15, LABEL: 100, /** eticheta de lângă punct, la casa desfăcută */ SIDE: 215 }
/** Loc pentru textul din stânga, antet și butonul de jos, în pașii de lecție cu casa 3D. */
export const LESSON_INSET = { left: 480, right: 20, top: 80, bottom: 100 }
type Size = { width: number; height: number }
type Inset = NonNullable<SceneProps['inset']>

/** Un cadru ales de lecție: spre ce punct privește, din ce direcție și câți metri trebuie să încapă. */
export interface Shot { to: [number, number, number]; dir: [number, number, number]; w: number; h: number }
/** Camera pentru un cadru ales: metrii ceruți încap în zona liberă, oricât de lată e. */
export function shoot({ to: [tx, ty, tz], dir, w, h }: Shot, { width, height }: Size, { left = 0, right = 0, top = 0, bottom = 0 }: Inset = {}) {
  const fw = Math.max(40, width - left - right), fh = Math.max(40, height - top - bottom), px = Math.max(w / fw, h / fh)
  const d = new THREE.Vector3(...dir).setLength((px * height) / 2 / Math.tan((FOV * Math.PI) / 360))
  return { eye: [tx + d.x, ty + d.y, tz + d.z] as const, tx, ty, tz, shift: [(right - left) / 2, (bottom - top) / 2] as const }
}

/** De unde privește camera și cu cât se mută imaginea, ca să rămână în zona liberă casa și, dacă primește, punctele din `fit`. */
export function frame({ built, view, level, vault = false, west = false, size, inset, zoom, fit = [] }: { built: Pick<Built, 'topY' | 'outer' | 'vault' | 'pieces'>; view: View; level: number; vault?: boolean; /** din exterior, privește dinspre peretele de vest */ west?: boolean; size: Size; inset: Inset; zoom: number; fit?: Pick<Pin, 'at'>[] }) {
  const open = view === 'desfacuta', { left: l = 0, top: t = 0, bottom: b = 0 } = inset, r = (inset.right ?? 0) + (open ? PIN_BOX.SIDE : 0), { width: w, height: h } = size
  // casa desfăcută trebuie să încapă toată, de la groapă la coamă
  if (open) fit = apart(built)
  const free = Math.max(0.35, (w - l - r) / Math.max(1, h - b - t)), tall = Math.max(1, h / Math.max(200, h - b - t))
  const span = Math.max(built.outer.x * 2 + 7, (built.outer.z * 2 + 7) * 1.05), base = Math.max((span * 2.15) / free, (built.topY + 9) * 2.35) * tall * 0.92 / zoom
  // tavanul se vede doar de mai jos decât panta lui
  const low = vault && view === 'interior' && built.vault ? Math.min(0.24, built.vault.slope * 0.4) : null
  const dir = (low !== null ? new THREE.Vector3(0.3, Math.tan(low), 1) : view === 'interior' ? new THREE.Vector3(0.32, 1.35, 0.95) : view === 'sectiune' ? new THREE.Vector3(0.36, 0.3, 1) : new THREE.Vector3(west && (view === 'exterior' || open) ? -0.82 : 0.82, 0.5, 1)).normalize()
  const ty = view === 'interior' ? level * STOREY + (low !== null ? 1.4 : 0) : built.topY * 0.36
  // centrul optic stă în mijlocul zonei libere dintre panouri
  let dist = base * (open ? 0.5 : low !== null ? 1 : view === 'interior' ? 0.8 : view === 'sectiune' ? 0.92 : 1)
  const at = (sx = 0, sy = 0) => ({ eye: [dir.x * dist, ty + dir.y * dist, dir.z * dist] as const, ty, shift: [(r - l) / 2 + sx, (b - t) / 2 + sy] as const })
  // întâi mutăm imaginea cât lipsește; ne depărtăm doar dacă punctele sunt mai răsfirate decât zona liberă
  for (let i = 0; fit.length && i < 40; i++, dist *= 1.04) {
    const s = fit.map(p => onScreen(p.at, at(), size)), xs = s.map(p => p.x), ys = s.map(p => p.y)
    const x0 = Math.min(...xs) - PIN_BOX.DOT - l, x1 = Math.max(...xs) + PIN_BOX.DOT - (w - r), y0 = Math.min(...ys) - (open ? PIN_BOX.DOT : PIN_BOX.LABEL) - t, y1 = Math.max(...ys) + PIN_BOX.DOT - (h - b)
    if (x1 <= x0 && y1 <= y0) return at(Math.min(0, x0) + Math.max(0, x1), Math.min(0, y0) + Math.max(0, y1))
  }
  return at()
}

/** Colțurile casei desfăcute: jos la fața terenului, sus la acoperișul ridicat. */
export const apart = ({ topY, outer: { x, z }, pieces }: Pick<Built, 'topY' | 'outer' | 'pieces'>): Pick<Pin, 'at'>[] => [GROUND, topY + pieces.at(-1)!.lift].flatMap((y, top) => [-1, 1].flatMap(a => [-1, 1].map(b => ({ at: [a * (top ? x * 0.6 : x + 1), y, b * (top ? 0 : z + 1)] as Pin['at'] }))))

/** Depărtează etichetele la cel puțin `gap` una de alta, cât mai aproape de punctele lor. `ys` coboară. */
export function spread(ys: number[], gap: number) {
  const up: number[] = [], down: number[] = []
  ys.forEach((y, i) => { up[i] = i ? Math.min(y, up[i - 1] - gap) : y })
  for (let i = ys.length - 1; i >= 0; i--) down[i] = i < ys.length - 1 ? Math.max(ys[i], down[i + 1] + gap) : ys[i]
  return ys.map((_, i) => (up[i] + down[i]) / 2)
}

/** Unde cade un punct pe ecran, cu încadrarea dată. */
export function onScreen(at: Pin['at'], f: { eye: readonly [number, number, number]; ty: number; shift: readonly [number, number] }, { width, height }: Size) {
  const c = new THREE.PerspectiveCamera(FOV, width / height, 0.5, 200)
  c.position.set(...f.eye); c.lookAt(0, f.ty, 0); c.updateMatrixWorld()
  const v = new THREE.Vector3(...at).project(c)
  return { x: ((v.x + 1) / 2) * width - f.shift[0], y: ((1 - v.y) / 2) * height - f.shift[1] }
}
