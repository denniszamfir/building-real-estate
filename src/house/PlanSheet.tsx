import type { HouseParams } from '../engine/params.ts'
import { num } from '../ui/kit.tsx'
import { wallThickness } from './Plan2D.tsx'
import './plan2d.css'

/** Un A3 culcat, în centimetri. */
export const SHEET = { width: 42, height: 29.7 }
const SCALE = 50, M = SCALE / 100 // metri reali pentru un centimetru de hârtie
/** Cât ocupă casa pe hârtie, la exterior, în centimetri. */
export const onPaper = (p: HouseParams) => { const t = 2 * wallThickness(p); return { width: (p.width + t) / M, height: (p.depth + t) / M } }

/** Foaia pregătită pentru plan: chenar, cartuș, nord, scară grafică și, la cerere, locul casei. Unitatea din SVG este metrul real. */
export function PlanSheet({ params, footprint }: { params: HouseParams; footprint?: boolean }) {
  const W = SHEET.width * M, H = SHEET.height * M, l = 2 * M, e = 1 * M // 2 cm la îndosariere, 1 cm în rest
  const paper = onPaper(params), w = paper.width * M, d = paper.height * M, x = 4.2, y = 1.9
  const cm = (v: number) => `${num(v, 1)} cm`, m = (v: number) => `${num(v, 2)} m`
  return <svg className="plan2d" viewBox={`-.1 -.1 ${W + 0.2} ${H + 0.2}`} role="img" aria-label={footprint ? `Foaie A3 la scara 1:50, cu locul casei: ${m(w)} pe ${m(d)}` : 'Foaie A3 goală la scara 1:50, cu chenar, cartuș, nord și scară grafică'}>
    <rect className="pl-paper" width={W} height={H} />
    <path className="pl-grid" d={Array.from({ length: 19 }, (_, i) => `M${l + i + 1} ${e}V${H - e}`).join('') + Array.from({ length: 13 }, (_, i) => `M${l} ${e + i + 1}H${W - e}`).join('')} />
    <rect className="pl-frame" x={l} y={e} width={W - l - e} height={H - 2 * e} />
    <g className="pl-note">
      <rect className="pl-paper" x={W - e - 6.5} y={H - e - 2.1} width={6.5} height={2.1} />
      <path d={`M${W - e - 6.5} ${H - e}v-2.1h6.5M${W - e - 6.5} ${H - e - 1.05}h6.5M${W - e - 2.9} ${H - e}v-1.05`} />
      <text className="is-start" x={W - e - 6.2} y={H - e - 1.35}>Casa-model, parter</text>
      <text className="is-start" x={W - e - 6.2} y={H - e - 0.35}>Scara 1:50</text><text className="is-start" x={W - e - 2.6} y={H - e - 0.35}>Planșa 1</text>
      <path d={`M${l + 0.8} ${H - e - 0.9}h5m-5-.15v.3m1-.3v.3m1-.3v.3m3-.3v.3`} />
      {[0, 1, 2, 5].map(v => <text key={v} x={l + 0.8 + v} y={H - e - 0.25}>{v === 5 ? '5 m' : v}</text>)}
      <g transform={`translate(${W - e - 1.3} ${e + 1.7})`}><circle r=".7" fill="none" stroke="currentColor" strokeWidth=".035" /><path className="pl-solid" d="M0-.6 .26 .32 0 .14-.26 .32Z" /><text y="-.85">N</text></g>
    </g>
    {footprint && <g className="pl-note">
      <rect className="pl-foot" x={x} y={y} width={w} height={d} />
      <text x={x + w / 2} y={y + d / 2}>Locul casei</text>
      <path d={`M${x} ${y + d + 0.8}h${w}m-${w}-.2v.4m${w}-.4v.4M${x - 0.8} ${y}v${d}m-.2-${d}h.4m-.4 ${d}h.4`} />
      <text x={x + w / 2} y={y + d + 0.6}>{m(w)}</text><text className="is-mute" x={x + w / 2} y={y + d + 1.45}>{cm(paper.width)} pe hârtie</text>
      <text transform={`translate(${x - 1} ${y + d / 2}) rotate(-90)`}>{m(d)}</text><text className="is-mute" transform={`translate(${x - 1.7} ${y + d / 2}) rotate(-90)`}>{cm(paper.height)} pe hârtie</text>
    </g>}
  </svg>
}
