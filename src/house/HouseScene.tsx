import { CameraControls, ContactShadows, Environment, Lightformer } from '@react-three/drei'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { EffectComposer, N8AO, SMAA } from '@react-three/postprocessing'
import { memo, useEffect, useLayoutEffect, useMemo, useRef, useState, type RefObject } from 'react'
import * as THREE from 'three'
import type { HouseLayer } from '../content/types.ts'
import type { HouseParams } from '../engine/params.ts'
import { phasesFor } from '../engine/phases.ts'
import { STOREY } from '../engine/plan.ts'
import { buildHouse, GROUND, type Built, type Part, type Pin } from './build.ts'
import { FOV, frame } from './frame.ts'
import { cut, ghost, glow, solid } from './materials.ts'
import './house.css'

export type View = 'exterior' | 'sectiune' | 'interior' | 'raze'
export interface SceneProps {
  params: HouseParams
  /** ultimul strat construit */
  upTo: HouseLayer
  view: View
  /** stratul explicat: primește etichete, iar în raze X luminează */
  focus?: HouseLayer | null
  /** 0..1, poziția tăieturii verticale */
  cutAt?: number
  level?: number
  pins?: boolean
  /** pixeli ocupați de panouri, ca să rămână casa în centrul zonei libere */
  inset?: { left?: number; right?: number; bottom?: number; top?: number }
  /** încadrează și punctele cu etichetele lor, nu doar casa */
  fitPins?: boolean
  interactive?: boolean
  zoom?: number
}

export const SYSTEMS: HouseLayer[] = ['electric', 'sanitare', 'incalzire', 'ventilatie']

function backdrop(dark: boolean) {
  const c = document.createElement('canvas'); c.width = 512; c.height = 320
  const x = c.getContext('2d')!, g = x.createRadialGradient(256, 150, 10, 256, 170, 330)
  for (const [o, col] of dark ? ([[0, '#33393c'], [0.55, '#1d2123'], [1, '#121516']] as const) : ([[0, '#eceeed'], [0.5, '#dfe2e1'], [1, '#cbcfcf']] as const)) g.addColorStop(o, col)
  x.fillStyle = g; x.fillRect(0, 0, 512, 320)
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace
  return t
}

const LayerGroup = memo(function LayerGroup({ layer, parts, params, on, xray, lit, planes }: { layer: HouseLayer; parts: Part[]; params: HouseParams; on: boolean; xray: boolean; lit: boolean; planes: THREE.Plane[] | null }) {
  const ref = useRef<THREE.Group>(null), t = useRef(on ? 1 : 0), invalidate = useThree(s => s.invalidate)
  const system = SYSTEMS.includes(layer)
  const mats = useMemo(() => parts.map(p => {
    const m = xray ? (system ? glow(p.mat, lit) : ghost()) : solid(p.mat, params)
    const c = !xray && planes && p.mat !== 'pane' ? cut(p.mat) : null
    if (planes) { m.clippingPlanes = planes; if (c) c.clippingPlanes = planes }
    return { m, c }
  }), [parts, params.facade, params.interior, params.roof, xray, lit, planes, system])
  useEffect(() => () => mats.forEach(x => { x.m.dispose(); x.c?.dispose() }), [mats])
  const edges = useMemo(() => (xray && ['pereti', 'acoperis', 'ferestre', 'fundatie', 'plansee'].includes(layer) ? parts.filter(p => !['rooftile', 'membrane', 'wood', 'gravel', 'xps', 'steel'].includes(p.mat)).map(p => new THREE.EdgesGeometry(p.geometry, 30)) : []), [xray, parts, layer])
  useEffect(() => () => edges.forEach(e => e.dispose()), [edges])
  useEffect(() => { invalidate() }, [on, xray, mats, invalidate])
  const grow = layer === 'pereti' || layer === 'structura' || layer === 'fundatie'
  const drop = { acoperis: 2.2, plansee: 1.4, ferestre: 0.5, mobilier: 0.8 }[layer as string] ?? 0
  useFrame((_, dt) => {
    const g = ref.current; if (!g) return
    const goal = on ? 1 : 0, d = goal - t.current
    if (Math.abs(d) > 0.002) { t.current += d * Math.min(1, dt * (on ? 5 : 11)); invalidate() } else t.current = goal
    const v = t.current
    g.visible = v > 0.01
    if (grow) { const y0 = layer === 'fundatie' ? GROUND - 1.25 : -0.12; g.scale.y = Math.max(0.001, v); g.position.y = y0 * (1 - v) } else g.position.y = drop * (1 - v)
  })
  if (xray && ['izolatie', 'finisaje', 'mobilier', 'teren', 'capac', 'trasare'].includes(layer)) return null
  const shadow = !xray && !system
  return (
    <group ref={ref} visible={on}>
      {parts.map((p, i) => (
        <group key={p.key}>
          <mesh geometry={p.geometry} material={mats[i].m} castShadow={shadow && p.mat !== 'pane'} receiveShadow={shadow} renderOrder={xray && !system ? 1 : 0} />
          {mats[i].c && <mesh geometry={p.geometry} material={mats[i].c!} />}
        </group>
      ))}
      {edges.map((e, i) => <lineSegments key={i} geometry={e}><lineBasicMaterial color="#b9d3e0" transparent opacity={layer === 'acoperis' ? 0.16 : 0.26} depthWrite={false} toneMapped={false} /></lineSegments>)}
    </group>
  )
})

function Rig({ built, view, level, inset, zoom, fit }: { built: Built; view: View; level: number; inset: NonNullable<SceneProps['inset']>; zoom: number; fit?: Pin[] }) {
  const ref = useRef<CameraControls>(null), size = useThree(s => s.size), camera = useThree(s => s.camera) as THREE.PerspectiveCamera, first = useRef(true)
  const { left, right, top, bottom } = inset, { width, height } = size
  const { eye: [x, y, z], ty, shift: [sx, sy] } = useMemo(() => frame({ built, view, level, size: { width, height }, inset: { left, right, top, bottom }, zoom, fit }), [built, view, level, width, height, left, right, top, bottom, zoom, fit])
  useLayoutEffect(() => { camera.setViewOffset(width, height, sx, sy, width, height); camera.updateProjectionMatrix() }, [camera, width, height, sx, sy])
  useEffect(() => {
    const c = ref.current; if (!c) return
    c.setLookAt(x, y, z, 0, ty, 0, !first.current); first.current = false
  }, [x, y, z, ty, view, level, width, height, sx, sy])
  return <CameraControls ref={ref} makeDefault minDistance={8} maxDistance={90} maxPolarAngle={Math.PI * 0.56} smoothTime={0.45} draggingSmoothTime={0.12} mouseButtons={{ left: 1, middle: 2, right: 2, wheel: 8 }} />
}

/** Etichetele stau în DOM, peste pânză; aici doar le mutăm odată cu camera. */
function PinTracker({ pins, box, right }: { pins: Pin[]; right: number; box: RefObject<HTMLDivElement | null> }) {
  const v = useMemo(() => new THREE.Vector3(), []), invalidate = useThree(s => s.invalidate)
  useEffect(() => { invalidate() }, [pins, invalidate])
  useFrame(({ camera, size }) => {
    const els = box.current?.children; if (!els) return
    const put: { x: number; y: number; w: number }[] = []
    pins.map((p, i) => { v.set(...p.at).project(camera); return { el: els[i] as HTMLElement | undefined, x: ((v.x + 1) / 2) * size.width, y: ((1 - v.y) / 2) * size.height } }).sort((a, b) => b.y - a.y).forEach(({ el, x, y }) => {
      if (!el) return
      const left = x > size.width - right - 265, w = (el.lastElementChild as HTMLElement).offsetWidth, x0 = left ? x - w : x
      // două etichete nu se acoperă: cea mai de sus se ridică
      let lift = 0; while (put.some(o => x0 < o.x + o.w && x0 + w > o.x && Math.abs(y - lift - o.y) < 44)) lift += 4
      put.push({ x: x0, y: y - lift, w })
      el.classList.toggle('pin--left', left); el.style.setProperty('--lift', `${lift}px`)
      el.style.transform = `translate(${x}px, ${y}px)`; el.style.visibility = 'visible'
    })
  })
  return null
}

function World(props: SceneProps & { built: Built; shown: Pin[]; box: RefObject<HTMLDivElement | null> }) {
  const { params, upTo, view, focus = null, cutAt = 0.5, level = 0, inset = {}, zoom = 1, built, shown, box } = props
  const { gl, scene, invalidate } = useThree()
  const order = useMemo(() => phasesFor(params).map(p => p.layer), [params])
  const at = Math.max(0, order.indexOf(upTo)), xray = view === 'raze'
  const vertical = useMemo(() => new THREE.Plane(new THREE.Vector3(0, 0, -1), 0), []), horizontal = useMemo(() => new THREE.Plane(new THREE.Vector3(0, -1, 0), 0), [])
  vertical.constant = (cutAt - 0.5) * 2 * (built.outer.z + 0.4); horizontal.constant = level * STOREY + 1.55
  const planes = useMemo(() => (view === 'sectiune' ? [vertical] : view === 'interior' ? [horizontal] : null), [view, vertical, horizontal])
  useEffect(() => { gl.localClippingEnabled = true }, [gl])
  useEffect(() => { const b = backdrop(xray); scene.background = b; invalidate(); return () => b.dispose() }, [scene, xray, invalidate])
  useEffect(() => { invalidate() }, [cutAt, level, view, invalidate])
  const groups = useMemo(() => { const m = new Map<HouseLayer, Part[]>(); for (const p of built.parts) m.set(p.layer, [...(m.get(p.layer) ?? []), p]); return [...m] }, [built])
  // în raze X, instalațiile se văd toate; cea explicată luminează
  const visible = (l: HouseLayer) => (l as string) === 'capac' ? at === 0 : (l as string) === 'trasare' ? at < 2 : SYSTEMS.includes(l) ? order.indexOf(l) <= at && order.includes(l) && (xray || view !== 'exterior' || ['incalzire', 'sanitare'].includes(l)) : order.indexOf(l) <= at
  const sun = built.outer.x + 8
  return <>
    <Rig built={built} view={view} level={level} inset={inset} zoom={zoom} fit={props.fitPins ? shown : undefined} />
    <ambientLight intensity={0.12} />
    <directionalLight position={[-sun * 0.75, 17, sun]} intensity={1.75} color="#fff1dd" castShadow shadow-mapSize={[2048, 2048]} shadow-bias={-0.0004} shadow-normalBias={0.03} shadow-radius={5}>
      <orthographicCamera attach="shadow-camera" args={[-17, 17, 17, -17, 1, 60]} />
    </directionalLight>
    <Environment resolution={128} frames={1} environmentIntensity={0.72}>
      <color attach="background" args={['#b9c2c6']} />
      <Lightformer form="rect" intensity={2.4} position={[0, 9, 0]} rotation-x={Math.PI / 2} scale={[18, 18, 1]} />
      <Lightformer form="rect" intensity={1.6} color="#ffe2bd" position={[-10, 3, 6]} rotation-y={Math.PI / 2} scale={[12, 6, 1]} />
      <Lightformer form="rect" intensity={1} color="#cfe3f2" position={[10, 3, -4]} rotation-y={-Math.PI / 2} scale={[12, 6, 1]} />
    </Environment>
    {groups.map(([l, parts]) => <LayerGroup key={l} layer={l} parts={parts} params={params} on={visible(l)} xray={xray} lit={!focus || !SYSTEMS.includes(focus) || focus === l} planes={planes} />)}
    {!xray && <ContactShadows position={[0, GROUND - 2.12, 0]} scale={60} far={6} blur={2.6} opacity={0.42} resolution={512} frames={1} color="#2c3335" />}
    <PinTracker pins={shown} box={box} right={inset.right ?? 0} />
    {!xray && <EffectComposer multisampling={0}><N8AO aoRadius={0.9} distanceFalloff={1.2} intensity={2.6} halfRes quality="medium" color="#1b2022" /><SMAA /></EffectComposer>}
  </>
}

export default function HouseScene(props: SceneProps) {
  const { params, view, focus, level = 0, cutAt = 0.5, pins = true } = props, box = useRef<HTMLDivElement>(null), [open, setOpen] = useState<string | null>(null)
  const built = useMemo(() => buildHouse(params), [params])
  useEffect(() => () => built.parts.forEach(p => p.geometry.dispose()), [built])
  // ce e tăiat de secțiune nu mai are etichetă
  const zCut = (cutAt - 0.5) * 2 * (built.outer.z + 0.4) + 0.4, yCut = level * STOREY + 1.95
  const shown = useMemo(() => (pins && focus ? built.pins.filter(p => p.layer === focus && (view !== 'sectiune' || p.at[2] <= zCut) && (view !== 'interior' || p.at[1] <= yCut)) : []), [built, pins, focus, view, view === 'sectiune' && zCut, yCut])
  useEffect(() => setOpen(null), [focus])
  return <>
    <Canvas className="scene" shadows="soft" frameloop="demand" dpr={[1, 2]} camera={{ fov: FOV, near: 0.5, far: 200, position: [20, 14, 26] }} gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.05, preserveDrawingBuffer: false }} style={{ pointerEvents: props.interactive === false ? 'none' : 'auto' }}>
      <World {...props} built={built} shown={shown} box={box} />
    </Canvas>
    <div className="pins" ref={box}>{shown.map(p => <div key={p.layer + p.title} className="pin" data-open={open === p.title}>
      <button className="pin__dot" aria-expanded={open === p.title} aria-label={p.title} onClick={() => setOpen(open === p.title ? null : p.title)} />
      <span className="pin__line" /><div className="pin__card"><b>{p.title}</b><p>{p.text}</p></div>
    </div>)}</div>
  </>
}
