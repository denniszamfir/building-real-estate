import { CameraControls, ContactShadows } from '@react-three/drei'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import * as THREE from 'three'
import type { HouseLayer } from '../../content/types.ts'
import { MODEL_HOUSE, type HouseParams } from '../../engine/params.ts'
import { scaleOf, worldUv, type Built, type Mat } from '../../house/build.ts'
import { FOV, shoot, type Shot } from '../../house/frame.ts'
import HouseScene, { backdrop, Finish, GL, SteadyControls, Studio, type View } from '../../house/HouseScene.tsx'
import { solid, sunny } from '../../house/materials.ts'
import { calm } from '../../lib/motion.ts'
import type { PicProps } from './Pic.tsx'

/** Desenele 3D ale lecțiilor: casa de pe prima pagină sau machete tăiate, din aceleași materiale și în aceeași lumină. */
export type V3 = [number, number, number]
/** Desenele unui modul. Fișierul lui le exportă ca `pics`, iar `Pic.tsx` le găsește singur. */
export type Pics = Record<string, (p: PicProps) => ReactNode>
export const EMBER = '#ff6a24', INK = '#15181a', APA = '#4a93c9', GEAM = '#9cc3d6'
/** Casa-model, fără anexe, ca să se vadă doar ce explică lecția. */
export const CASA: HouseParams = { ...MODEL_HOUSE, annex: 'fara', interior: 'scandinav' }
export const PARTER: HouseParams = { ...CASA, floors: 1, width: 11, depth: 8 }

const cache = new Map<string, THREE.Material>()
/** Un material din casă, `sun` pentru piesa explicată sau o culoare simplă. */
const paint = (m: string, o: number) => {
  const id = `${m}/${o}`
  if (!cache.has(id)) cache.set(id, m === 'sun' ? sunny() : m[0] === '#' ? new THREE.MeshStandardMaterial({ color: m, roughness: 0.75, transparent: o < 1, opacity: o, depthWrite: o === 1 }) : solid(m as Mat, CASA))
  return cache.get(id)!
}
export type Paint = Mat | 'sun' | `#${string}`
export function Body({ make, id, m, o = 1 }: { make: () => THREE.BufferGeometry; id: string; m: Paint; o?: number }) {
  const g = useMemo(() => { const q = make(), n = q.index ? q.toNonIndexed() : q; if (m !== 'sun' && m[0] !== '#') worldUv(n, scaleOf(m as Mat)); return n }, [id, m])
  useEffect(() => () => g.dispose(), [g])
  return <mesh geometry={g} material={paint(m, o)} castShadow={o === 1} receiveShadow />
}
/** Cutie dată prin două colțuri. */
export const Box = ({ a, b, m, o }: { a: V3; b: V3; m: Paint; o?: number }) => <Body id={[a, b].join()} m={m} o={o} make={() => new THREE.BoxGeometry(...a.map((v, i) => Math.abs(b[i] - v)) as V3).translate(...a.map((v, i) => (v + b[i]) / 2) as V3)} />
export const Ball = ({ at, r, m }: { at: V3; r: number; m: Paint }) => <Body id={[at, r].join()} m={m} make={() => new THREE.SphereGeometry(r, 28, 20).translate(...at)} />
/** Bară rotundă între două puncte; `r2` o face con. */
export const Rod = ({ a, b, r, r2 = r, m, o }: { a: V3; b: V3; r: number; r2?: number; m: Paint; o?: number }) => <Body id={[a, b, r, r2].join()} m={m} o={o} make={() => {
  const A = new THREE.Vector3(...a), d = new THREE.Vector3(...b).sub(A), l = d.length()
  return new THREE.CylinderGeometry(r2, r, l, 20).translate(0, l / 2, 0).applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize())).translate(...a)
}} />
export const Line = ({ pts, r = 0.04, m = EMBER }: { pts: V3[]; r?: number; m?: Paint }) => <>{pts.slice(1).map((p, i) => <Rod key={i} a={pts[i]} b={p} r={r} m={m} />)}{pts.map((p, i) => <Ball key={`b${i}`} at={p} r={r} m={m} />)}</>
export function Arrow({ a, b, r = 0.07, m = EMBER }: { a: V3; b: V3; r?: number; m?: Paint }) {
  const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A), neck = A.clone().add(d.clone().setLength(Math.max(0, d.length() - r * 4.5))).toArray() as V3
  return <><Rod a={a} b={neck} r={r} m={m} /><Rod a={neck} b={b} r={r * 2.6} r2={0.001} m={m} /></>
}
/** Placă poligonală (convexă) cu grosimea `t` spre jos. */
export const Plate = ({ pts, t = 0.12, m }: { pts: V3[]; t?: number; m: Paint }) => <Body id={[pts, t].join()} m={m} make={() => {
  const P = pts.map(p => new THREE.Vector3(...p)), n = new THREE.Vector3().crossVectors(P[1].clone().sub(P[0]), P[2].clone().sub(P[0])).normalize()
  if (n.y < 0) { P.reverse(); n.negate() }
  const Q = P.map(p => p.clone().addScaledVector(n, -t)), out: number[] = [], push = (...v: THREE.Vector3[]) => v.forEach(p => out.push(p.x, p.y, p.z))
  for (let i = 1; i < P.length - 1; i++) { push(P[0], P[i], P[i + 1]); push(Q[0], Q[i + 1], Q[i]) }
  P.forEach((p, i) => { const j = (i + 1) % P.length; push(p, Q[i], Q[j]); push(p, Q[j], P[j]) })
  const g = new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(out, 3)); g.computeVertexNormals(); return g
}} />
const AT = new THREE.Vector3()
/** Etichetă lipită de un punct din scenă. Stă în DOM, peste pânză, ca textul să rămână clar. */
export function Tag({ at, sun, children }: { at: V3; sun?: boolean; children: string }) {
  const gl = useThree(s => s.gl), invalidate = useThree(s => s.invalidate), el = useMemo(() => document.createElement('span'), [])
  useLayoutEffect(() => { gl.domElement.parentElement!.append(el); invalidate(); return () => el.remove() }, [el, gl, invalidate])
  useLayoutEffect(() => { el.className = `tag3 ${sun ? 'tag3--sun' : ''}`; el.textContent = children }, [el, sun, children])
  useFrame(({ camera, size }) => { AT.set(...at).project(camera); el.style.transform = `translate(${((AT.x + 1) / 2) * size.width}px, ${((1 - AT.y) / 2) * size.height}px) translate(-50%, -50%)`; el.style.visibility = 'visible' })
  return null
}

function Look({ shot, bottom }: { shot: Shot; bottom: number }) {
  const ref = useRef<CameraControls>(null), first = useRef(true), { width, height } = useThree(s => s.size), camera = useThree(s => s.camera) as THREE.PerspectiveCamera, scene = useThree(s => s.scene), invalidate = useThree(s => s.invalidate)
  const { eye: [x, y, z], tx, ty, tz, shift: [sx, sy] } = shoot(shot, { width, height }, { bottom })
  useLayoutEffect(() => { camera.setViewOffset(width, height, sx, sy, width, height); camera.updateProjectionMatrix() }, [camera, width, height, sx, sy])
  useEffect(() => { void ref.current?.setLookAt(x, y, z, tx, ty, tz, !first.current && !calm()); first.current = false; invalidate() }, [x, y, z, tx, ty, tz])
  useEffect(() => { const b = backdrop(false); scene.background = b; invalidate(); return () => b.dispose() }, [scene, invalidate])
  return <CameraControls ref={ref} impl={SteadyControls} makeDefault maxPolarAngle={Math.PI * 0.54} smoothTime={0.45} draggingSmoothTime={0.12} mouseButtons={{ left: 1, middle: 0, right: 0, wheel: 0 }} />
}

export interface Scene {
  /** numele de pe buton */
  key?: string
  /** ce se vede, pentru cine nu vede desenul */
  alt: string
  shot?: Shot
  /** casa 3D; fără ea, desenul e macheta din `body` */
  house?: { p?: HouseParams; upTo: HouseLayer; view?: View; cutAt?: number; level?: number; hot?: string[]; hide?: string[]; focus?: HouseLayer; pins?: boolean; extra?: (b: Built) => ReactNode }
  body?: ReactNode
  /** un plan sau o foaie, desenate 2D, printre etapele 3D */
  flat?: ReactNode
  /** nivelul pe care stă macheta */
  floor?: number
}
/** Un desen 3D cu una sau mai multe etape. Fără butoane, e mic și stă lângă întrebare. */
export function Show({ scenes, start = 0 }: { scenes: Scene[]; start?: number }) {
  const [on, setOn] = useState(start), s = scenes[on], many = scenes.length > 1, bottom = many ? 84 : 0, h = s.house, dark = h?.view === 'raze'
  return <div className={`pic pic3 ${many ? 'pic3--big' : ''} ${dark ? 'raze' : ''}`}>
    <div className="pic3__scene" role="img" aria-label={s.alt}>
      {s.flat ? <div className="pic3__flat">{s.flat}</div> : h ? <HouseScene params={h.p ?? CASA} upTo={h.upTo} view={h.view ?? 'exterior'} cutAt={h.cutAt} level={h.level} focus={h.focus} pins={!!h.pins} hot={h.hot} hide={h.hide} extra={h.extra} shot={s.shot} inset={{ bottom }} />
        : <Canvas className="scene" shadows="soft" frameloop="demand" dpr={[1, 2]} camera={{ fov: FOV, near: 0.1, far: 200 }} gl={GL}>
          <Look shot={s.shot!} bottom={bottom} /><Studio /><group key={on}>{s.body}</group>
          <ContactShadows key={`s${on}`} position={[0, s.floor ?? 0, 0]} scale={40} far={5} blur={2.4} opacity={0.4} resolution={512} frames={1} color="#2c3335" /><Finish />
        </Canvas>}
    </div>
    {many && <div className="pic__keys" role="group" aria-label="Arată pe desen" style={{ gridTemplateColumns: `repeat(${scenes.length}, 1fr)` }}>{scenes.map((q, i) => <button key={q.key} type="button" aria-pressed={on === i} onClick={() => setOn(i)}><i className="num">{i + 1}</i>{q.key}</button>)}</div>}
  </div>
}

/** Un bloc de pământ tăiat în față; `z` e fața tăiată. */
export const Soil = ({ w, z = 2, d = 5, h = 2.4, m = 'soil', low, at = 1.4 }: { w: number; z?: number; d?: number; h?: number; m?: Paint; /** alt strat, de la adâncimea `at` */ low?: Paint; at?: number }) => <>
  <Box a={[-w / 2, -0.12, z - d]} b={[w / 2, 0, z]} m="grass" /><Box a={[-w / 2, low ? -at : -h, z - d]} b={[w / 2, -0.12, z]} m={m} />{low && <Box a={[-w / 2, -h, z - d]} b={[w / 2, -at, z]} m={low} />}</>
/** O casă mică, tăiată în față: se văd zidurile, podeaua și acoperișul. `y` e cota podelei. */
export function Cut({ y = 0, w = 6, d = 3.6, z = 2.02 }: { y?: number; w?: number; d?: number; z?: number }) {
  const x = w / 2, h = 2.5, r = 1.9, o = 0.55, k = r / x, e = y + h - o * k, back = z - d
  return <><Box a={[-x, y - 0.18, back]} b={[x, y, z]} m="concrete" />{[-1, 1].map(s => <Box key={s} a={[s * x, y, back]} b={[s * (x - 0.32), y + h, z]} m="hollowbrick" />)}
    <Box a={[-x + 0.32, y, back]} b={[x - 0.32, y + h, back + 0.2]} m="wallpaint" />
    {[-1, 1].map(s => <Plate key={s} m="rooftile" t={0.2} pts={[[0, y + h + r + 0.2, back - 0.3], [0, y + h + r + 0.2, z + 0.1], [s * (x + o), e + 0.2, z + 0.1], [s * (x + o), e + 0.2, back - 0.3]]} />)}
    <Plate m="plaster" t={0.2} pts={[[-x, y + h, back + 0.2], [x, y + h, back + 0.2], [0, y + h + r, back + 0.2]]} /></>
}
/** Colțul unei camere: podea, peretele din spate și cel din stânga. */
export const Colt = ({ w = 5, d = 3.4, h = 2.6, floor = 'floor', wall = 'wallpaint' }: { w?: number; d?: number; h?: number; floor?: Paint; wall?: Paint }) => <>
  <Box a={[-w / 2 - 0.15, -0.15, -d / 2 - 0.15]} b={[w / 2, 0, d / 2]} m={floor} /><Box a={[-w / 2 - 0.15, 0, -d / 2 - 0.15]} b={[w / 2, h, -d / 2]} m={wall} /><Box a={[-w / 2 - 0.15, 0, -d / 2]} b={[-w / 2, h, d / 2]} m={wall} /></>
/** O casă întreagă, din afară sau cu raze X. */
export const TOATA: Shot = { to: [0, 2.9, 0], dir: [0.8, 0.5, 1], w: 19, h: 13.5 }
