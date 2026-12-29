import { useState, type ReactNode } from 'react'

/** Piesele comune ale desenelor văzute dintr-o parte, cu pământul tăiat. Mărimile sunt în metri. */
const C = Math.cos(Math.PI / 6)
export const xy = (x: number, y: number, z = 0): [number, number] => [(x - y) * C, (x + y) / 2 - z]
export const poly = (...a: [number, number, number?][]) => a.map(p => xy(...p).map(v => v.toFixed(2)).join(',')).join(' ')
export const rect = (x: number, y: number, w: number, d: number, z = 0) => poly([x, y, z], [x + w, y, z], [x + w, y + d, z], [x, y + d, z])
const SOIL: [number, string][] = [[.9, '#6d4c36'], [2.6, '#94694a'], [4.4, '#d3ab6c'], [6, '#9a9a94']]

export function Ground({ w, d, dim }: { w: number; d: number; dim?: boolean }) {
  return <g opacity={dim ? .35 : 1}>{SOIL.map(([z, c], i) => { const t = i ? SOIL[i - 1][0] : 0; return <g key={c} fill={c}>
    <polygon points={poly([0, d, -t], [w, d, -t], [w, d, -z], [0, d, -z])} /><polygon points={poly([w, d, -t], [w, 0, -t], [w, 0, -z], [w, d, -z])} style={{ filter: 'brightness(.86)' }} /></g> })}</g>
}
export const Grass = ({ w, d }: { w: number; d: number }) => <polygon points={rect(0, 0, w, d)} fill="#9aa781" />
/** Un volum simplu: trei fețe. */
export function Box({ x, y, w, d, h, z = 0, top, left, right, line, o = 1 }: { x: number; y: number; w: number; d: number; h: number; z?: number; top: string; left: string; right: string; line?: string; o?: number }) {
  const X = x + w, Y = y + d, H = z + h
  return <g fillOpacity={o} stroke={line} strokeWidth={line ? .14 : 0} strokeLinejoin="round"><polygon points={poly([x, Y, z], [X, Y, z], [X, Y, H], [x, Y, H])} fill={left} /><polygon points={poly([X, Y, z], [X, y, z], [X, y, H], [X, Y, H])} fill={right} /><polygon points={rect(x, y, w, d, H)} fill={top} /></g>
}
export const SUN = { top: '#ffd766', left: '#ffb52e', right: '#f98a2b' }
export function Line({ a, b, ...p }: { a: [number, number, number?]; b: [number, number, number?]; stroke?: string; strokeWidth?: number; strokeDasharray?: string }) { const [x1, y1] = xy(...a), [x2, y2] = xy(...b); return <line {...{ x1, y1, x2, y2 }} stroke="#15181a" strokeWidth={.18} strokeLinecap="round" {...p} /> }
/** Măsură cu capete; textul stă pe un fond alb. */
export function Dim({ a, b, text, off = 0, k }: { a: [number, number, number?]; b: [number, number, number?]; text: string; off?: number; k?: number }) {
  const [x1, y1] = xy(...a), [x2, y2] = xy(...b)
  return <g><Line a={a} b={b} strokeWidth={.22} /><circle cx={x1} cy={y1} r={.36} /><circle cx={x2} cy={y2} r={.36} /><Tag x={(x1 + x2) / 2} y={(y1 + y2) / 2 + off} text={text} k={k} /></g>
}
export function Tag({ x, y, text, sun, k = 1 }: { x: number; y: number; text: string; sun?: boolean; k?: number }) { const w = Math.max(2.5, text.length * .78 + 1.8); return <g transform={`translate(${x} ${y}) scale(${k})`}><rect x={-w / 2} y={-1.25} width={w} height={2.5} rx={1.25} fill={sun ? '#ffc93c' : '#fff'} /><text y={.5} textAnchor="middle">{text}</text></g> }
export const Fence = ({ w, d }: { w: number; d: number }) => <g><polygon points={rect(0, 0, w, d, .15)} fill="none" stroke="#ff6a24" strokeWidth={.34} strokeDasharray="1.1 .8" />{([[0, 0], [w, 0], [w, d], [0, d]] as const).map(([x, y]) => <g key={`${x}-${y}`}><Line a={[x, y]} b={[x, y, 2]} strokeWidth={.42} stroke="#7a4a2a" /><circle cx={xy(x, y, 2)[0]} cy={xy(x, y, 2)[1]} r={.62} fill="#ff6a24" /></g>)}</g>
export const Pole = ({ x, y }: { x: number; y: number }) => <g><Line a={[x, y]} b={[x, y, 9]} strokeWidth={.5} stroke="#5b6266" /><Line a={[x - 1.4, y, 8.2]} b={[x + 1.4, y, 8.2]} strokeWidth={.4} stroke="#5b6266" /></g>
export const Svg = ({ box, label, children }: { box: string; label: string; children: ReactNode }) => <svg viewBox={box} role="img" aria-label={label}>{children}</svg>
export const T = ({ x, y, s, children, fill = '#15181a', w = 500 }: { x: number; y: number; s: number; children: ReactNode; fill?: string; w?: number }) => <text x={x} y={y} textAnchor="middle" style={{ fontSize: s, fill, fontWeight: w }}>{children}</text>

/** Același desen, pe etape: fiecare buton arată altă etapă. */
export function Stages({ keys, start = 0 }: { keys: [string, ReactNode][]; start?: number }) {
  const [on, setOn] = useState(start)
  return <div className="pic pic--pick"><div className="pic__stage">{keys.map(([k, g], i) => <div key={k} className={i === on ? 'is-on' : ''} aria-hidden={i !== on}>{g}</div>)}</div>
    <div className="pic__keys" role="group" aria-label="Arată pe desen" style={{ gridTemplateColumns: `repeat(${keys.length}, 1fr)` }}>{keys.map(([k], i) => <button key={k} type="button" aria-pressed={on === i} onClick={() => setOn(i)}><i className="num">{i + 1}</i>{k}</button>)}</div></div>
}
