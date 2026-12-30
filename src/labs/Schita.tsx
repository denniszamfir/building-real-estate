import { ArrowCounterClockwise, ArrowsClockwise, CheckCircle, Trash, Warning, XCircle } from '@phosphor-icons/react'
import { useMemo, useRef, useState } from 'react'
import '../house/plan2d.css'
import { Big, IconButton, num, Pills } from '../ui/kit.tsx'
import type { Mark } from './calc.ts'
import { addWall, area, checkPlan, cuts, doorAt, doorHit, EMPTY, erase, FAULTY, H, isEntry, KINDS, LEAF, nameRoom, parseM, removeWall, roomAt, rooms, THIN, turnDoor, U, W, WIN, windowAt, type Door, type Kind, type Sketch } from './schita.ts'
import { Say, useSize, type Tone } from './parts.tsx'

type P = [number, number]
type Tool = 'perete' | 'usa' | 'fereastra' | 'camera' | 'sterge'
type Sel = { room?: string; door?: string } | null
const MI = { bun: CheckCircle, merge: Warning, gresit: XCircle }, COL: Record<Mark, string> = { bun: 'var(--good)', merge: '#8a6100', gresit: 'var(--bad)' }
const T = 0.8, BRICK = 0.5, t = THIN / U // grosimi în pătrățele: 40 cm cu izolație, 25 cm zidărie, 11,5 cm interior
const snap = ([x, y]: P): P => [Math.min(W, Math.max(0, Math.round(x))), Math.min(H, Math.max(0, Math.round(y)))]
const lock = (a: P, b: P): P => Math.abs(b[0] - a[0]) >= Math.abs(b[1] - a[1]) ? [b[0], a[1]] : [a[0], b[1]]

function DoorShape({ d, on, bad }: { d: Door; on?: boolean; bad?: boolean }) {
  const g = (2 - LEAF / U) / 2, l = LEAF / U, h = d.axis === 'h', a0 = (h ? d.x : d.y) + g, pivot = d.hinge ? a0 + l : a0, end = d.hinge ? a0 : a0 + l, c = h ? d.y : d.x, tip = c + d.side * l
  const sweep = (d.side === 1) === !d.hinge ? (h ? 0 : 1) : (h ? 1 : 0), th = isEntry(d) ? T : t, lo = isEntry(d) ? (c === 0 ? -T : c) : c - t / 2
  return <g className={`sk-door ${on ? 'is-on' : ''} ${bad ? 'is-bad' : ''}`}>
    <rect className="sk-gap" {...(h ? { x: a0, y: lo - 0.01, width: l, height: th + 0.02 } : { x: lo - 0.01, y: a0, width: th + 0.02, height: l })} />
    <path className="sk-swing" d={h ? `M${pivot} ${c}V${tip}A${l} ${l} 0 0 ${sweep} ${end} ${c}Z` : `M${c} ${pivot}H${tip}A${l} ${l} 0 0 ${sweep} ${c} ${end}Z`} />
    <path className="sk-leaf" d={h ? `M${pivot} ${c}V${tip}` : `M${c} ${pivot}H${tip}`} />
  </g>
}

export function SketchPlan({ s, mini, ghost, cursor, sel, marks = [], onDown, onMove, onUp, onKey, tool }: { s: Sketch; mini?: boolean; ghost?: { a: P; b: P; cut?: boolean } | null; cursor?: P | null; sel?: Sel; marks?: ReturnType<typeof checkPlan>; onDown?: (p: P) => void; onMove?: (p: P) => void; onUp?: (p: P | null) => void; onKey?: (e: React.KeyboardEvent) => void; tool?: Tool }) {
  const [ref, { w, h }] = useSize<HTMLDivElement>(), svg = useRef<SVGSVGElement>(null), rs = useMemo(() => rooms(s), [s])
  const L = mini ? 1.2 : 1.6, B = mini ? 1.2 : 4, top = mini ? 1.6 : 2.5, k = Math.max(1, Math.min((w - 20) / (W + L + 1.6), (h - 20) / (H + top + B))), px = 1 / k
  const vb = [-(w / k - W) / 2 - (L - 1.6) / 2, -(h / k - H - B + top) / 2, w / k, h / k]
  const at = (e: React.PointerEvent): P => { const r = svg.current!.getBoundingClientRect(); return [vb[0] + (e.clientX - r.left) / k, vb[1] + (e.clientY - r.top) / k] }
  const c = [0, ...cuts(s), W], real = c.slice(1).map((b, i) => (b - c[i]) * U), y1 = H + T + 1.5, y2 = H + T + 2.8, off = 0.22
  const tick = (x: number, y: number) => `M${x - off} ${y + off}l${2 * off} ${-2 * off}M${x} ${y - 0.4}v.8`
  const badDoor = new Set(marks.filter(m => m.mark === 'gresit').flatMap(m => [m.door, m.other])), badRoom = new Set(marks.filter(m => m.mark === 'gresit').map(m => m.room))
  return <div ref={ref} className="lab-plan">{w > 0 && <svg ref={svg} width={w} height={h} viewBox={vb.join(' ')} className={`sk ${mini ? '' : `sk--${tool}`}`}
    {...(mini ? {} : { role: 'application', tabIndex: 0, 'aria-label': 'Plan pe caroiaj de 50 cm. Săgețile mută punctul, Enter folosește unealta aleasă, Escape renunță.', onKeyDown: onKey,
      onPointerDown: (e: React.PointerEvent) => { svg.current!.setPointerCapture(e.pointerId); onDown?.(at(e)) }, onPointerMove: (e: React.PointerEvent) => onMove?.(at(e)), onPointerUp: (e: React.PointerEvent) => onUp?.(at(e)), onPointerCancel: () => onUp?.(null) })}>
    <rect className="pl-ins" x={-T} y={-T} width={W + 2 * T} height={H + 2 * T} /><rect className="pl-wall" x={-BRICK} y={-BRICK} width={W + 2 * BRICK} height={H + 2 * BRICK} /><rect className="pl-floor" width={W} height={H} />
    {rs.map(r => (sel?.room === r.id || badRoom.has(r.id)) && <path key={r.id} className={sel?.room === r.id ? 'sk-sel' : 'sk-badroom'} d={r.cells.map(([x, y]) => `M${x} ${y}h1v1h-1Z`).join('')} />)}
    <path className="sk-grid" strokeWidth={px} d={Array.from({ length: W - 1 }, (_, i) => `M${i + 1} 0V${H}`).join('') + Array.from({ length: H - 1 }, (_, i) => `M0 ${i + 1}H${W}`).join('')} />
    <path className="sk-grid sk-grid--m" strokeWidth={px} d={Array.from({ length: W / 2 - 1 }, (_, i) => `M${2 * i + 2} 0V${H}`).join('') + Array.from({ length: H / 2 - 1 }, (_, i) => `M0 ${2 * i + 2}H${W}`).join('')} />
    {s.walls.map(e => { const [x, y] = e.slice(1).split(',').map(Number); return <rect key={e} className="pl-wall" {...(e[0] === 'h' ? { x: x - t / 2, y: y - t / 2, width: 1 + t, height: t } : { x: x - t / 2, y: y - t / 2, width: t, height: 1 + t })} /> })}
    {s.wins.map(o => { const hz = o.axis === 'h', lo = (hz ? o.y : o.x) ? (hz ? H : W) : -T, a = hz ? o.x : o.y; return <g key={o.id}><rect className="sk-gap" {...(hz ? { x: a, y: lo, width: WIN, height: T } : { x: lo, y: a, width: T, height: WIN })} />
      <path className="sk-line" d={hz ? `M${a} ${lo}h${WIN}m0 ${T}h${-WIN}` : `M${lo} ${a}v${WIN}m${T} 0v${-WIN}`} /><path className="sk-glass" d={hz ? `M${a} ${lo + T / 2}h${WIN}` : `M${lo + T / 2} ${a}v${WIN}`} /></g> })}
    {s.doors.map(d => <DoorShape key={d.id} d={d} on={sel?.door === d.id} bad={badDoor.has(d.id)} />)}
    {rs.map(r => { const n = r.kind ? KINDS[r.kind].name : !mini && rs.length > 1 ? 'fără nume' : ''; return n && <g key={r.id} className="sk-name" pointerEvents="none"><text x={r.at[0]} y={r.at[1]} fontSize={14 * px} className={r.kind ? '' : 'is-mute'}>{n}</text>{!mini && <text className="is-mute" x={r.at[0]} y={r.at[1] + 17 * px} fontSize={12.5 * px}>{num(area(s, r), 1)} m²</text>}</g> })}
    {!mini && <g className="sk-dim" fontSize={13.5 * px} strokeWidth={px} pointerEvents="none">
      {real.length > 1 && <><path d={`M0 ${y1}H${W}` + c.map(x => tick(x, y1)).join('')} />{real.map((v, i) => { const m = parseM(s.cote[i] ?? ''), ok = Math.abs(m - v) < 0.005; return <text key={i} className={Number.isNaN(m) ? 'is-ask' : ok ? '' : 'is-wrong'} x={(c[i] + c[i + 1]) / 2} y={y1 - 6 * px}>{Number.isNaN(m) ? '?' : num(m, 2)}</text> })}</>}
      <path d={`M0 ${y2}H${W}` + tick(0, y2) + tick(W, y2)} /><text x={W / 2} y={y2 - 6 * px}>{num(W * U, 2)}</text>
    </g>}
    {ghost && <path className={`sk-ghost ${ghost.cut ? 'is-cut' : ''}`} d={`M${ghost.a}L${ghost.b}`} />}
    {ghost && <text className="sk-len" fontSize={13.5 * px} x={(ghost.a[0] + ghost.b[0]) / 2} y={(ghost.a[1] + ghost.b[1]) / 2 - 10 * px}>{num((Math.abs(ghost.a[0] - ghost.b[0]) + Math.abs(ghost.a[1] - ghost.b[1])) * U, 2)} m</text>}
    {cursor && <circle className="sk-cursor" cx={cursor[0]} cy={cursor[1]} r={6 * px} strokeWidth={2 * px} />}
  </svg>}</div>
}

const TOOLS: { value: Tool; label: string }[] = [{ value: 'perete', label: 'Perete' }, { value: 'usa', label: 'Ușă' }, { value: 'fereastra', label: 'Fereastră' }, { value: 'camera', label: 'Cameră' }, { value: 'sterge', label: 'Șterge' }]
const HINT: Record<Tool, string> = {
  perete: 'Trage de la un punct la altul. Un pătrățel are 50 cm.', usa: 'Apasă pe un perete. Pe o ușă pusă deja, apasă ca să o întorci.', fereastra: 'Apasă pe un perete exterior.',
  camera: 'Apasă pe o încăpere, apoi alege din dreapta ce e.', sterge: 'Apasă pe o ușă, o fereastră sau un perete.',
}

function explain(s: Sketch, cs: ReturnType<typeof checkPlan>): { tone: Tone; title: string; text: string } {
  if (!s.walls.length) return { tone: 'info', title: 'Ai o casă goală, de 9 × 7 m.', text: 'Împarte-o în living, bucătărie, dormitor, baie și hol. Începe cu peretele cel mai lung.' }
  const c = cs.find(c => c.mark === 'gresit') ?? cs.find(c => c.mark === 'merge')
  if (c) return { tone: c.mark === 'gresit' ? 'pericol' : 'atentie', title: `${c.label}.`, text: c.why }
  return { tone: 'bun', title: 'Planul e gata de discutat.', text: 'Ușile, lumina, mărimile și cotele se potrivesc. Arhitectul verifică mai departe structura, terenul și regulile locului.' }
}

export default function Schita({ compact }: { compact?: boolean }) {
  const [hist, setHist] = useState<Sketch[]>([EMPTY]), s = hist[hist.length - 1], [tool, setTool] = useState<Tool>('perete'), [sel, setSel] = useState<Sel>(null)
  const [from, setFrom] = useState<P | null>(null), [to, setTo] = useState<P | null>(null), [cur, setCur] = useState<P | null>(null), [note, setNote] = useState('')
  const rs = useMemo(() => rooms(s), [s]), marks = useMemo(() => checkPlan(s), [s]), good = marks.filter(m => m.mark === 'bun').length
  const room = rs.find(r => r.id === sel?.room), door = s.doors.find(d => d.id === sel?.door), c = [0, ...cuts(s), W]
  const put = (n: Sketch | null, fail = '') => { setNote(n ? '' : fail); if (n && n !== s) setHist(h => [...h.slice(-60), n]) }
  const start = (n: Sketch) => { setHist(h => [...h.slice(-60), n]); setSel(null); setNote('') }
  const drop = () => { setFrom(null); setTo(null) }
  const act = (p: P) => {
    if (tool === 'usa') {
      const d = doorHit(s, ...p); if (d) { setSel({ door: d.id }); return put(turnDoor(s, d.id)) }
      const n = doorAt(s, ...p); put(n, 'Ușa are nevoie de un perete liber de 1 m. Alege alt loc.'); setSel(n ? { door: n.doors[n.doors.length - 1].id } : null)
    } else if (tool === 'fereastra') put(windowAt(s, ...p), 'Fereastra se pune într-un perete exterior, pe 1,50 m liberi.')
    else if (tool === 'camera') { const r = p[0] >= 0 && p[1] >= 0 && p[0] <= W && p[1] <= H ? roomAt(rs, ...p) : undefined; setSel(r ? { room: r.id } : null); setNote('') }
    else if (tool === 'sterge') { put(erase(s, ...p), 'Aici nu e nimic de șters. Pereții exteriori rămân.'); setSel(null) }
  }
  const finish = (a: P, b: P) => { const e = lock(a, b), moved = a[0] !== e[0] || a[1] !== e[1]; if (moved) { put(tool === 'sterge' ? removeWall(s, a, e) : addWall(s, a, e)); setSel(null) } else if (tool === 'perete') setNote('Ține apăsat și trage, ca să desenezi un perete.'); return moved }
  const draws = tool === 'perete' || tool === 'sterge'
  const key = (e: React.KeyboardEvent) => {
    const m = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]
    if (m) { e.preventDefault(); const n = snap([(cur ?? [W / 2, H / 2])[0] + m[0], (cur ?? [W / 2, H / 2])[1] + m[1]]); setCur(n); if (from) setTo(lock(from, n)) }
    else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (!cur) return setCur([W / 2, H / 2]); if (tool !== 'perete') return act(cur); if (from) { finish(from, cur); drop() } else { setFrom(cur); setTo(cur) } }
    else if (e.key === 'Escape') { drop(); setSel(null) }
  }
  const setCota = (i: number, v: string) => { const cote = c.slice(1).map((_, j) => (j === i ? v : s.cote[j] ?? '')); setHist(h => [...h.slice(0, -1), { ...s, cote }]) }
  return <div className={`lab lab-camera lab-schita ${compact ? 'lab--compact' : ''}`}>
    <div className="lab-main">
      <div className="lab-camera__stage">
        <SketchPlan s={s} tool={tool} sel={sel} marks={marks} cursor={cur} ghost={from && to && (from[0] !== to[0] || from[1] !== to[1]) ? { a: from, b: to, cut: tool === 'sterge' } : null} onKey={key}
          onDown={p => { setCur(null); if (draws) { const q = snap(p); setFrom(q); setTo(q) } else act(p) }}
          onMove={p => { if (from && !cur) setTo(lock(from, snap(p))) }}
          onUp={p => { if (from && !cur) { if (p && !finish(from, snap(p)) && tool === 'sterge') act(p); drop() } }} />
        <div className="lab-float lab-float--tl"><Pills small label="Unealta" value={tool} options={TOOLS} onChange={v => { setTool(v); drop(); setNote('') }} /></div>
        <div className="lab-schita__acts"><button type="button" onClick={() => start(EMPTY)}>Foaie goală</button><button type="button" onClick={() => start(FAULTY)}>Plan cu greșeli</button></div>
        <p className="lab-schita__hint" role="status">{note || HINT[tool]}</p>
      </div>
      <Say {...explain(s, marks)} />
    </div>
    <aside className="lab-side">
      <div className="lab-row"><div className="lab-stat"><span className="lab-stat__label">Verificări trecute</span><Big value={good} unit={`din ${marks.length}`} /></div>
        <IconButton clear label="Înapoi cu un pas" disabled={hist.length < 2} onClick={() => { setHist(h => h.slice(0, -1)); setSel(null) }}><ArrowCounterClockwise size={18} /></IconButton></div>
      {room ? <section className="lab-cur"><h3>Ce e aici?</h3><Pills small label="Rolul încăperii" value={room.kind ?? ''} options={(Object.keys(KINDS) as Kind[]).map(k => ({ value: k as string, label: KINDS[k].name }))} onChange={k => put(nameRoom(s, room, k as Kind))} /></section>
        : door ? <section className="lab-cur"><div className="lab-row"><h3>Ușa</h3><IconButton clear label="Întoarce ușa" onClick={() => put(turnDoor(s, door.id))}><ArrowsClockwise size={18} /></IconButton><IconButton clear label="Scoate ușa" onClick={() => { put({ ...s, doors: s.doors.filter(d => d !== door) }); setSel(null) }}><Trash size={18} /></IconButton></div></section> : null}
      {c.length > 2 && <section className="lab-cote"><h3>Cotele de jos, în metri</h3><div>{c.slice(1).map((_, i) => <label key={i}><span className="sr">Cota {i + 1} din {c.length - 1}, de la stânga</span><input inputMode="decimal" placeholder="?" value={s.cote[i] ?? ''} onChange={e => setCota(i, e.target.value)} /></label>)}</div></section>}
      <ul className="lab-checks">{[...marks].sort((a, b) => 'gmb'.indexOf(a.mark[0]) - 'gmb'.indexOf(b.mark[0])).map(m => { const M = MI[m.mark]; return <li key={m.id}><button type="button" onClick={() => setSel(m.door ? { door: m.door } : m.room ? { room: m.room } : null)}><M size={20} weight="fill" color={COL[m.mark]} aria-label={m.mark === 'bun' ? 'Bine' : m.mark === 'merge' ? 'De completat' : 'Greșit'} /><span>{m.label}</span>{m.mark === 'gresit' && <small className="mute">{m.why}</small>}</button></li> })}</ul>
    </aside>
  </div>
}
