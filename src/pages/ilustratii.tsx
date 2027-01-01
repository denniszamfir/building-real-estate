import { useThree } from '@react-three/fiber'
import { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import * as THREE from 'three'
import type { ModuleId } from '../content/types.ts'
import { STOREY } from '../engine/plan.ts'
import { GROUND as G, type Built } from '../house/build.ts'
import type { SceneProps } from '../house/HouseScene.tsx'
import { Plan2D } from '../house/Plan2D.tsx'
import css from '../house/plan2d.css?inline'
import { Ball, Body, Box, CASA, Line, Rod, type Paint, type V3 } from '../ui/desene/macheta.tsx'

/** Ilustrația unui modul: casa-model oprită la etapa lui, cu obiectele despre care vorbesc lecțiile. Nu ține de progres. */
export interface Ilustratie {
  /** ce se vede, pentru cine nu vede desenul */
  alt: string
  house: Pick<SceneProps, 'upTo' | 'view' | 'level' | 'cutAt' | 'hide' | 'peel' | 'shot' | 'extra'>
}

const HARTIE = '#fdfdfb', CERNEALA = '#3b4145'
/** Păstrează doar partea în care `x`·nx + `z`·nz < c, în metri de la mijlocul casei. */
const pana = (nx: number, nz: number, c: number) => new THREE.Plane(new THREE.Vector3(-nx, 0, -nz), c).normalize()

// ---------- obiecte de șantier ----------
/** Paletă cu rânduri de `n` bucăți; ultimul rând e început. */
function Palet({ x, z, m, n = 5, h = 0.24, rows = 4, w = 1.5, d = 1.1 }: { x: number; z: number; m: Paint; n?: number; h?: number; rows?: number; w?: number; d?: number }) {
  const s = w / n, gap = 0.012, x0 = x - w / 2, z0 = z - d / 2
  return <>
    {[0, 1, 2].map(i => { const a = x0 + (i * (w - 0.12)) / 2; return <Box key={i} a={[a, G, z0]} b={[a + 0.12, G + 0.1, z0 + d]} m="wood" /> })}<Box a={[x0, G + 0.1, z0]} b={[x0 + w, G + 0.14, z0 + d]} m="wood" />
    {Array.from({ length: rows }, (_, r) => Array.from({ length: r === rows - 1 ? Math.ceil(n / 2) : n }, (_, i) => [0, 1].map(j => {
      const y = G + 0.14 + r * h
      return <Box key={`${r}/${i}/${j}`} a={[x0 + i * s + gap, y + gap, z0 + (j * d) / 2 + gap]} b={[x0 + (i + 1) * s - gap, y + h, z0 + ((j + 1) * d) / 2 - gap]} m={m} />
    })))}
  </>
}
/** Schelă pe două niveluri, lipită de peretele de sud, între `x0` și `x1`. */
function Schela({ x0, x1, z }: { x0: number; x1: number; z: number }) {
  const n = Math.max(1, Math.round((x1 - x0) / 2.2)), xs = Array.from({ length: n + 1 }, (_, i) => x0 + ((x1 - x0) * i) / n), out = z + 0.9, r = 0.028
  return <>
    {xs.flatMap(x => [z, out].map(q => <Rod key={`${x}/${q}`} a={[x, G, q]} b={[x, G + 5, q]} r={r} m="steel" />))}
    {[G + 2, G + 4].map(y => <group key={y}><Box a={[x0, y - 0.05, z + 0.03]} b={[x1, y, out - 0.03]} m="wood" />{[0.5, 1].map(h => <Rod key={h} a={[x0, y + h, out]} b={[x1, y + h, out]} r={r} m="steel" />)}
      <Rod a={[xs[0], y - 2, out]} b={[xs[1], y, out]} r={0.02} m="steel" /><Rod a={[xs[n - 1], y, out]} b={[xs[n], y - 2, out]} r={0.02} m="steel" /></group>)}
  </>
}
const Gramada = ({ x, z, r, h, m }: { x: number; z: number; r: number; h: number; m: Paint }) => <>{[[0, 0, 1], [0.7, 0.3, 0.68], [-0.6, -0.25, 0.6]].map(([a, c, k]) => <Rod key={k} a={[x + a * r, G, z + c]} b={[x + a * r, G + h * k, z + c]} r={r * k} r2={r * k * 0.12} m={m} />)}</>
const Copac = ({ x, z, s = 1 }: { x: number; z: number; s?: number }) => <><Rod a={[x, G, z]} b={[x, G + 1.5 * s, z]} r={0.09 * s} r2={0.06 * s} m="wood" />
  {[[0, 2.1, 0, 0.85], [0.5, 1.8, 0.2, 0.6], [-0.45, 1.9, -0.25, 0.62], [0.1, 2.65, -0.1, 0.58]].map(([a, y, c, r]) => <Ball key={y} at={[x + a * s, G + y * s, z + c * s]} r={r * s} m="leaf" />)}</>

// ---------- scenele ----------
function Teren({ b: { outer: { x, z } } }: { b: Built }) {
  const X = x + 3.7, Z = z + 4.1, y = G + 0.5, c: V3[] = [[-X, y, -Z], [X, y, -Z], [X, y, Z], [-X, y, Z], [-X, y, -Z]], px = -2.9, pz = Z - 0.9, W = 0.06, f = pz + 0.07
  return <>
    {c.slice(0, 4).map(([a, , q]) => <group key={`${a}/${q}`}><Rod a={[a, G, q]} b={[a, G + 0.95, q]} r={0.06} m="wood" /><Ball at={[a, G + 1, q]} r={0.11} m={HARTIE} /></group>)}<Line pts={c} r={0.022} m={CERNEALA} />
    {/* locul casei */}
    {[-1, 1].map(s => <group key={s}><Box a={[-x - W, G, s * z - W]} b={[x + W, G + 0.02, s * z + W]} m="#ffffff" /><Box a={[s * x - W, G, -z + W]} b={[s * x + W, G + 0.02, z - W]} m="#ffffff" /></group>)}
    <Copac x={-X + 1.3} z={-Z + 1.6} s={1.25} /><Copac x={-X + 3.4} z={-Z + 1.2} s={0.9} /><Copac x={X - 1.5} z={-Z + 1.5} s={1.1} />
    {/* forajul geotehnic și straturile scoase din el */}
    {[0.5, 2.6, 4.7].map(a => <Rod key={a} a={[1 + Math.cos(a) * 1.05, G, Math.sin(a) * 1.05]} b={[1, G + 2.7, 0]} r={0.045} m="steel" />)}<Rod a={[1, G, 0]} b={[1, G + 2.5, 0]} r={0.07} m="steel" /><Rod a={[1, G, 0]} b={[1, G + 0.03, 0]} r={0.26} m="soil" />
    <Box a={[2.3, G, 0.7]} b={[4.1, G + 0.06, 1.3]} m="wood" />{(['grass', 'soil', 'sand', 'gravel'] as const).map((m, i) => <Rod key={m} a={[2.4 + i * 0.4, G + 0.15, 1]} b={[2.78 + i * 0.4, G + 0.15, 1]} r={0.1} m={m} />)}
    {/* panoul de șantier */}
    {[-0.8, 0.8].map(s => <Rod key={s} a={[px + s, G, pz]} b={[px + s, G + 2, pz]} r={0.045} m="wood" />)}<Box a={[px - 1.1, G + 0.85, pz]} b={[px + 1.1, G + 2.15, pz + 0.06]} m={HARTIE} /><Box a={[px - 1.1, G + 1.85, pz + 0.06]} b={[px + 1.1, G + 2.15, f]} m="#15181a" />
    {[1.3, 1.65, 1.3].map((w, i) => <Box key={i} a={[px - 0.9, G + 1.6 - i * 0.22, pz + 0.06]} b={[px - 0.9 + w, G + 1.67 - i * 0.22, f]} m={CERNEALA} />)}
  </>
}

/** Planul cotat al casei-model, desenat o singură dată. Imaginea nu vede stilurile paginii, deci le primește în ea. */
let plan: Promise<{ map: THREE.Texture; box: number[] }> | undefined
const Gata = ({ then }: { then: () => void }) => { useEffect(then, []); return <Plan2D params={CASA} level={0} /> }
const deseneaza = () => plan ??= new Promise<SVGSVGElement>(ok => { const host = document.createElement('div'), root = createRoot(host); root.render(<Gata then={() => { ok(host.querySelector('svg')!.cloneNode(true) as SVGSVGElement); setTimeout(() => root.unmount()) }} />) }).then(async svg => {
  const page = getComputedStyle(document.documentElement), box = svg.getAttribute('viewBox')!.split(' ').map(Number), width = 2400, height = Math.round((width * box[3]) / box[2])
  const style = document.createElementNS(svg.namespaceURI, 'style'); style.textContent = `${css.replace(/var\((--[\w-]+)\)/g, (_, v) => page.getPropertyValue(v).trim())} .plan2d { width: ${width}px; height: ${height}px; } text { font-family: Helvetica, Arial, sans-serif; }`
  svg.prepend(style); svg.setAttribute('width', `${width}`); svg.setAttribute('height', `${height}`)
  const im = new Image(); im.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(svg))}`; await im.decode()
  const c = document.createElement('canvas'), x = c.getContext('2d')!; c.width = width; c.height = height; x.fillStyle = HARTIE; x.fillRect(0, 0, width, height); x.drawImage(im, 0, 0, width, height)
  const map = new THREE.CanvasTexture(c); map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = 16
  return { map, box }
}).catch(e => { plan = undefined; throw e })
/** Foaia de sub pereți, la aceeași scară cu ei. */
function Foaie() {
  const [t, set] = useState<{ map: THREE.Texture; box: number[] }>(), invalidate = useThree(s => s.invalidate)
  useEffect(() => { let on = true; deseneaza().then(q => { if (on) { set(q); invalidate() } }, () => {}); return () => { on = false } }, [invalidate])
  if (!t) return null
  const [x, z, w, d] = t.box, cx = x + w / 2 - CASA.width / 2, cz = z + d / 2 - CASA.depth / 2
  return <><Box a={[cx - w / 2, -0.06, cz - d / 2]} b={[cx + w / 2, 0, cz + d / 2]} m={HARTIE} /><mesh position={[cx, 0.006, cz]} rotation-x={-Math.PI / 2} receiveShadow><planeGeometry args={[w, d]} /><meshStandardMaterial map={t.map} roughness={0.95} /></mesh></>
}

/** Mustățile din placă, din care cresc stâlpișorii, și pământul scos din groapă. */
const Armaturi = ({ b: { outer: { x, z } } }: { b: Built }) => <>
  {[-1, 1].flatMap(s => [-1, -0.33, 0.33].flatMap(q => [-0.07, 0.07].flatMap(i => [-0.07, 0.07].map(j => { const a = s * (x - 0.3) + i, c = q * (z - 0.3) + j; return <Rod key={`${a}/${c}`} a={[a, 0, c]} b={[a, 0.9, c]} r={0.016} m="steel" /> }))))}
  <Gramada x={x + 2.4} z={-z + 0.5} r={1.5} h={1.3} m="soil" /><Gramada x={-x - 2.5} z={-1} r={1.1} h={0.9} m="gravel" />
</>

/** De unde începe fiecare strat al acoperișului, spre est. */
const SCANDURA = 2.3
/** Căpriorii, coama și cosoroabele, acolo unde scândura e scoasă. */
function Capriori({ b: { outer: { x: ox, z: oz } } }: { b: Built }) {
  const tan = Math.tan((CASA.pitch * Math.PI) / 180), y = (z: number) => STOREY * CASA.floors - 0.13 + (oz - z) * tan, end = ox + 0.6, n = Math.floor((end - SCANDURA - 0.1) / 0.62) + 1, low = oz - 0.3
  return <>
    {Array.from({ length: n }, (_, i) => SCANDURA + 0.1 + i * 0.62).flatMap(x => [-1, 1].map(s => <Body key={`${x}/${s}`} id={`${x}/${s}`} m="wood" make={() => {
      const A = new THREE.Vector3(x, y(0), 0), B = new THREE.Vector3(x, y(oz + 0.55), s * (oz + 0.55)), d = B.clone().sub(A), mid = A.clone().add(B).multiplyScalar(0.5)
      return new THREE.BoxGeometry(0.09, 0.2, d.length()).lookAt(d.normalize()).translate(mid.x, mid.y, mid.z)
    }} />))}
    <Box a={[SCANDURA, y(0) - 0.3, -0.08]} b={[end, y(0) - 0.08, 0.08]} m="wood" />{[-1, 1].map(s => <Box key={s} a={[SCANDURA, y(low) - 0.28, s * (low - 0.18)]} b={[end, y(low) - 0.08, s * low]} m="wood" />)}
  </>
}

const MOLOZ = ['#b8603f', '#b9bcb8', '#a9522f', '#d8d4ca'] as const
function Container({ x, z }: { x: number; z: number }) {
  const m = '#4f6470', w = 1.5, d = 0.8, t = 0.04, y = G + 0.2
  return <><Box a={[x - w, G + 0.1, z - d]} b={[x + w, y, z + d]} m={m} />
    {[-1, 1].map(s => <group key={s}><Box a={[x - w - t, y, z + s * d - t]} b={[x + w + t, G + 1.1, z + s * d + t]} m={m} /><Box a={[x + s * w - t, y, z - d + t]} b={[x + s * w + t, G + 1.1, z + d - t]} m={m} /></group>)}
    <Box a={[x - w + t, y, z - d + t]} b={[x + w - t, G + 0.8, z + d - t]} m="#b9bcb8" />
    {Array.from({ length: 16 }, (_, i) => <Body key={i} id={`moloz${i}`} m={MOLOZ[i % 4]} make={() => new THREE.BoxGeometry(0.42, 0.24, 0.26).applyMatrix4(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(i, i * 2.1, i * 0.7))).translate(x - 1.15 + (i % 7) * 0.38, G + 0.88 + (i % 3) * 0.12, z - 0.45 + ((i * 7) % 5) * 0.22)} />)}
  </>
}

const XRAY = ['electric', 'sanitare', 'incalzire', 'ventilatie'], doar = (...on: string[]) => XRAY.filter(l => !on.includes(l))
export const SCENE: Partial<Record<ModuleId, Ilustratie>> = {
  teren: { alt: 'Un teren gol, cu marginile trase cu sfoară, locul casei desenat pe iarbă, un foraj și un panou de șantier.',
    house: { upTo: 'teren', view: 'exterior', hide: ['trasare'], shot: { to: [0, 0.1, 0], dir: [0.75, 0.62, 1], w: 27, h: 15 }, extra: b => <Teren b={b} /> } },
  proiect: { alt: 'Planul cotat al parterului, pe o foaie, cu pereții ridicați din el.',
    house: { upTo: 'ferestre', view: 'interior', level: -0.2, hide: ['teren', 'capac', 'trasare', 'fundatie', 'izolatie', 'acoperis', 'plansee'], shot: { to: [-0.5, 0, 1.2], dir: [0.5, 1.15, 1], w: 17.5, h: 13 }, extra: () => <Foaie /> } },
  fundatie: { alt: 'Pământul tăiat, ca să se vadă talpa, pietrișul, izolația și placa de beton.',
    house: { upTo: 'fundatie', view: 'sectiune', cutAt: 0.66, hide: ['trasare'], shot: { to: [0, -0.8, 0], dir: [0.5, 0.5, 1], w: 24, h: 12 }, extra: b => <Armaturi b={b} /> } },
  structura: { alt: 'Casa cu zidurile din cărămidă și stâlpișorii din beton, o schelă, un palet de cărămidă și unul de BCA.',
    house: { upTo: 'plansee', view: 'exterior', shot: { to: [0, 2, 0], dir: [0.8, 0.45, 1], w: 23, h: 16 }, extra: b => <><Schela x0={-b.outer.x + 0.4} x1={-0.4} z={b.outer.z + 0.25} /><Palet x={1.8} z={b.outer.z + 2.6} m="hollowbrick" /><Palet x={4} z={b.outer.z + 2.6} m="bca" n={3} h={0.28} /><Gramada x={b.outer.x + 2} z={1} r={1.1} h={0.85} m="sand" /></> } },
  acoperis: { alt: 'Acoperișul pe straturi: căpriori, scândură, folie și învelitoare.',
    house: { upTo: 'acoperis', view: 'exterior', shot: { to: [0, 3.4, 0], dir: [0.75, 0.62, 1], w: 20, h: 16 }, extra: b => <><Palet x={3.2} z={b.outer.z + 2.8} m="rooftile" n={6} h={0.16} rows={5} /><Capriori b={b} /></>,
      peel: { 'acoperis/roofing': pana(1, 0, 0.1), 'acoperis/membrane': pana(1, 0, 1.2), 'acoperis/wood': pana(1, 0, SCANDURA), 'acoperis/lining': pana(1, 0, SCANDURA) } } },
  ferestre: { alt: 'Colțul casei decojit: zidul, izolația peste el și tencuiala, cu ferestrele montate.',
    house: { upTo: 'izolatie', view: 'exterior', shot: { to: [0, 2.9, 0], dir: [0.85, 0.34, 1], w: 20, h: 15.5 }, extra: b => <Palet x={b.outer.x + 2} z={b.outer.z + 1.6} m="mineralwool" n={2} h={0.3} />,
      peel: { 'izolatie/facade': pana(1, 1, 5.4), 'izolatie/plinth': pana(1, 1, 5.4), 'izolatie/mineralwool': pana(1, 1, 7.7) } } },
  electric: { alt: 'Casa cu raze X. Dintre instalații se văd doar cablurile, țevile de apă și scurgerea.',
    house: { upTo: 'mobilier', view: 'raze', hide: doar('electric', 'sanitare'), shot: { to: [0, 2.6, 0], dir: [-0.75, 0.42, 1], w: 19.5, h: 15 } } },
  incalzire: { alt: 'Casa cu raze X. Dintre instalații se văd doar încălzirea din pardoseală și tuburile de ventilație.',
    house: { upTo: 'mobilier', view: 'raze', hide: doar('incalzire', 'ventilatie'), shot: { to: [0, 2.6, 0], dir: [0.7, 0.5, 1], w: 18, h: 15 } } },
  finisaje: { alt: 'Parterul văzut de sus, cu pardoseli, mobilă și bucătărie.',
    house: { upTo: 'mobilier', view: 'interior', level: 0, hide: XRAY, shot: { to: [0, 0.3, 0.3], dir: [0.3, 0.95, 1], w: 19, h: 14 } } },
  renovare: { alt: 'O casă pe jumătate refăcută: o parte are fațada nouă, cealaltă are zidul gol, o schelă și un container cu moloz.',
    house: { upTo: 'izolatie', view: 'exterior', shot: { to: [0, 2.9, 0], dir: [-0.5, 0.42, 1], w: 23.5, h: 16 }, extra: b => <><Schela x0={0.3} x1={b.outer.x} z={b.outer.z + 0.3} /><Container x={3.6} z={b.outer.z + 2.9} /></>,
      peel: { 'izolatie/facade': pana(1, 0, 0), 'izolatie/plinth': pana(1, 0, 0), 'izolatie/mineralwool': pana(1, 0, 0.8) } } },
}
/** Casa-model terminată, când niciun modul nu e deschis. */
export const GATA: Ilustratie = { alt: 'Casa-model terminată, cu acoperiș, ferestre și curte.', house: { upTo: 'mobilier', view: 'exterior' } }
