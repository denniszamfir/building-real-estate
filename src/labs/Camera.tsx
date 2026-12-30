import { ArrowClockwise, CheckCircle, Plus, Trash, Warning, XCircle } from '@phosphor-icons/react'
import { useId, useMemo, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { textureUrl } from '../lib/textures.ts'
import { Big, IconButton, Pills, num } from '../ui/kit.tsx'
import { checks, doorRect, FURN, newFurn, place, rect, ROOMS, widestPath, type Check, type Furn, type FurnKind, type Mark, type PathResult, type Room } from './calc.ts'
import { low, Say, useSize, type Tone } from './parts.tsx'

const COL: Record<Mark, string> = { bun: 'var(--good)', merge: '#8a6100', gresit: 'var(--bad)' }, BAND: Record<Mark, string> = { bun: '#8fcfa9', merge: '#ffd666', gresit: '#f49a80' }
const MI = { bun: CheckCircle, merge: Warning, gresit: XCircle }
const src = (t: Parameters<typeof textureUrl>[0]) => textureUrl(t).slice(4, -1)
export const pathMark = (w: number): Mark => w >= 80 ? 'bun' : w >= 60 ? 'merge' : 'gresit'

/** Desenele de mobilă, în centimetri, cu fața în jos (spre +y). */
function Shape({ f, id }: { f: Furn; id: string }) {
  const { w, d } = f, box = (x: number, y: number, a: number, b: number, r = 3, fill = '#fff', o = {}) => <rect x={x} y={y} width={a} height={b} rx={r} fill={fill} stroke="#15181a" strokeWidth="1.1" {...o} />
  const S: Record<FurnKind, () => ReactNode> = {
    canapea: () => { const n = w > 200 ? 3 : 2, a = 18; return <>{box(0, 0, w, d, 12, `url(#${id}tx)`)}{Array.from({ length: n }, (_, i) => <g key={i}>{box(a + ((w - 2 * a) / n) * i, 22, (w - 2 * a) / n, d - 24, 6, '#f3efe8')}</g>)}<path d={`M${a} ${d - 3}V22M${w - a} ${d - 3}V22`} stroke="#15181a" strokeWidth="1" /></> },
    fotoliu: () => <>{box(0, 0, w, d, 14, `url(#${id}tx)`)}{box(14, 18, w - 28, d - 22, 8, '#f3efe8')}</>,
    masuta: () => <>{box(0, 0, w, d, Math.min(w, d) * 0.28, `url(#${id}wd)`)}<circle cx={w * 0.7} cy={d * 0.45} r="5.5" fill="#fff" stroke="#15181a" strokeWidth="1" /></>,
    tv: () => <>{box(0, 0, w, d, 3, `url(#${id}wd)`)}{box(w * 0.14, 9, w * 0.72, 6, 2, '#15181a')}</>,
    masa: () => { const n = Math.max(1, Math.floor(w / 62)), c = (x: number, y: number, k: string) => <rect key={k} x={x - 21} y={y - 20} width="42" height="40" rx="9" fill="#f3efe8" stroke="#15181a" strokeWidth="1" />; return <>{Array.from({ length: n }, (_, i) => { const x = (w / n) * (i + 0.5); return [c(x, 4, 'a' + i), c(x, d - 4, 'b' + i)] })}{box(0, 0, w, d, 5, `url(#${id}wd)`)}</> },
    pat: () => { const p = w >= 140 ? 2 : 1, pw = (w - 14 * (p + 1)) / p; return <>{box(0, 0, w, d, 7, '#fbfaf7')}<path d={`M0 62H${w}V${d - 7}a7 7 0 0 1-7 7H7a7 7 0 0 1-7-7Z`} fill={`url(#${id}tx)`} stroke="#15181a" strokeWidth="1.1" /><path d={`M0 62H${w}v22H0Z`} fill="#fff" stroke="#15181a" strokeWidth="1" />{Array.from({ length: p }, (_, i) => <g key={i}>{box(14 + i * (pw + 14), 10, pw, 40, 10, '#fff')}</g>)}</> },
    noptiera: () => <>{box(0, 0, w, d, 4, `url(#${id}wd)`)}<circle cx={w / 2} cy={d / 2} r="9" fill="#fff6d8" stroke="#15181a" strokeWidth="1" /></>,
    dulap: () => { const n = Math.round(w / 60); return <>{box(0, 0, w, d, 2, `url(#${id}wd)`)}<path d={`M6 ${d / 2}H${w - 6}` + Array.from({ length: Math.floor((w - 16) / 9) }, (_, i) => `M${10 + i * 9} ${d * 0.24}l${(i % 3) - 1} ${d * 0.5}`).join('')} stroke="#15181a" strokeWidth=".9" opacity=".65" fill="none" />{Array.from({ length: n }, (_, i) => <path key={i} d={`M${(w / n) * i + (i % 2 ? w / n : 0)} ${d}v${w / n - 4}`} stroke="#15181a" strokeWidth=".8" strokeDasharray="2 4" opacity=".6" />)}</> },
    birou: () => <>{box(w / 2 - 24, d - 14, 48, 44, 18, '#f3efe8')}{box(0, 0, w, d, 3, `url(#${id}wd)`)}{box(w / 2 - 28, 8, 56, 6, 2, '#15181a')}<rect x={w / 2 - 22} y={24} width="44" height="13" rx="3" fill="#fff" stroke="#15181a" strokeWidth=".9" /></>,
    front: () => <>{box(0, 0, w, d, 2, `url(#${id}st)`)}{w >= 200 && box(w * 0.12, 10, 52, 38, 7, '#fff')}{w >= 200 && <circle cx={w * 0.12 + 26} cy={29} r="3" fill="#15181a" />}{box(w - 74, 5, 60, 48, 4, '#23282a')}{[[0, 0], [28, 0], [0, 22], [28, 22]].map(([x, y], i) => <circle key={i} cx={w - 58 + x} cy={18 + y} r={i % 3 ? 7 : 9} fill="none" stroke="#9da8ac" strokeWidth="1.2" />)}<path d={`M0 ${d - 5}H${w}`} stroke="#15181a" strokeWidth=".8" opacity=".5" /></>,
    frigider: () => <>{box(0, 0, w, d, 4, '#eef1f1')}<path d={`M0 ${d - 7}H${w}M${w - 10} ${d - 3.5}h-14`} stroke="#15181a" strokeWidth="1.2" /><path d={`M0 ${d}v${w - 6}`} stroke="#15181a" strokeWidth=".8" strokeDasharray="2 4" /></>,
    insula: () => <>{box(0, 0, w, d, 3, `url(#${id}st)`)}<path d={`M6 ${d - 5}H${w - 6}M6 5H${w - 6}`} stroke="#15181a" strokeWidth=".8" opacity=".4" /></>,
  }
  return S[f.kind]()
}
const turn = (f: Furn) => [`translate(${f.x} ${f.y})`, `translate(${f.x + f.d} ${f.y}) rotate(90)`, `translate(${f.x + f.w} ${f.y + f.d}) rotate(180)`, `translate(${f.x} ${f.y + f.w}) rotate(-90)`][f.rot]

export function Plan({ room, path, marks, sel, onSel, onMove, onRotate, onRemove, mini }: { room: Room; path: PathResult; marks: Check[]; sel?: number; onSel?: (k: number | null) => void; onMove?: (f: Furn, x: number, y: number) => void; onRotate?: (f: Furn) => void; onRemove?: (f: Furn) => void; mini?: boolean }) {
  const [ref, { w, h }] = useSize<HTMLDivElement>(), id = useId(), svg = useRef<SVGSVGElement>(null), grab = useRef<{ key: number; dx: number; dy: number } | null>(null)
  const pad = mini ? 12 : 44, T = 14, s = Math.max(0.1, Math.min((w - 2 * pad) / (room.w + 2 * T), (h - 2 * pad) / (room.h + 2 * T))), u = 1 / s
  const vb = [-(w / s - room.w) / 2, -(h / s - room.h) / 2, w / s, h / s], at = (e: React.PointerEvent) => { const r = svg.current!.getBoundingClientRect(); return [vb[0] + (e.clientX - r.left) / s, vb[1] + (e.clientY - r.top) / s] }
  const hole = (o: Room['door']) => o.side === 'S' ? [o.pos, room.h, o.width, T] : o.side === 'N' ? [o.pos, -T, o.width, T] : o.side === 'V' ? [-T, o.pos, T, o.width] : [room.w, o.pos, T, o.width], [dx, dy, dw, dh] = hole(room.door), [wx, wy, ww, wh] = hole(room.win)
  const dr = doorRect(room), L = room.door.width, arc = room.door.side === 'S' ? `M${dr.x} ${room.h}V${room.h - L}A${L} ${L} 0 0 1 ${dr.x + L} ${room.h}` : room.door.side === 'V' ? `M0 ${dr.y}H${L}A${L} ${L} 0 0 1 0 ${dr.y + L}` : room.door.side === 'N' ? `M${dr.x} 0V${L}A${L} ${L} 0 0 0 ${dr.x + L} 0` : `M${room.w} ${dr.y}H${room.w - L}A${L} ${L} 0 0 0 ${room.w} ${dr.y + L}`
  const pm = pathMark(path.width), pd = path.points.length ? 'M' + path.points.map(p => p.join(' ')).join('L') : ''
  const label = (x: number, y: number, m: Mark, t: string, k: string) => { const M = MI[m], W = (t.length * 7.4 + 30) * u; return <g key={k} transform={`translate(${Math.min(vb[0] + vb[2] - W / 2, Math.max(vb[0] + W / 2, x))} ${y})`} className="lab-plan__pill"><rect x={-W / 2} y={-12 * u} width={W} height={24 * u} rx={12 * u} fill="#fff" stroke={COL[m]} strokeWidth={1.4 * u} /><M x={-W / 2 + 6 * u} y={-8 * u} size={16 * u} weight="fill" color={COL[m]} /><text x={-W / 2 + 25 * u} y={4.6 * u} fontSize={13 * u} fill="#15181a">{t}</text></g> }
  return <div ref={ref} className={`lab-plan ${mini ? 'is-mini' : ''}`}>{w > 0 && <svg ref={svg} width={w} height={h} viewBox={vb.join(' ')} onPointerDown={e => { if (e.target === e.currentTarget) onSel?.(null) }}
    onPointerMove={e => { const g = grab.current; if (!g) return; const [x, y] = at(e), f = room.items.find(i => i.key === g.key); f && onMove?.(f, x - g.dx, y - g.dy) }} onPointerUp={() => { grab.current = null }}>
    <defs>
      {([['fl', 'parquet', 160], ['wd', 'wood', 90], ['tx', 'textile', 46], ['st', 'stone', 150]] as const).map(([k, t, z]) => <pattern key={k} id={id + k} patternUnits="userSpaceOnUse" width={z} height={z}><image href={src(t)} width={z} height={z} /></pattern>)}
      <filter id={id + 'sh'} x="-20%" y="-20%" width="150%" height="150%"><feDropShadow dx="3" dy="5" stdDeviation="5" floodColor="#1e140a" floodOpacity=".32" /></filter>
      <clipPath id={id + 'in'}><rect width={room.w} height={room.h} /></clipPath>
    </defs>
    <rect x={-T} y={-T} width={room.w + 2 * T} height={room.h + 2 * T} rx="2" fill="#2a2f32" /><rect width={room.w} height={room.h} fill={`url(#${id}fl)`} /><rect width={room.w} height={room.h} fill="#fff" opacity=".38" />
    {!mini && <path d={Array.from({ length: Math.floor((room.w - 1) / 50) }, (_, i) => `M${(i + 1) * 50} 0V${room.h}`).join('') + Array.from({ length: Math.floor((room.h - 1) / 50) }, (_, i) => `M0 ${(i + 1) * 50}H${room.w}`).join('')} stroke="#15181a" strokeWidth={u} opacity=".1" />}
    <rect x={dx} y={dy} width={dw} height={dh} fill="#e9e6df" /><rect x={wx} y={wy} width={ww} height={wh} fill="#cfe6f3" stroke="#2a2f32" strokeWidth="1.5" /><path d={wh > ww ? `M${wx + ww / 2} ${wy}v${wh}` : `M${wx} ${wy + wh / 2}h${ww}`} stroke="#2a2f32" strokeWidth="1.5" />
    <g clipPath={`url(#${id}in)`}>{pd && <path d={pd} fill="none" stroke={BAND[pm]} strokeOpacity=".8" strokeWidth={Math.min(path.width, 90)} strokeLinejoin="round" strokeLinecap="butt" />}</g>
    <path d={arc} fill="rgba(255,255,255,.5)" stroke="#15181a" strokeWidth="1.2" strokeDasharray="3 4" /><path d={arc.split('A')[0]} stroke="#15181a" strokeWidth="4" fill="none" />
    <g clipPath={`url(#${id}in)`}>{room.items.map(f => { const r = rect(f), on = f.key === sel, bad = marks.some(c => c.key === f.key && c.mark === 'gresit' && !c.gap); return <g key={f.key} className="lab-furn" {...(mini ? {} : { role: 'button', tabIndex: 0, 'aria-label': `${FURN[f.kind].name} ${f.w} pe ${f.d} cm. Săgețile mută, R rotește, Delete scoate.`, 'aria-pressed': on, onFocus: () => onSel?.(f.key) })}
      onPointerDown={e => { if (mini) return; const [x, y] = at(e); grab.current = { key: f.key, dx: x - f.x, dy: y - f.y }; onSel?.(f.key); svg.current!.setPointerCapture(e.pointerId) }}
      onKeyDown={e => { const m = { ArrowLeft: [-5, 0], ArrowRight: [5, 0], ArrowUp: [0, -5], ArrowDown: [0, 5] }[e.key]; if (m) { e.preventDefault(); onMove?.(f, f.x + m[0], f.y + m[1]) } else if (e.key === 'r' || e.key === 'R') onRotate?.(f); else if (e.key === 'Delete' || e.key === 'Backspace') { e.preventDefault(); onRemove?.(f) } }}>
      <g transform={turn(f)} filter={`url(#${id}sh)`}><Shape f={f} id={id} /></g>
      {(on || bad) && <rect x={r.x - 3 * u} y={r.y - 3 * u} width={r.w + 6 * u} height={r.h + 6 * u} rx={6 * u} fill={bad ? 'rgba(194,58,34,.2)' : 'none'} stroke={bad ? 'var(--bad)' : 'var(--ember)'} strokeWidth={2.4 * u} />}
    </g> })}</g>
    {pd && <path d={pd} fill="none" stroke="#15181a" strokeWidth={2 * u} strokeDasharray={`${u} ${7 * u}`} strokeLinecap="round" pointerEvents="none" className="lab-walk" style={{ '--step': 8 * u } as CSSProperties} />}
    {!mini && <g pointerEvents="none">
      {marks.filter(c => c.gap && c.gap.cm > 0).map(c => { const g = c.gap!, v = g.x1 === g.x2, t = 6 * u; return <g key={c.id}><path d={`M${g.x1} ${g.y1}L${g.x2} ${g.y2}` + (v ? `M${g.x1 - t} ${g.y1}h${2 * t}M${g.x2 - t} ${g.y2}h${2 * t}` : `M${g.x1} ${g.y1 - t}v${2 * t}M${g.x2} ${g.y2 - t}v${2 * t}`)} stroke={COL[c.mark]} strokeWidth={2 * u} />{label((g.x1 + g.x2) / 2, (g.y1 + g.y2) / 2, c.mark, `${num(g.cm)} cm`, 'l')}</g> })}
      {path.pinch && pm !== 'bun' && <g><path d={`M${path.pinch.x1} ${path.pinch.y1}L${path.pinch.x2} ${path.pinch.y2}`} stroke={COL[pm]} strokeWidth={3 * u} />{label((path.pinch.x1 + path.pinch.x2) / 2, (path.pinch.y1 + path.pinch.y2) / 2, pm, `drum ${num(path.width)} cm`, 'p')}</g>}
      <g className="lab-dim" fontSize={13 * u}><path d={`M0 ${-T - 16 * u}H${room.w}M0 ${-T - 21 * u}v${10 * u}M${room.w} ${-T - 21 * u}v${10 * u}`} strokeWidth={u} /><text x={room.w / 2} y={-T - 22 * u} textAnchor="middle">{num(room.w / 100, 2)} m</text>
        <path d={`M${room.w + T + 16 * u} 0V${room.h}M${room.w + T + 11 * u} 0h${10 * u}M${room.w + T + 11 * u} ${room.h}h${10 * u}`} strokeWidth={u} /><text transform={`translate(${room.w + T + 32 * u} ${room.h / 2}) rotate(90)`} textAnchor="middle">{num(room.h / 100, 2)} m</text></g>
    </g>}
  </svg>}</div>
}

function explain(p: PathResult, cs: Check[]): { tone: Tone; title: string; text: string } {
  const bad = cs.filter(c => c.mark === 'gresit'), mid = cs.filter(c => c.mark === 'merge'), hard = bad.find(c => !c.gap)
  if (hard) return { tone: 'pericol', title: hard.label + '.', text: hard.why }
  if (!p.width) return { tone: 'pericol', title: 'Nu ajungi la fereastră.', text: 'Mobila închide drumul de la ușă, deci te urci peste ea ca să aerisești. Întâi desenezi drumul, apoi pui mobila în ce a rămas. Încearcă o piesă mai mică.' }
  if (p.width < 60) return { tone: 'pericol', title: `Drumul spre fereastră se îngustează la ${num(p.width)} cm.`, text: 'Sub 60 cm mergi pe o parte, ca într-un avion. Caută locul marcat pe plan și mută sau micșorează piesa de lângă el.' }
  if (bad.length) { const c = bad[0]; return { tone: 'pericol', title: `${c.label}: doar ${num(c.gap!.cm)} cm.`.replace('doar 75 cm', '75 cm'), text: c.why } }
  if (p.width < 80) return { tone: 'atentie', title: `Drumul spre fereastră are ${num(p.width)} cm.`, text: 'Merge pentru un traseu rar. Pentru unul folosit zilnic ținta e 80-90 cm, ca să treci cu un coș de rufe în brațe.' }
  if (mid.length) { const c = mid[0]; return { tone: 'atentie', title: `Aproape bine. ${c.label}${c.gap ? `: ${num(c.gap.cm)} cm` : ''}.`, text: c.why } }
  return { tone: 'bun', title: 'Camera funcționează.', text: `Drumul de la ușă la fereastră are ${p.width >= 100 ? 'peste 1 m' : `${num(p.width)} cm`} și fiecare piesă are loc în față. Acum notează unde îți trebuie prize: lângă pat, la birou, la televizor, la aspirator.` }
}
const PRESETS = [{ value: 'dormitor', label: 'Dormitor' }, { value: 'living', label: 'Living' }, { value: 'bucatarie', label: 'Bucătărie' }] as const
const KINDS: Record<keyof typeof ROOMS, FurnKind[]> = { dormitor: ['pat', 'noptiera', 'dulap', 'birou', 'fotoliu', 'tv'], living: ['canapea', 'fotoliu', 'masuta', 'tv', 'masa', 'birou', 'dulap'], bucatarie: ['front', 'frigider', 'insula', 'masa'] }

export default function Camera({ compact }: { compact?: boolean }) {
  const [kind, setKind] = useState<keyof typeof ROOMS>('dormitor'), [room, setRoom] = useState(() => ROOMS.dormitor()), [sel, setSel] = useState<number | null>(null)
  const marks = useMemo(() => checks(room), [room]), path = useMemo(() => widestPath(room), [room]), cur = room.items.find(f => f.key === sel) ?? null, pm = pathMark(path.width)
  const upd = (f: Furn, o: Partial<Furn>) => setRoom(r => ({ ...r, items: r.items.map(x => x.key === f.key ? place(r, { ...x, ...o }) : x) }))
  const rotate = (f: Furn) => { const r = rect(f), n = { ...f, rot: ((f.rot + 1) % 4) as Furn['rot'] }, q = rect(n); upd(f, { rot: n.rot, x: f.x + (r.w - q.w) / 2, y: f.y + (r.h - q.h) / 2 }) }
  const remove = (f: Furn) => { setRoom(r => ({ ...r, items: r.items.filter(x => x.key !== f.key) })); setSel(null) }
  const add = (k: FurnKind) => { const f = newFurn(k, room); setRoom({ ...room, items: [...room.items, f] }); setSel(f.key) }
  // o piesă mai mică rămâne lipită de peretele de care era lipită
  const size = (f: Furn, [w, d]: [number, number]) => { const r = rect(f), q = rect({ ...f, w, d }); upd(f, { w, d, x: f.x + r.w >= room.w - 5 ? room.w - q.w : f.x, y: f.y + r.h >= room.h - 5 ? room.h - q.h : f.y }) }
  return <div className={`lab lab-camera ${compact ? 'lab--compact' : ''}`}>
    <div className="lab-main">
      <div className="lab-camera__stage">
        <Plan room={room} path={path} marks={marks} sel={sel ?? undefined} onSel={setSel} onMove={(f, x, y) => upd(f, { x, y })} onRotate={rotate} onRemove={remove} />
        <div className="lab-float lab-float--tl"><Pills small label="Camera" value={kind} options={[...PRESETS]} onChange={k => { setKind(k); setRoom(ROOMS[k]()); setSel(null) }} /></div>
        <div className="lab-camera__add" role="group" aria-label="Adaugă o piesă">{KINDS[kind].map(k => <button key={k} type="button" onClick={() => add(k)}><Plus size={14} weight="bold" />{FURN[k].name}</button>)}</div>
      </div>
      <Say {...explain(path, marks)} />
    </div>
    <aside className="lab-side">
      <div className="lab-stat"><span className="lab-stat__label">Drumul de la ușă la fereastră</span>{path.width ? <Big value={path.width} unit={path.width >= 100 ? 'cm sau mai mult' : 'cm'} /> : <span className="big">închis</span>}<Ruler v={path.width} m={pm} /></div>
      {cur ? <section className="lab-cur"><div className="lab-row"><h3>{FURN[cur.kind].name}</h3><IconButton clear label="Rotește (R)" onClick={() => rotate(cur)}><ArrowClockwise size={18} /></IconButton><IconButton clear label={`Scoate ${low(FURN[cur.kind].name)}`} onClick={() => remove(cur)}><Trash size={18} /></IconButton></div>
        <Pills small label="Mărimea piesei, în cm" value={`${cur.w}x${cur.d}`} options={FURN[cur.kind].sizes.map(([a, b]) => ({ value: `${a}x${b}`, label: `${a} × ${b}` }))} onChange={v => size(cur, v.split('x').map(Number) as [number, number])} /></section>
        : <p className="small mute">Trage o piesă sau alege-o cu Tab. Săgețile o mută cu 5 cm, R o rotește.</p>}
      <ul className="lab-checks">{[...marks].sort((a, b) => 'gmb'.indexOf(a.mark[0]) - 'gmb'.indexOf(b.mark[0])).map(c => { const M = MI[c.mark]; return <li key={c.id}><button type="button" onClick={() => c.key && setSel(c.key)}><M size={20} weight="fill" color={COL[c.mark]} aria-label={c.mark === 'bun' ? 'Bine' : c.mark === 'merge' ? 'La limită' : 'Greșit'} /><span>{c.label}</span>{c.gap && <b className="num">{num(c.gap.cm)} cm</b>}{(c.key === sel || c.mark === 'gresit') && <small className="mute">{c.why}</small>}</button></li> })}</ul>
    </aside>
  </div>
}
const Ruler = ({ v, m }: { v: number; m: Mark }) => <div className="lab-u__scale" role="img" aria-label={`${v} cm; sub 60 e prea strâmt, de la 80 e bine`}><i style={{ width: `${Math.min(100, (v / 120) * 100)}%`, background: COL[m] }} /><s style={{ left: '50%' }}><small className="is-c">60 minim</small></s><s style={{ left: `${(80 / 120) * 100}%` }}><small className="is-r">80 bine</small></s></div>
