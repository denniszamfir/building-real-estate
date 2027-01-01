import { ArrowArcLeft, ArrowArcRight, CrosshairSimple, MagnifyingGlassMinus, MagnifyingGlassPlus, MapTrifold } from '@phosphor-icons/react'
import { CameraControls, CameraControlsImpl, ContactShadows, Environment, Lightformer } from '@react-three/drei'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { EffectComposer, N8AO, SMAA } from '@react-three/postprocessing'
import { memo, useEffect, useImperativeHandle, useLayoutEffect, useMemo, useRef, useState, type ReactNode, type Ref, type RefObject } from 'react'
import * as THREE from 'three'
import type { HouseLayer } from '../content/types.ts'
import { glassGable, hasBalcony, type HouseParams } from '../engine/params.ts'
import { phasesFor } from '../engine/phases.ts'
import { STOREY } from '../engine/plan.ts'
import { calm } from '../lib/motion.ts'
import { IconButton } from '../ui/kit.tsx'
import { buildHouse, GROUND, stepOf, type Built, type Part, type Pin } from './build.ts'
import { FOV, frame, shoot, spread, type Shot } from './frame.ts'
import type { Piece } from './pieces.ts'
import { core, count, cut, cutOrder, ghost, glow, solid, sunny } from './materials.ts'
import { AWAY, DIG, HOLD, HURRY, LASTS, moving } from './site.ts'
import './house.css'

export type View = 'exterior' | 'desfacuta' | 'sectiune' | 'interior' | 'raze'
export interface SceneProps {
  params: HouseParams
  /** ultimul strat construit */
  upTo: HouseLayer
  view: View
  /** stratul explicat: primește etichete, iar în raze X luminează */
  focus?: HouseLayer | null
  /** se schimbă când omul cere din nou aceeași etapă, ca ea să se construiască iar */
  take?: number
  /** 0..1, poziția tăieturii verticale */
  cutAt?: number
  level?: number
  /** în interior, la ultimul nivel: jumătatea din spate rămâne întreagă, ca să se vadă tavanul înclinat */
  vault?: boolean
  pins?: boolean
  /** pixeli ocupați de panouri, ca să rămână casa în centrul zonei libere */
  inset?: { left?: number; right?: number; bottom?: number; top?: number }
  /** încadrează și punctele cu etichetele lor, nu doar casa */
  fitPins?: boolean
  interactive?: boolean
  /** arată butoanele de zoom și rotire */
  nav?: boolean
  zoom?: number
  /** ce e colorat galben, respectiv ascuns: un strat („plansee”) sau o piesă din el („structura/centura”) */
  hot?: string[]
  hide?: string[]
  /** piese tăiate fiecare de planul ei, ca să se vadă ce au dedesubt („izolatie/facade”); nu merge cu secțiunea și interiorul */
  peel?: Record<string, THREE.Plane>
  /** cadru ales de lecție, în locul celui obișnuit */
  shot?: Shot
  /** semne puse pe casă: săgeți, fisuri, etichete */
  extra?: (b: Built) => ReactNode
}

export const SYSTEMS: HouseLayer[] = ['electric', 'sanitare', 'incalzire', 'ventilatie']

export function backdrop(dark: boolean) {
  const c = document.createElement('canvas'); c.width = 512; c.height = 320
  const x = c.getContext('2d')!, g = x.createRadialGradient(256, 150, 10, 256, 170, 330)
  for (const [o, col] of dark ? ([[0, '#33393c'], [0.55, '#1d2123'], [1, '#121516']] as const) : ([[0, '#eceeed'], [0.5, '#dfe2e1'], [1, '#cbcfcf']] as const)) g.addColorStop(o, col)
  x.fillStyle = g; x.fillRect(0, 0, 512, 320)
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace
  return t
}

/** Foaia din care se văd fețele tăiate. E aceeași la toate corpurile, cât tot terenul: foi de mărimi diferite își rotunjesc altfel adâncimea și se bat între ele. */
const SHEET = new THREE.PlaneGeometry(160, 160), UP = new THREE.Vector3(0, 0, 1), BOX = new THREE.Box3(), OUT = new THREE.Vector3()
/** Rândul unui corp la umplut: întâi se numără fețele lui, apoi se umple tăietura, apoi stencilul se golește pentru următorul. */
const slot = (p: Part, i: number) => cutOrder(p.layer, p.mat) + (i + (p.upper ? 25 : 0)) * 0.01
const wipe = (gl: THREE.WebGLRenderer) => gl.clearStencil(), keep = () => {}
/** Stratul de cameră al secțiunii: umbra de sub casă are camera ei și nu trebuie să vadă foile. */
const CUTS = 1

const LayerGroup = memo(function LayerGroup({ peel, layer, parts, params, on, xray, lit, planes, both, pieces, apart, hot, turn, take }: { peel?: SceneProps['peel']; /** e etapa explicată acum: se construiește pe îndelete, de la început */ turn: boolean; take?: number; /** piesele galbene, despărțite prin virgulă */ hot: string; layer: HouseLayer; parts: Part[]; pieces: Piece[]; /** casa e desfăcută pe bucăți */ apart: boolean; params: HouseParams; on: boolean; xray: boolean; lit: boolean; planes: THREE.Plane[] | null; /** dispare doar ce taie ambele plane */ both: boolean }) {
  const ref = useRef<THREE.Group>(null), capsRef = useRef<THREE.Group>(null), t = useRef(on ? 1 : 0), time = useMemo(() => ({ value: 1 }), []), was = useRef({ turn, take }), open = useRef(apart ? 1 : 0), invalidate = useThree(s => s.invalidate)
  const system = SYSTEMS.includes(layer)
  // cât se construiește, stratul e desenat cu materialele din `site`; la sfârșit se întorc cele obișnuite
  const mats = useMemo(() => parts.map(p => {
    const sun = hot.split(',').some(q => q === layer || q === p.key)
    const m = xray ? (system ? glow(p.mat, lit) : ghost()) : sun ? sunny() : solid(p.mat, params)
    const make = () => (xray ? (system ? glow(p.mat, lit) : ghost()) : sun ? sunny() : solid(p.mat, params)), site = moving(make(), time, core(p.mat)), shade = moving(new THREE.MeshDepthMaterial(), time)
    // un zid pe jumătate ridicat e deschis sus: se vede miezul lui, nu golul
    if (!xray && p.mat !== 'pane') { site.side = THREE.DoubleSide; site.shadowSide = THREE.BackSide }
    const off = peel?.[p.key]; if (off && !planes) for (const x of [m, site]) { x.clippingPlanes = [off]; x.clipShadows = true; x.side = THREE.DoubleSide }
    if (!planes) return { m, site, shade, count: [], caps: [] }
    // fiecare plan umple doar partea lui: cu două plane, tăietura unuia se oprește la celălalt
    const counters = p.mat === 'pane' ? [] : [count(THREE.BackSide), count(THREE.FrontSide)], caps = p.mat === 'pane' ? [] : planes.map((_, i) => { const c = cut(p.mat, sun); c.clippingPlanes = planes.filter((_, j) => j !== i).map(q => q.clone().negate()); return c })
    for (const x of [m, site, ...counters]) { x.clippingPlanes = planes; x.clipIntersection = both }
    return { m, site, shade, count: counters, caps }
  }), [parts, params.facade, params.interior, params.roof, params.cover, xray, lit, planes, both, system, hot, peel])
  useEffect(() => () => mats.forEach(x => [x.m, x.site, x.shade, ...x.count, ...x.caps].forEach(m => m.dispose())), [mats])
  // întreaga casă are un singur corp de fiecare material; ca să se desfacă, fiecare bucată desenează doar partea ei din el
  const whole = xray || !!planes
  const slices = useMemo(() => parts.map(p => p.slices.map(({ piece, start, count }) => { const g = new THREE.BufferGeometry(); g.attributes = p.geometry.attributes; g.setDrawRange(start, count); return { g, piece } })), [parts])
  useEffect(() => () => slices.flat().forEach(q => q.g.dispose()), [slices])
  const edges = useMemo(() => (xray && ['pereti', 'acoperis', 'ferestre', 'fundatie', 'plansee'].includes(layer) ? parts.filter(p => !['rooftile', 'membrane', 'wood', 'gravel', 'xps', 'steel', 'lining'].includes(p.mat)).map(p => new THREE.EdgesGeometry(p.geometry, 30)) : []), [xray, parts, layer])
  useEffect(() => () => edges.forEach(e => e.dispose()), [edges])
  useEffect(() => { invalidate() }, [on, apart, xray, mats, invalidate])
  const dug = (layer as string) === 'capac', lasts = LASTS[(layer as string) === 'trasare' ? 'teren' : stepOf(parts[0])] ?? HURRY
  useEffect(() => {
    // groapa se sapă în etapa fundației, deci pământul trebuie să fie întâi la loc
    if (turn && (!was.current.turn || was.current.take !== take) && !calm()) t.current = dug ? 1 : -HOLD / lasts
    was.current = { turn, take }; invalidate()
  }, [turn, take])
  useFrame((_, dt) => {
    // după o pauză primul cadru vine cu o întârziere mare și ar sări peste mișcare
    const step = Math.min(dt, 0.05), still = calm()
    const ease = (r: RefObject<number>, goal: number, speed: number) => { const d = goal - r.current; if (Math.abs(d) > 0.002 && !still) { r.current += d * step * speed; invalidate() } else r.current = goal; return r.current }
    const secs = on ? (turn ? lasts : HURRY) : turn && dug ? DIG : AWAY
    if (t.current !== +on) { t.current = still ? +on : on ? Math.min(1, t.current + step / secs) : Math.max(0, t.current - step / secs); invalidate() }
    const g = ref.current; if (!g) return
    const w = ease(open, apart ? 1 : 0, 4), done = t.current >= 1
    time.value = t.current
    if (!whole) g.children.forEach((c, i) => c.children.forEach((o, j) => { o.position.y = pieces[slices[i][j].piece].lift * w }))
    g.visible = t.current > 0
    parts.forEach((p, i) => g.children[i].children.forEach((o, j, all) => {
      const mesh = o as THREE.Mesh
      if (j >= all.length - mats[i].count.length) o.visible = done
      else { mesh.material = done ? mats[i].m : mats[i].site; mesh.customDepthMaterial = done ? undefined : mats[i].shade }
    }))
    for (let i = parts.length; i < g.children.length; i++) g.children[i].visible = done
    // tăietura se umple doar la corpurile întregi
    const caps = capsRef.current; if (!caps || !planes) return
    caps.visible = done; g.updateMatrixWorld(); if (!done) return
    parts.forEach((p, i) => {
      if (!p.geometry.boundingBox) p.geometry.computeBoundingBox()
      BOX.copy(p.geometry.boundingBox!).applyMatrix4(g.matrixWorld)
      // un corp neatins de planuri nu are ce umple
      const hit = planes.some(q => q.intersectsBox(BOX)), n = planes.length
      g.children[i].children.slice(1).forEach(o => { o.visible = hit })
      if (mats[i].caps.length) (caps.children[i] as THREE.Group).children.forEach((o, j) => {
        o.visible = hit; OUT.copy(planes[j].normal).negate(); o.quaternion.setFromUnitVectors(UP, OUT); o.position.copy(OUT).multiplyScalar(planes[j].constant)
        for (let k = 1; k < n; k++) mats[i].caps[j].clippingPlanes![k - 1].copy(planes[(j + k) % n]).negate()
      })
    })
  })
  if (xray && ['izolatie', 'finisaje', 'mobilier', 'teren', 'capac', 'trasare'].includes(layer)) return null
  const shadow = !xray && !system
  return <>
    <group ref={ref} visible={on}>
      {parts.map((p, i) => (
        <group key={p.key}>
          {(whole ? [p.geometry] : slices[i].map(q => q.g)).map((g, j) => <mesh key={`${whole}${j}`} name={p.key} geometry={g} material={mats[i].m} castShadow={shadow && p.mat !== 'pane'} receiveShadow={shadow} renderOrder={xray && !system ? 1 : 0} />)}
          {mats[i].count.map((m, j) => <mesh key={j} geometry={p.geometry} material={m} layers={CUTS} renderOrder={slot(p, i)} />)}
        </group>
      ))}
      {edges.map((e, i) => <lineSegments key={i} geometry={e}><lineBasicMaterial color="#b9d3e0" transparent opacity={layer === 'acoperis' ? 0.16 : 0.26} depthWrite={false} toneMapped={false} /></lineSegments>)}
    </group>
    <group ref={capsRef} visible={on}>
      {parts.map((p, i) => <group key={p.key}>{mats[i].caps.map((m, j, all) => <mesh key={j} geometry={SHEET} material={m} layers={CUTS} frustumCulled={false} renderOrder={slot(p, i) + 0.004} onAfterRender={j === all.length - 1 ? wipe : keep} />)}</group>)}
    </group>
  </>
})

/** Scena se desenează doar când se schimbă ceva, deci primul cadru de după o pauză primește ca durată toată pauza. Cu ea, camera ar sări direct la capătul mișcării; aici pornește ca de la un cadru obișnuit. */
export class SteadyControls extends CameraControlsImpl {
  update(dt: number) { return super.update(dt > 0.1 ? 1 / 60 : dt) }
}

/** Ce pot face butoanele cu camera. `by` sub 1 apropie, peste 1 depărtează; `turn` e în radiani. */
interface Nav { zoom: (by: number) => void; turn: (by: number) => void; top: () => void; home: () => void }

function Rig({ built, view, level, vault, west, inset, zoom, fit, nav, shot }: { shot?: Shot; nav: Ref<Nav>; built: Built; view: View; level: number; vault: boolean; west: boolean; inset: NonNullable<SceneProps['inset']>; zoom: number; fit?: Pin[] }) {
  const ref = useRef<CameraControls>(null), size = useThree(s => s.size), camera = useThree(s => s.camera) as THREE.PerspectiveCamera, invalidate = useThree(s => s.invalidate), first = useRef(true), off = useRef({ x: 0, y: 0, w: 0, h: 0, vx: 0, vy: 0 })
  const { left, right, top, bottom } = inset, { width, height } = size
  const { eye: [x, y, z], ty, shift: [sx, sy], tx = 0, tz = 0 } = useMemo(() => (shot ? shoot(shot, { width, height }, { left, right, top, bottom }) : { tx: 0, tz: 0, ...frame({ built, view, level, vault, west, size: { width, height }, inset: { left, right, top, bottom }, zoom, fit }) }), [shot, built, view, level, vault, west, width, height, left, right, top, bottom, zoom, fit])
  const slide = (x: number, y: number, vx = 0, vy = 0) => { off.current = { x, y, w: width, h: height, vx, vy }; camera.setViewOffset(width, height, x, y, width, height); camera.updateProjectionMatrix() }
  // când se mută panourile, casa alunecă spre locul nou; la început și la redimensionare se așază direct
  useLayoutEffect(() => { camera.layers.enable(CUTS); const o = off.current; if (o.w !== width || o.h !== height || calm()) slide(sx, sy); invalidate() }, [camera, width, height, sx, sy])
  useFrame((_, dt) => {
    const o = off.current, dx = sx - o.x, dy = sy - o.y; if (!dx && !dy) return
    // un arc fără salt: pornește din loc și se oprește lin, în ritmul cardului care se deschide
    const t = Math.min(dt, 0.034), w = 11, e = Math.exp(-w * t), step = (d: number, v: number) => { const c = v - w * d; return [(c * t - d) * e, (v - w * c * t) * e] }
    const [ax, vx] = step(dx, o.vx), [ay, vy] = step(dy, o.vy)
    if (Math.abs(ax) + Math.abs(ay) < 0.3 && Math.abs(vx) + Math.abs(vy) < 8) slide(sx, sy); else slide(sx + ax, sy + ay, vx, vy)
    invalidate()
  })
  // după setLookAt, normalizeRotations alege drumul scurt: altfel casa ar desface toate rotirile făcute
  const home = (smooth: boolean) => { const c = ref.current; if (!c) return; void c.setLookAt(x, y, z, tx, ty, tz, smooth); c.normalizeRotations(); invalidate() }
  useImperativeHandle(nav, () => {
    const move = (f: (c: CameraControls, smooth: boolean) => void) => { if (ref.current) { f(ref.current, !calm()); invalidate() } }
    return {
      zoom: by => move((c, s) => void c.dollyTo(c.getSpherical(new THREE.Spherical()).radius * by, s)), turn: by => move((c, s) => void c.rotate(by, 0, s)),
      // de sus, casa stă dreaptă, cu fața în jos, ca în planul cotat
      top: () => move((c, s) => { void c.rotateTo(0, 0, s); c.normalizeRotations() }), home: () => home(!calm()),
    }
  })
  useEffect(() => { home(!first.current && !calm()); first.current = false }, [x, y, z, tx, ty, tz, view, level, width, height, sx, sy])
  return <CameraControls ref={ref} impl={SteadyControls} makeDefault minDistance={shot ? 1 : 8} maxDistance={Math.max(90, Math.hypot(x, y - ty, z) * 1.2)} maxPolarAngle={Math.PI * 0.56} smoothTime={0.45} draggingSmoothTime={0.12} mouseButtons={{ left: 1, middle: 2, right: 2, wheel: 8 }} />
}

/** Etichetele stau în DOM, peste pânză; aici doar le mutăm odată cu camera. */
function PinTracker({ pins, box, right, side }: { pins: Pin[]; right: number; /** punctele stau pe colțul din dreapta al casei, oricum ar fi rotită, cu etichetele alături */ side: boolean; box: RefObject<HTMLDivElement | null> }) {
  const v = useMemo(() => new THREE.Vector3(), []), invalidate = useThree(s => s.invalidate)
  useEffect(() => { invalidate() }, [pins, invalidate])
  useFrame(({ camera, size }) => {
    const els = box.current?.children; if (!els) return
    const put: { x: number; y: number; w: number }[] = []
    const place = ([x, y, z]: Pin['at']) => {
      if (!side) return v.set(x, y, z).project(camera)
      const all = [[x, z], [x, -z], [-x, z], [-x, -z]].map(([a, b]) => new THREE.Vector3(a, y, b).project(camera))
      return v.copy(all.reduce((m, q) => (q.x > m.x ? q : m)))
    }
    const seen = pins.map((p, i) => { place(p.at); return { el: els[i] as HTMLElement | undefined, x: ((v.x + 1) / 2) * size.width, y: ((1 - v.y) / 2) * size.height } }).sort((a, b) => b.y - a.y), near = spread(seen.map(q => q.y), 38)
    seen.forEach(({ el, x, y }, i) => {
      if (!el) return
      const w = (el.lastElementChild as HTMLElement).offsetWidth, left = x > size.width - right - (side ? w + 40 : 265), x0 = left ? x - w : x
      // două etichete nu se acoperă: cea mai de sus se ridică
      let lift = side ? y - near[i] : 0; while (!side && put.some(o => x0 < o.x + o.w && x0 + w > o.x && Math.abs(y - lift - o.y) < 44)) lift += 4
      put.push({ x: x0, y: y - lift, w })
      el.classList.toggle('pin--left', left); el.style.setProperty('--lift', `${lift}px`); if (side) el.style.setProperty('--tilt', `${Math.atan2(left ? lift : -lift, 22)}rad`)
      el.style.transform = `translate(${x}px, ${y}px)`; el.style.visibility = 'visible'
    })
  })
  return null
}

/** Lumina de studio, aceeași la casă și la machetele din lecții. `far` depărtează soarele de o casă mare. */
export function Studio({ far = 14 }: { far?: number }) {
  return <>
    <ambientLight intensity={0.12} />
    <directionalLight position={[-far * 0.75, 17, far]} intensity={1.75} color="#fff1dd" castShadow shadow-mapSize={[2048, 2048]} shadow-bias={-0.0004} shadow-normalBias={0.03} shadow-radius={5}>
      <orthographicCamera attach="shadow-camera" args={[-17, 17, 17, -17, 1, 60]} />
    </directionalLight>
    <Environment resolution={128} frames={1} environmentIntensity={0.72}>
      <color attach="background" args={['#b9c2c6']} />
      <Lightformer form="rect" intensity={2.4} position={[0, 9, 0]} rotation-x={Math.PI / 2} scale={[18, 18, 1]} />
      <Lightformer form="rect" intensity={1.6} color="#ffe2bd" position={[-10, 3, 6]} rotation-y={Math.PI / 2} scale={[12, 6, 1]} />
      <Lightformer form="rect" intensity={1} color="#cfe3f2" position={[10, 3, -4]} rotation-y={-Math.PI / 2} scale={[12, 6, 1]} />
    </Environment>
  </>
}
/** Umbra moale de sub teren. EffectComposer oprește ștergerea automată; fără ea, fiecare redesenare s-ar aduna peste cea veche, până s-ar vedea tot pătratul. */
export function GroundShadow({ y, scale, far, blur, opacity }: { y: number; scale: number; far: number; blur: number; opacity: number }) {
  // -1: înainte ca umbra să se deseneze; compozitorul își pune singur valoarea lui
  useFrame(({ gl }) => { gl.autoClear = true }, -1)
  return <ContactShadows position={[0, y, 0]} scale={scale} far={far} blur={blur} opacity={opacity} resolution={512} frames={1} color="#2c3335" />
}
export const Finish = () => <EffectComposer multisampling={0} stencilBuffer><N8AO aoRadius={0.9} distanceFalloff={1.2} intensity={2.6} halfRes quality="medium" color="#1b2022" /><SMAA /></EffectComposer>
export const GL = { antialias: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.05, preserveDrawingBuffer: false }

function World(props: Omit<SceneProps, 'nav'> & { nav: Ref<Nav>; built: Built; shown: Pin[]; box: RefObject<HTMLDivElement | null> }) {
  const { params, upTo, view, focus = null, take, cutAt = 0.5, level = 0, inset = {}, zoom = 1, built, shown, box } = props
  const { gl, scene, invalidate } = useThree()
  const vault = !!props.vault && view === 'interior' && !!built.vault
  const order = useMemo(() => phasesFor(params).map(p => p.layer), [params])
  const at = Math.max(0, order.indexOf(upTo)), xray = view === 'raze', apart = view === 'desfacuta'
  const vertical = useMemo(() => new THREE.Plane(new THREE.Vector3(0, 0, -1), 0), []), horizontal = useMemo(() => new THREE.Plane(new THREE.Vector3(0, -1, 0), 0), []), back = useMemo(() => new THREE.Plane(new THREE.Vector3(0, 0, -1), 0), [])
  vertical.constant = (cutAt - 0.5) * 2 * (built.outer.z + 0.4); horizontal.constant = level * STOREY + 1.55; back.constant = built.vault?.z ?? 0
  const planes = useMemo(() => (view === 'sectiune' ? [vertical] : view === 'interior' ? (vault ? [horizontal, back] : [horizontal]) : null), [view, vault, vertical, horizontal, back])
  useEffect(() => { gl.localClippingEnabled = true }, [gl])
  useEffect(() => { const b = backdrop(xray); scene.background = b; invalidate(); return () => b.dispose() }, [scene, xray, invalidate])
  useEffect(() => { invalidate() }, [cutAt, level, view, vault, invalidate])
  const off = props.hide ?? []
  const groups = useMemo(() => { const m = new Map<string, Part[]>(); for (const p of built.parts) if (!off.includes(p.layer) && !off.includes(p.key)) { const id = `${p.layer}/${p.upper}`; m.set(id, [...(m.get(id) ?? []), p]) } return [...m] }, [built, props.hide?.join()])
  // în raze X, instalațiile se văd toate; cea explicată luminează
  // desfăcută, casa arată doar ce o ține în picioare și o închide, fără mobilă și instalații
  const visible = (l: HouseLayer) => apart && (l === 'mobilier' || SYSTEMS.includes(l)) ? false : (l as string) === 'capac' ? at === 0 : (l as string) === 'trasare' ? at < 2 : SYSTEMS.includes(l) ? order.indexOf(l) <= at && order.includes(l) && (xray || (view !== 'exterior' && !vault) || ['incalzire', 'sanitare'].includes(l)) : order.indexOf(l) <= at
  return <>
    <Rig nav={props.nav} built={built} view={view} level={level} vault={vault} west={(glassGable(params) || hasBalcony(params) || (params.stone && params.annex !== 'garaj')) && !props.fitPins} inset={inset} zoom={zoom} fit={props.fitPins ? shown : undefined} shot={props.shot} />
    <Studio far={built.outer.x + 8} />
    {groups.map(([id, parts]) => <LayerGroup key={id} peel={parts.some(p => props.peel?.[p.key]) ? props.peel : undefined} layer={parts[0].layer} parts={parts} params={params} on={visible(stepOf(parts[0]))} xray={xray} lit={!focus || !SYSTEMS.includes(focus) || focus === parts[0].layer} planes={planes} both={vault} pieces={built.pieces} apart={apart} hot={props.hot?.join() ?? ''} take={take} turn={focus === upTo && (id.startsWith('trasare') ? upTo === 'teren' : id.startsWith('capac') ? upTo === 'fundatie' : id.startsWith('teren') ? false : stepOf(parts[0]) === upTo)} />)}
    {props.extra?.(built)}
    {!xray && <GroundShadow y={GROUND - 2.12} scale={60} far={6} blur={2.6} opacity={0.42} />}
    <PinTracker pins={shown} box={box} right={inset.right ?? 0} side={apart} />
    {!xray && <Finish />}
  </>
}

export default function HouseScene(props: SceneProps) {
  const { params, view, focus, level = 0, cutAt = 0.5, pins = true } = props, box = useRef<HTMLDivElement>(null), nav = useRef<Nav>(null), [open, setOpen] = useState<string | null>(null)
  const built = useMemo(() => buildHouse(params), [params])
  useEffect(() => () => built.parts.forEach(p => p.geometry.dispose()), [built])
  // ce e tăiat de secțiune nu mai are etichetă
  const zCut = (cutAt - 0.5) * 2 * (built.outer.z + 0.4) + 0.4, yCut = level * STOREY + 1.95
  const order = phasesFor(params).map(p => p.layer), made = order.indexOf(props.upTo)
  const shown = useMemo(() => (pins && view === 'desfacuta' ? built.pieces.filter(q => order.indexOf(stepOf({ layer: q.layer, upper: q.layer === 'pereti' && q.level > 0 })) <= made).map(q => ({ ...q, at: [q.at[0], q.at[1] + q.lift, q.at[2]] as Pin['at'] })) : pins && focus ? built.pins.filter(p => p.layer === focus && (view !== 'sectiune' || p.at[2] <= zCut) && (view !== 'interior' || p.at[1] <= yCut || (props.vault && built.vault && p.at[2] <= built.vault.z))) : []), [built, pins, focus, view, props.vault, view === 'sectiune' && zCut, yCut, view === 'desfacuta' && made])
  useEffect(() => setOpen(null), [focus, view])
  return <>
    <Canvas className="scene" shadows="soft" frameloop="demand" dpr={[1, 2]} camera={{ fov: FOV, near: 0.5, far: 200, position: [20, 14, 26] }} gl={GL} style={{ pointerEvents: props.interactive === false ? 'none' : 'auto' }}>
      <World {...props} nav={nav} built={built} shown={shown} box={box} />
    </Canvas>
    <div className={view === 'desfacuta' ? 'pins pins--side' : 'pins'} ref={box}>{shown.map(p => <div key={p.layer + p.title} className="pin" data-open={open === p.title}>
      <button className="pin__dot" aria-expanded={open === p.title} aria-label={p.title} onClick={() => setOpen(open === p.title ? null : p.title)} />
      <span className="pin__line" /><div className="pin__card"><b>{p.title}</b><p>{p.text}</p></div>
    </div>)}</div>
    {props.nav && <div className="nav glass" role="group" aria-label="Mișcă imaginea casei">
      <IconButton label="Apropie" onClick={() => nav.current?.zoom(0.8)}><MagnifyingGlassPlus size={19} /></IconButton>
      <IconButton label="Depărtează" onClick={() => nav.current?.zoom(1.25)}><MagnifyingGlassMinus size={19} /></IconButton>
      <IconButton label="Rotește spre stânga" onClick={() => nav.current?.turn(Math.PI / 6)}><ArrowArcLeft size={19} /></IconButton>
      <IconButton label="Rotește spre dreapta" onClick={() => nav.current?.turn(-Math.PI / 6)}><ArrowArcRight size={19} /></IconButton>
      <IconButton label="Vezi de sus" onClick={() => nav.current?.top()}><MapTrifold size={19} /></IconButton>
      <IconButton label="Înapoi la vederea de la început" onClick={() => nav.current?.home()}><CrosshairSimple size={19} /></IconButton>
    </div>}
  </>
}
