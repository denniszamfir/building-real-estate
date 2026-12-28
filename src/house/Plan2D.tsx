import { useMemo, type ReactNode } from 'react'
import { PLAN_LAYERS, type PlanLayer } from '../content/types.ts'
import type { HouseParams } from '../engine/params.ts'
import { area, makePlan, type Opening } from '../engine/plan.ts'
import { stoneOf } from '../engine/stone.ts'
import { num } from '../ui/kit.tsx'
import { ModelFurniture } from './ModelFurniture.tsx'
import './plan2d.css'

const masonry = (p: HouseParams) => (p.wall === 'lemn' ? 0.16 : 0.25)
/** Peretele exterior cu izolație, în metri. */
export const wallThickness = (p: HouseParams) => masonry(p) + p.insulationCm / 100

/** Planul tăiat la 1 m deasupra podelei, cotat, la scară. Unitatea din SVG este metrul. Cu `upTo` se oprește la un strat și îl evidențiază. */
export function Plan2D({ params, level, upTo }: { params: HouseParams; level: number; upTo?: PlanLayer }) {
  const plan = useMemo(() => makePlan(params), [params]), W = plan.width, D = plan.depth
  const tm = masonry(params), T = wallThickness(params)
  const rooms = plan.rooms.filter(r => r.level === level), inner = plan.inner.filter(w => w.level === level), outer = plan.outer.filter(o => o.level === level)
  const m = (v: number) => num(v, 2)
  const dim = (x0: number, x1: number, at: number, axis: 'x' | 'z', key: string) => {
    const mid = (x0 + x1) / 2, t = 0.1
    return axis === 'x'
      ? <g key={key}><path d={`M${x0} ${at}H${x1}M${x0 - t} ${at + t}l${2 * t} ${-2 * t}M${x1 - t} ${at + t}l${2 * t} ${-2 * t}M${x0} ${at - 0.22}v.44M${x1} ${at - 0.22}v.44`} /><text x={mid} y={at - 0.14}>{m(x1 - x0)}</text></g>
      : <g key={key}><path d={`M${at} ${x0}V${x1}M${at - t} ${x0 + t}l${2 * t} ${-2 * t}M${at - t} ${x1 + t}l${2 * t} ${-2 * t}M${at - 0.22} ${x0}h.44M${at - 0.22} ${x1}h.44`} /><text transform={`translate(${at - 0.14} ${mid}) rotate(-90)`}>{m(x1 - x0)}</text></g>
  }
  const cutsX = [...new Set([0, W, ...rooms.filter(r => r.z1 >= D - 1e-6).flatMap(r => [r.x0, r.x1])].map(v => +v.toFixed(3)))].sort((a, b) => a - b)
  const cutsZ = [...new Set([0, D, ...rooms.filter(r => r.x0 < 1e-6).flatMap(r => [r.z0, r.z1])].map(v => +v.toFixed(3)))].sort((a, b) => a - b)
  const opening = (o: Opening, side: string, i: number) => {
    const s = side === 'sud' || side === 'nord', a = o.at, b = o.at + o.width
    const far = side === 'sud' ? D + T : side === 'est' ? W + T : -T, near = side === 'sud' ? D : side === 'est' ? W : 0
    const lo = Math.min(far, near), mid = lo + T * (side === 'sud' || side === 'est' ? 0.4 : 0.6)
    const R = (x: number, z: number, w: number, d: number, cls: string, k: string) => s ? <rect key={k} className={cls} x={x} y={z} width={w} height={d} /> : <rect key={k} className={cls} x={z} y={x} width={d} height={w} />
    return <g key={side + i}>{R(a, lo - 0.01, o.width, T + 0.02, 'pl-gap', 'g')}
      {o.kind === 'door' ? <path className="pl-thin" d={s ? `M${a} ${near}V${near + (side === 'nord' ? 1 : -1) * o.width}A${o.width} ${o.width} 0 0 ${side === 'nord' ? 0 : 1} ${b} ${near}` : ''} />
        : <><path className="pl-thin" d={s ? `M${a} ${lo}H${b}M${a} ${lo + T}H${b}` : `M${lo} ${a}V${b}M${lo + T} ${a}V${b}`} /><path className="pl-glass" d={s ? `M${a} ${mid}H${b}` : `M${mid} ${a}V${b}`} /></>}
    </g>
  }
  const has = (l: PlanLayer) => !upTo ? l !== 'mobila' : PLAN_LAYERS.indexOf(l) <= PLAN_LAYERS.indexOf(upTo)
  const layer = (l: PlanLayer, children: ReactNode) => has(l) && <g data-layer={l} className={upTo === l ? 'is-new' : undefined}>{children}</g>
  // terasa se vede la parter, balconul la etaj; la parter din balcon rămân stâlpii și conturul de deasupra. Cotele stau dincolo de ele
  const out = level ? 0 : plan.terrace ?? 0, bal = plan.balcony, side = bal?.depth ?? 0, south = D + T + out
  // coșul stă pe afară, pe toată înălțimea; la vest împinge cotele, ca să nu cadă peste ele. Balconul îl trimite la nord, deci nu se întâlnesc
  const cos = useMemo(() => stoneOf(params, plan)?.chimney, [params, plan]), west = cos?.side === 'vest' ? cos.depth : side, westEdge = -T - west
  const pad = 1.9, st = plan.stair
  const place = (name: string, w: number, d: number, x: number, y: number, turn = false) => <g className="pl-name" transform={`translate(${x} ${y})${turn ? ' rotate(-90)' : ''}`}><text style={{ fontSize: 0.34 }}>{name}</text><text className="pl-area" y={0.39} style={{ fontSize: 0.28 }}>{num(w * d, 1)} m²</text></g>
  return (
    <svg className="plan2d" viewBox={`${westEdge - pad} ${-T - 0.8} ${W + 2 * T + west + pad + 0.8} ${D + 2 * T + out + 0.8 + pad + 0.65}`} role="img" aria-label={`Plan ${level ? 'etaj' : 'parter'}, ${num(W, 1)} pe ${num(D, 1)} metri${out ? ', cu terasă' : ''}${level && bal ? ', cu balcon' : ''}${cos ? ', cu coș din piatră' : ''}`}>
      {upTo && <path className="pl-grid" d={Array.from({ length: Math.floor(W) + 3 }, (_, i) => `M${i - 1} -1V${D + 1}`).join('') + Array.from({ length: Math.floor(D) + 3 }, (_, i) => `M-1 ${i - 1}H${W + 1}`).join('')} />}
      {(out > 0 || bal) && layer('pereti', <>
        {out > 0 && <rect className="pl-out" x={-T} y={D + T} width={W + 2 * T} height={out} />}
        {bal && <rect className={level ? 'pl-out' : 'pl-above'} x={westEdge} y={-T} width={side} height={D + 2 * T} />}
        {bal && level === 1 && <path className="pl-glass" d={`M${-T} ${-T + 0.09}H${westEdge + 0.09}V${D + T - 0.09}H${-T}`} />}
        {bal && [-1, -1 / 3, 1 / 3, 1].map(s => <rect key={s} className="pl-wall" x={westEdge + 0.03} y={D / 2 + s * (D / 2 + T - 0.09) - 0.06} width={0.12} height={0.12} />)}
      </>)}
      {layer('pereti', <><path className="pl-ins" fillRule="evenodd" d={`M${-T} ${-T}H${W + T}V${D + T}H${-T}ZM${-tm} ${-tm}V${D + tm}H${W + tm}V${-tm}Z`} />
      <path className="pl-wall" fillRule="evenodd" d={`M${-tm} ${-tm}H${W + tm}V${D + tm}H${-tm}ZM0 0V${D}H${W}V0Z`} />
      <rect className="pl-floor" width={W} height={D} /></>)}
      {cos && layer('pereti', <g className="pl-chimney" transform={cos.side === 'vest' ? `translate(${-T} ${cos.at}) rotate(-90)` : `translate(${cos.at} ${-T})`}><title>Coș din piatră</title>
        <rect className="pl-wall" x={-cos.width / 2} y={-cos.depth} width={cos.width} height={cos.depth} />{[-0.22, 0.22].map(s => <circle key={s} className="pl-gap" cx={s * cos.width} cy={-cos.depth / 2} r={0.1} />)}
      </g>)}
      {st && layer('scara', <g className="pl-thin">{Array.from({ length: 8 }, (_, i) => { const d = (st.depth - 0.95) / 7, z = st.z + 0.95 + d * i; return <path key={i} d={`M${st.x} ${z}h${st.width}`} /> })}<path d={`M${st.x + 1} ${st.z + 0.95}V${st.z + st.depth}M${st.x + 0.5} ${st.z + st.depth - 0.1}V${st.z + 0.5}H${st.x + 1.5}V${st.z + st.depth - 0.35}l-.12-.18m.12.18l.12-.18`} /></g>)}
      {layer('pereti', inner.map((w, i) => {
        const o = has('goluri') ? w.opening : undefined, t = 0.115, segs = o ? [[w.from, o.at], [o.at + o.width, w.to]] : [[w.from, w.to]]
        return <g key={i}>{segs.map(([a, b], j) => b > a && (w.axis === 'z' ? <rect key={j} className="pl-wall" x={w.pos - t / 2} y={a - t / 2} width={t} height={b - a + t} /> : <rect key={j} className="pl-wall" x={a - t / 2} y={w.pos - t / 2} width={b - a + t} height={t} />))}</g>
      }))}
      {layer('goluri', <>{inner.map((w, i) => {
        const o = w.opening; if (o?.kind !== 'door') return null
        const room = rooms.find(r => r.id === o.room)!, into = w.axis === 'z' ? Math.sign((room.x0 + room.x1) / 2 - w.pos) : Math.sign((room.z0 + room.z1) / 2 - w.pos)
        return <path key={i} className="pl-thin" d={w.axis === 'z' ? `M${w.pos} ${o.at}h${into * o.width}A${o.width} ${o.width} 0 0 ${into > 0 ? 1 : 0} ${w.pos} ${o.at + o.width}` : `M${o.at} ${w.pos}v${into * o.width}A${o.width} ${o.width} 0 0 ${into > 0 ? 0 : 1} ${o.at + o.width} ${w.pos}`} />
      })}{outer.flatMap(o => o.openings.map((g, i) => opening(g, o.side, i)))}
        {bal && level === 1 && <path className="pl-thin" d={[bal.door.at, bal.door.at + bal.door.width].map(z => `M${-T - 0.12} ${z}H0.12`).join('')} />}</>)}
      {layer('mobila', <ModelFurniture />)}
      {layer('nume', rooms.map(r => {
        const w = r.x1 - r.x0, cx = (r.x0 + r.x1) / 2, onStair = st && r.kind === 'hol' && Math.abs(r.x0 - st.x) < 1e-6
        const x = onStair ? (r.x0 + st.width + r.x1) / 2 : cx, ww = onStair ? w - st.width : w, fs = Math.min(0.34, (ww * 1.5) / r.name.length), y = (r.z0 + r.z1) / 2
        return <g key={r.id} className="pl-name"><text x={x} y={y} style={{ fontSize: fs }}>{r.name}</text><text className="pl-area" x={x} y={y + fs * 1.15} style={{ fontSize: Math.min(0.28, ww * 0.16) }}>{num(area(r), 1)} m²</text></g>
      }))}
      {out > 0 && layer('nume', place('Terasă', W + 2 * T, out, W / 2, D + T + out / 2 - 0.1))}
      {bal && level === 1 && layer('nume', place('Balcon', D + 2 * T, side, -T - side / 2 - 0.05, D / 2, true))}
      <g className="pl-dim">{layer('cote', <>
        {cutsX.slice(1).map((b, i) => dim(cutsX[i], b, south + 0.7, 'x', 'x' + i))}{dim(-T, W + T, south + 1.35, 'x', 'X')}{bal && level === 1 && dim(westEdge, -T, south + 1.35, 'x', 'B')}
        {cutsZ.slice(1).map((b, i) => dim(cutsZ[i], b, westEdge - 0.55, 'z', 'z' + i))}{dim(-T, D + T, westEdge - 1.2, 'z', 'Z')}{out > 0 && dim(D + T, south, westEdge - 1.2, 'z', 'T')}
      </>)}</g>
      <g className="pl-dim" transform={`translate(${W + T - 5} ${south + 2.05})`}><path d="M0 0H5M0-.1V.1M1-.1V.1M2-.1V.1M5-.1V.1" /><text x="0" y=".38">0</text><text x="1" y=".38">1</text><text x="2" y=".38">2</text><text x="5" y=".38">5 m</text></g>
      <g className="pl-north" transform={`translate(${westEdge - 0.9} ${south + 1.75})`}><circle r=".36" /><path d="M0-.3 .13 .16 0 .07-.13 .16Z" /><text y="-.46">N</text></g>
    </svg>
  )
}
