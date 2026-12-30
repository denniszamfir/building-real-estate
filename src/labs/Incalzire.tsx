import { useId, useMemo, useState } from 'react'
import energie from '../content/energie.json'
import { Big, Pills, Switch, Thermal, num } from '../ui/kit.tsx'
import { ART, crossings, DISTRIB, FUEL_PRICE, heating, SHORT, YEARS, type Fuel, type HeatRow } from './calc.ts'
import { Say, Slider, useSize, type Tone } from './parts.tsx'

const HOUSES = [{ value: 50, label: 'Nouă' }, { value: 100, label: '2000-2015' }, { value: 250, label: 'Veche, neizolată' }]
const k = (v: number) => v >= 1e6 ? `${num(v / 1e6, v % 1e6 ? 2 : 0)} mil.` : `${num(v / 1000)} mii`
const INK = ['var(--ink)', 'var(--deep)'] // două sisteme alese; restul rămân în fundal

/** Costul cumulat pe 20 de ani. Două linii puse în față, restul ca reper. */
const lineAt = (l: number[], y: number) => { const i = Math.min(YEARS - 1, Math.floor(y)); return l[i] + (l[i + 1] - l[i]) * (y - i) }
export function HeatChart({ rows, pair, year, onYear, onPick, mini }: { rows: HeatRow[]; pair: [string, string]; year: number; onYear?: (y: number) => void; onPick?: (id: string) => void; mini?: boolean }) {
  const [ref, { w, h }] = useSize<HTMLDivElement>(), clip = useId()
  const L = mini ? 6 : 62, R = mini ? 6 : 158, T = mini ? 10 : 30, B = mini ? 8 : 34, sorted = [...rows].sort((p, q) => q.line[YEARS] - p.line[YEARS]), off = !mini && !pair.includes(sorted[0].id) && sorted[0].line[YEARS] > sorted[1].line[YEARS] * 1.7 ? sorted[0].id : '', max0 = (off ? sorted[1] : sorted[0]).line[YEARS], step = [20000, 25000, 50000, 100000, 200000, 250000, 500000].find(s => max0 / s <= 5) ?? 500000, max = Math.ceil(max0 / step) * step
  const X = (y: number) => L + (y / YEARS) * (w - L - R), Y = (v: number) => h - B - (v / max) * (h - T - B)
  const d = (r: HeatRow) => 'M' + r.line.map((v, i) => { const s = r.swaps.includes(i - 1) ? `${X(i - 1)} ${Y(r.line[i - 1] + r.device)}L` : ''; return `${s}${X(i)} ${Y(v)}` }).join('L')
  const a = rows.find(r => r.id === pair[0])!, b = rows.find(r => r.id === pair[1])!, cross = crossings(a.line, b.line)
  // etichetele de la capăt nu se calcă: se împing în jos, cu linie de legătură
  const ends = rows.map(r => ({ r, y: r.id === off ? T : Y(r.line[YEARS]), at: 0 })).sort((p, q) => p.y - q.y)
  ends.forEach((e, i) => { e.at = i ? Math.max(e.y, ends[i - 1].at + (ends[i - 1].r.id === off ? 40 : 22)) : Math.max(e.y, T - 8) })
  const over = ends.length ? Math.max(0, ends[ends.length - 1].at - (h - B)) : 0
  if (over) for (let i = ends.length - 1, lim = h - B; i >= 0; i--) { ends[i].at = Math.min(ends[i].at, lim); lim = ends[i].at - 22 }
  const read = (cx: number) => { const x = cx - ref.current!.getBoundingClientRect().left; onYear?.(Math.round(Math.min(YEARS, Math.max(1, ((x - L) / (w - L - R)) * YEARS)))) }
  const key = (e: React.KeyboardEvent) => { const s = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key]; if (s) { e.preventDefault(); onYear?.(Math.min(YEARS, Math.max(1, year + s))) } }
  const tipW = 264, tipX = X(year) + 12 + tipW < w - R ? X(year) + 12 : Math.max(L + 4, X(year) - 12 - tipW)
  return <div ref={ref} className="lab-chart" {...(mini ? { 'aria-hidden': true } : { role: 'slider', tabIndex: 0, 'aria-label': 'Anul la care citești costul cumulat', 'aria-valuemin': 1, 'aria-valuemax': YEARS, 'aria-valuenow': year, 'aria-valuetext': `Anul ${year}: ${SHORT[a.id]} ${num(a.line[year])} lei, ${SHORT[b.id]} ${num(b.line[year])} lei`, onKeyDown: key, onPointerMove: (e: React.PointerEvent) => read(e.clientX), onPointerDown: (e: React.PointerEvent) => read(e.clientX) })}>
    {w > 0 && <svg width={w} height={h}>
      {!mini && <>
        {Array.from({ length: Math.round(max / step) + 1 }, (_, i) => <g key={i}><line x1={L} x2={w - R} y1={Y(i * step)} y2={Y(i * step)} stroke="var(--line)" /><text x={L - 12} y={Y(i * step) + 4.5} textAnchor="end" className="lab-t">{i ? k(i * step) : '0'}</text></g>)}
        {Array.from({ length: YEARS + 1 }, (_, i) => <line key={i} x1={X(i)} x2={X(i)} y1={h - B} y2={h - B + (i % 5 ? 5 : 9)} stroke="var(--ink)" strokeOpacity={i % 5 ? 0.3 : 0.7} />)}
        {[0, 5, 10, 15, 20].map(i => <text key={i} x={X(i)} y={h - 6} textAnchor="middle" className="lab-t">{i ? (i === 20 ? '20 de ani' : i) : 'azi'}</text>)}
        <text x={L} y={13} className="lab-t">lei cheltuiți în total</text>
      </>}
      <clipPath id={clip}><rect x={L} y={off ? T : 0} width={Math.max(0, w - L - R)} height={h} /></clipPath>
      {rows.filter(r => !pair.includes(r.id)).map(r => <path key={r.id} clipPath={`url(#${clip})`} d={d(r)} fill="none" stroke="var(--ink)" strokeOpacity=".2" strokeWidth="1.5" strokeLinejoin="round" />)}
      {!mini && <line x1={X(year)} x2={X(year)} y1={T} y2={h - B} stroke="var(--ink)" strokeOpacity=".55" />}
      {/* în previzualizare liniile se trag până la anul curent */}
      {mini && <clipPath id={clip + 'y'}><rect width={Math.max(0, X(year))} height={h} /></clipPath>}
      {[a, b].map((r, i) => <path key={r.id} clipPath={mini ? `url(#${clip}y)` : undefined} d={d(r)} fill="none" stroke={INK[i]} strokeWidth="3" strokeLinejoin="round" />)}
      {cross.filter(c => !mini || c.year <= year).map((c, i) => <g key={i}><circle cx={X(c.year)} cy={Y(c.lei)} r={mini ? 6 : 9} fill="var(--sun)" stroke="#fff" strokeWidth="2.5" /></g>)}
      {[a, b].map((r, i) => <circle key={r.id} cx={X(year)} cy={Y(lineAt(r.line, year))} r="5.5" fill={INK[i]} stroke="#fff" strokeWidth="2" />)}
      {!mini && ends.map(({ r, y, at }) => { const i = pair.indexOf(r.id), on = i >= 0; return <g key={r.id} className="lab-chart__end" onClick={() => onPick?.(r.id)}><path d={`M${w - R + 3} ${y}C${w - R + 12} ${y} ${w - R + 8} ${at} ${w - R + 18} ${at}`} fill="none" stroke={on ? INK[i] : 'var(--ink)'} strokeOpacity={on ? 1 : 0.25} strokeWidth={on ? 2 : 1} /><text x={w - R + 23} y={at + 4.5} className={`lab-t ${on ? 'is-on' : ''}`}>{SHORT[r.id]}{r.id === off && <tspan x={w - R + 23} dy="17">{k(r.line[YEARS])}, iese din grafic</tspan>}</text></g> })}
    </svg>}
    {!mini && w > 0 && <div className="lab-tip" style={{ left: tipX, top: T }}><span>Anul {year}</span>{[a, b].map((r, i) => <div key={r.id}><i style={{ background: INK[i] }} /><b className="num">{num(r.line[year])} lei</b><span>{SHORT[r.id]}</span></div>)}</div>}
    {!mini && cross.map((c, i) => <span key={i} className={`lab-cross ${i % 2 ? 'is-up' : ''}`} style={{ left: Math.max(L + 4, Math.min(X(c.year) + 12, w - R - 186)), top: Y(c.lei) }}><b>{SHORT[c.cheaper === 'a' ? a.id : b.id]}</b>{c.year < 1 ? 'costă mai puțin din primul an' : `costă mai puțin după ${num(c.year, 0)} ${Math.round(c.year) === 1 ? 'an' : 'ani'}`}</span>)}
  </div>
}

function explain(a: HeatRow, b: HeatRow, y: number, need: number): { tone: Tone; title: string; text: string } {
  const [w, l] = a.line[y] <= b.line[y] ? [a, b] : [b, a], dy = l.year - w.year, di = l.invest - w.invest, n = (r: HeatRow) => ART[r.id]
  const years = y === 1 ? 'După un an' : `După ${y}${y === 20 ? ' de' : ''} ani`
  const why = di > 0 && dy > 0 ? `Câștigă și la investiție, și pe an, deci liniile doar se depărtează.`
    : di > 0 ? `Costă cu ${num(-dy)} lei mai mult pe an, dar pornește cu ${num(di)} lei mai jos, iar diferența anuală nu recuperează încă investiția.`
      : `A costat cu ${num(-di)} lei mai mult la început, dar economisește ${num(dy)} lei în fiecare an și a recuperat diferența.`
  // la o casă prost izolată, izolația e vestea importantă, nu diferența dintre aparate
  if (need > 80) return { tone: 'atentie', title: `${years}, ${n(w)} e în față cu ${num(l.line[y] - w.line[y])} lei.`, text: `Dar vestea mare e casa: arde ${num(w.fuelYear)} lei pe an, iar izolată ca una nouă ar arde ${num((w.fuelYear * 50) / need)}. Izolația schimbă factura mai mult decât sistemul.` }
  return { tone: 'info', title: `${years}, ${n(w)} e în față cu ${num(l.line[y] - w.line[y])} lei față de ${n(l)}.`, text: why }
}

const FUELS: { id: Fuel; label: string; min: number; max: number }[] = [{ id: 'curent', label: 'Curent', min: 0.8, max: 2.8 }, { id: 'gaz', label: 'Gaz', min: 0.2, max: 1 }, { id: 'peleti', label: 'Peleți', min: 0.2, max: 1 }, { id: 'lemn', label: 'Lemne', min: 0.1, max: 0.6 }]

export default function Incalzire({ compact }: { compact?: boolean }) {
  const [m2, setM2] = useState(130), [need, setNeed] = useState(50), [floor, setFloor] = useState(true), [prices, setP] = useState(FUEL_PRICE), [distribution, setD] = useState(false), [replace, setR] = useState(true)
  const [pair, setPair] = useState<[string, string]>(['centrala-gaz-condensatie', 'pompa-caldura-aer-apa']), [year, setYear] = useState(15)
  const h = useMemo(() => heating({ m2, need, floor, prices, distribution, replace }), [m2, need, floor, prices, distribution, replace])
  const pick = (id: string) => setPair(p => p.includes(id) ? p : [p[1], id])
  const A = h.rows.find(r => r.id === pair[0])!, B = h.rows.find(r => r.id === pair[1])!, rank = [...h.rows].sort((x, y) => x.line[year] - y.line[year])
  return <div className={`lab lab-heat ${compact ? 'lab--compact' : ''}`}>
    <aside className="lab-heat__house">
      <Thermal heat={Math.min(1, (need - 20) / 200)}><span>Casa ta cere pe an</span><Big value={h.kwh} unit="kWh" /><p>{num(h.kw, 1)} kW în cea mai geroasă noapte</p></Thermal>
      <div className="lab-side">
        <Pills small label="Cât de izolată e casa" value={need} options={HOUSES} onChange={setNeed} />
        <Slider label="Consum pe m²" value={need} min={20} max={260} step={5} unit="kWh/an" onChange={setNeed} />
        <Slider label="Suprafață" value={m2} min={50} max={300} step={5} unit="m²" onChange={setM2} />
        <Pills small label="Cum dai căldura în camere" value={floor ? 'p' : 'r'} options={[{ value: 'p', label: 'Pardoseală' }, { value: 'r', label: 'Radiatoare' }]} onChange={v => setFloor(v === 'p')} />
        <p className="xs mute">{floor ? 'Apă la 35 °C: pompa aer-apă lucrează la SCOP 3,8.' : 'Apă la 50 °C: pompa aer-apă scade la SCOP 3,1.'}</p>
        <Switch label={`Adaugă ${floor ? 'pardoseala' : 'radiatoarele'}, ${floor ? DISTRIB.floor : DISTRIB.rad} lei/m²`} on={distribution} onChange={setD} />
        <Switch label="Înlocuiește aparatul când îmbătrânește" on={replace} onChange={setR} />
      </div>
    </aside>
    <div className="lab-main lab-heat__stage">
      <HeatChart rows={h.rows} pair={pair} year={year} onYear={setYear} onPick={pick} />
      <Say {...explain(A, B, year, need)} />
      <div className="lab-heat__prices"><p className="xs mute">Prețul unui kWh cumpărat. Pune-l pe cel de pe factura ta.</p>{FUELS.map(f => <Slider key={f.id} label={f.label} value={prices[f.id]} min={f.min} max={f.max} step={0.01} format={v => `${num(v, 2)} lei`} onChange={v => setP({ ...prices, [f.id]: v })} />)}</div>
    </div>
    <aside className="lab-side lab-heat__table">
      <p className="xs mute">Alege două sisteme de comparat. Ordinea e după costul total la anul {year}, iar lei/kWh e prețul căldurii.</p>
      <ol>{rank.map(r => { const i = pair.indexOf(r.id); return <li key={r.id}><button type="button" aria-pressed={i >= 0} onClick={() => pick(r.id)}>
        <i style={{ background: i >= 0 ? INK[i] : 'transparent' }} /><b>{SHORT[r.id]}</b><span className="num">{num(r.year)} <small>lei/an</small></span><small className="mute num">investiție {num(r.invest)} lei</small><small className="mute num">{num(r.perKwh, 2)} lei/kWh</small></button></li> })}</ol>
      <details className="xs" open={!compact}><summary>Ipoteze și surse</summary><p>{energie.ipoteze} Calculul de aici e doar pentru încălzire, fără apă caldă și fără scumpiri. Investiția e la mijlocul intervalului până la 8 kW și urcă spre maxim la 16 kW.</p></details>
    </aside>
  </div>
}
