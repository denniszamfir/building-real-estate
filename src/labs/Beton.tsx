import { useEffect, useId, useState } from 'react'
import type { Texture } from '../content/types.ts'
import { textureUrl } from '../lib/textures.ts'
import { Big, Pills, num } from '../ui/kit.tsx'
import { BETON_DEFAULT, consistenta, mix, orderAdvice, RETETE, slump, strength, TRUCK, volume, type Clasa, type Dims, type Shape } from './calc.ts'
import { calm, Say, Slider, useSize, type Tone } from './parts.tsx'

type P3 = [number, number, number]
const C30 = Math.cos(Math.PI / 6), S30 = 0.5
const iso = ([x, y, z]: P3): [number, number] => [(x - y) * C30, (x + y) * S30 - z]
const src = (t: Texture) => textureUrl(t).slice(4, -1)

/** Cofrajul desenat izometric, care se umple cu beton. `fill` 0..1. */
export function PourStage({ shape, dims, fill, mini, wet = 0 }: { shape: Shape; dims: Dims; fill: number; mini?: boolean; wet?: number }) {
  const [ref, { w, h }] = useSize<HTMLDivElement>(), id = useId()
  // talpa se arată pe o bucată, iar placa se îngroașă ușor, ca să se vadă; cotele rămân cele reale
  const boxes: { x: number; y: number; l: number; w: number; h: number }[] = shape === 'talpa' ? [{ x: 0, y: 0, l: dims.w, w: Math.min(dims.l, dims.w * 7), h: dims.h }]
    : shape === 'placa' ? [{ x: 0, y: 0, l: dims.l, w: dims.w, h: Math.max(dims.h, Math.max(dims.l, dims.w) * 0.045) }]
      : Array.from({ length: Math.min(dims.n, 8) }, (_, i) => ({ x: (i % 4) * Math.max(1.1, dims.l * 2.4), y: Math.floor(i / 4) * Math.max(1.6, dims.w * 3), l: dims.l, w: dims.w, h: dims.h }))
  const t = shape === 'stalp' ? 0.03 : Math.max(0.03, Math.min(dims.w, 3) * 0.03), lip = shape === 'placa' ? boxes[0].h * 0.25 : 0.05
  const corners = boxes.flatMap(b => [[b.x, b.y, 0], [b.x + b.l, b.y, 0], [b.x, b.y + b.w, 0], [b.x + b.l, b.y + b.w, 0], [b.x, b.y, b.h + lip], [b.x + b.l, b.y, b.h + lip], [b.x, b.y + b.w, b.h + lip]].map(p => iso(p as P3)))
  const xs = corners.map(c => c[0]), ys = corners.map(c => c[1]), [ax, bx, ay, by] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)]
  const mx = mini ? 14 : 96, my = mini ? 14 : 58, s = Math.min((w - 2 * mx) / (bx - ax || 1), (h - 2 * my) / (by - ay || 1)), ox = w / 2 + (mini ? 0 : 34) - ((ax + bx) / 2) * s, oy = h / 2 - ((ay + by) / 2) * s
  const p = (v: P3) => { const [x, y] = iso(v); return [ox + x * s, oy + y * s] as const }, poly = (...v: P3[]) => v.map(q => p(q).join()).join(' ')
  const tile = Math.max(0.35, Math.max(...boxes.map(b => Math.max(b.l, b.h))) / 3) * s
  const pat = (key: string, tex: Texture, a: number, b: number, c: number, d: number) => <pattern id={id + key} patternUnits="userSpaceOnUse" width="256" height="256" patternTransform={`matrix(${(a * tile) / 256} ${(b * tile) / 256} ${(c * tile) / 256} ${(d * tile) / 256} ${ox} ${oy})`}><image href={src(tex)} width="256" height="256" /></pattern>
  const url = (key: string) => `url(#${id}${key})`
  const dim = (a: P3, b: P3, off: P3, text: string, anchor: 'start' | 'middle' | 'end', dx = 0, dy = 0) => {
    const q = (v: P3): P3 => [v[0] + off[0], v[1] + off[1], v[2] + off[2]], [x1, y1] = p(q(a)), [x2, y2] = p(q(b)), [u1, v1] = p(a), [u2, v2] = p(b)
    return <g className="lab-dim"><path d={`M${u1} ${v1}L${x1} ${y1}M${u2} ${v2}L${x2} ${y2}`} strokeOpacity=".3" /><path d={`M${x1} ${y1}L${x2} ${y2}`} /><circle cx={x1} cy={y1} r="2.4" /><circle cx={x2} cy={y2} r="2.4" /><text x={(x1 + x2) / 2 + dx} y={(y1 + y2) / 2 + dy} textAnchor={anchor}>{text}</text></g>
  }
  const f = (v: number) => v < 1 ? `${num(v * 100)} cm` : `${num(v, v % 1 ? 2 : 0)} m`, b0 = boxes[boxes.length > 4 ? 4 : 0], bz = boxes[boxes.length - 1], o = 34 / s
  return <div ref={ref} className="lab-pour">{w > 0 && <svg width={w} height={h} role="img" aria-label={`Cofraj umplut ${num(fill * 100)}%`}>
    <defs>{pat('ct', 'concrete', C30, S30, -C30, S30)}{pat('cl', 'concrete', C30, S30, 0, 1)}{pat('cr', 'concrete', -C30, S30, 0, 1)}{pat('wl', 'wood', C30, S30, 0, 1)}{pat('wr', 'wood', -C30, S30, 0, 1)}{pat('so', 'soil', C30, S30, -C30, S30)}
      <filter id={id + 'b'} x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation={shape === 'stalp' ? 4 : mini ? 6 : 14} /></filter></defs>
    {boxes.map((b, i) => <polygon key={i} points={poly([b.x - t, b.y - t, 0], [b.x + b.l + 3 * t, b.y - t, 0], [b.x + b.l + 3 * t, b.y + b.w + 3 * t, 0], [b.x - t, b.y + b.w + 3 * t, 0])} fill="#15181a" opacity=".3" filter={url('b')} transform={`translate(${mini || shape === 'stalp' ? 6 : 14} ${mini || shape === 'stalp' ? 6 : 18})`} />)}
    {boxes.map((b, i) => { const X = b.x, Y = b.y, X2 = X + b.l, Y2 = Y + b.w, Z = b.h + lip, z = Math.max(0.0001, b.h * fill); return <g key={i} strokeLinejoin="round">
      {/* cofrajul din spate */}
      <polygon points={poly([X, Y, 0], [X2, Y, 0], [X2, Y, Z], [X, Y, Z])} fill={url('wl')} /><polygon points={poly([X, Y, 0], [X2, Y, 0], [X2, Y, Z], [X, Y, Z])} fill="#15181a" opacity=".16" />
      <polygon points={poly([X, Y, 0], [X, Y2, 0], [X, Y2, Z], [X, Y, Z])} fill={url('wr')} /><polygon points={poly([X, Y, 0], [X, Y2, 0], [X, Y2, Z], [X, Y, Z])} fill="#15181a" opacity=".3" />
      <polygon points={poly([X, Y, 0], [X2, Y, 0], [X2, Y2, 0], [X, Y2, 0])} fill={url('so')} />
      {/* armătura */}
      {fill < 0.98 && shape !== 'placa' && [0.2, 0.8].map(k => <path key={k} d={shape === 'stalp' ? `M${p([X + b.l * k, Y + b.w * 0.5, 0]).join()}L${p([X + b.l * k, Y + b.w * 0.5, Z + 0.12]).join()}` : `M${p([X + b.l * k, Y, b.h * 0.16]).join()}L${p([X + b.l * k, Y2, b.h * 0.16]).join()}`} stroke="#4a3a30" strokeWidth={Math.max(1.5, 0.014 * s)} />)}
      {/* betonul */}
      <polygon points={poly([X, Y2, 0], [X2, Y2, 0], [X2, Y2, z], [X, Y2, z])} fill={url('cl')} /><polygon points={poly([X, Y2, 0], [X2, Y2, 0], [X2, Y2, z], [X, Y2, z])} fill="#15181a" opacity=".2" />
      <polygon points={poly([X2, Y, 0], [X2, Y2, 0], [X2, Y2, z], [X2, Y, z])} fill={url('cr')} /><polygon points={poly([X2, Y, 0], [X2, Y2, 0], [X2, Y2, z], [X2, Y, z])} fill="#15181a" opacity=".38" />
      <polygon points={poly([X, Y, z], [X2, Y, z], [X2, Y2, z], [X, Y2, z])} fill={url('ct')} /><polygon points={poly([X, Y, z], [X2, Y, z], [X2, Y2, z], [X, Y2, z])} fill="#7fb4d6" opacity={wet} />
      {/* scândurile din față, tăiate ca să vezi betonul */}
      <polygon points={poly([X, Y2 + t, 0], [X2 + t, Y2 + t, 0], [X2 + t, Y2 + t, Z], [X, Y2 + t, Z])} fill={url('wl')} opacity=".26" /><polygon points={poly([X2 + t, Y, 0], [X2 + t, Y2 + t, 0], [X2 + t, Y2 + t, Z], [X2 + t, Y, Z])} fill={url('wr')} opacity=".26" />
      <path d={`M${p([X, Y2 + t, Z]).join()}L${p([X2 + t, Y2 + t, Z]).join()}L${p([X2 + t, Y, Z]).join()}M${p([X2 + t, Y2 + t, Z]).join()}L${p([X2 + t, Y2 + t, 0]).join()}`} fill="none" stroke="#8d6b43" strokeWidth={mini ? 1.5 : 2.4} />
      {shape === 'talpa' && dims.l > b.w && <path d={`M${p([X2 + t, Y - t, -0.02]).join()}l7 ${-Z * s * 0.4}l-12 ${-Z * s * 0.12}l9 ${-Z * s * 0.55}`} fill="none" stroke="var(--ink)" strokeWidth="1.5" />}
    </g> })}
    {!mini && <>
      {dim([b0.x, b0.y + b0.w, 0], [b0.x + b0.l, b0.y + b0.w, 0], [0, o * 1.1, 0], f(shape === 'talpa' ? dims.w : dims.l), 'end', -10, 20)}
      {dim([bz.x + bz.l, bz.y, 0], [bz.x + bz.l, bz.y + bz.w, 0], [o * 1.1, 0, 0], shape === 'talpa' ? (dims.l > b0.w ? `${f(dims.l)} în total` : f(dims.l)) : f(dims.w), 'start', 12, 18)}
      {dim([b0.x, b0.y + b0.w, 0], [b0.x, b0.y + b0.w, b0.h], [-o * 0.6, o * 0.6, 0], f(dims.h), 'end', -10, 5)}
    </>}
  </svg>}</div>
}

/** Conul de tasare: aceeași probă pe care o face stația de betoane. */
const Cone = ({ mm }: { mm: number }) => { const H = 90, top = 6 + (mm / 300) * H, r = 15 + (mm / 300) * 26, R = 30 + (mm / 300) * 46; return <svg viewBox="0 0 170 104" className="lab-cone" role="img" aria-label={`Conul de beton se lasă cu ${num(mm)} mm`}>
  <path d="M70 6h30l15 90H55Z" fill="none" stroke="var(--ink)" strokeOpacity=".45" strokeDasharray="2 5" strokeLinecap="round" /><path d={`M${85 - r} ${top + 5}Q85 ${top - 6} ${85 + r} ${top + 5}Q${85 + R * 0.9} ${(top + 96) / 2} ${85 + R} 96H${85 - R}Q${85 - R * 0.9} ${(top + 96) / 2} ${85 - r} ${top + 5}Z`} fill="#9c9f9c" /><path d="M4 96.5h162" stroke="var(--ink)" /><path d={`M150 6v${top - 6}M145 6h10M145 ${top}h10`} stroke="var(--ink)" fill="none" /></svg> }

function explain(vol: number, clasa: Clasa, apa: number, m: ReturnType<typeof mix>, shape: Shape, sac: number): { tone: Tone; title: string; text: string } {
  const r = RETETE[clasa], d = apa - r.apa, st = strength(clasa, apa), s = slump(clasa, apa)
  if (d >= 5) return { tone: st < r.cub * 0.85 ? 'pericol' : 'atentie', title: `Ai pus cu ${num(d)} litri mai mult pe metru cub.`, text: `Raportul apă/ciment urcă la ${num(m.wc, 2)}. Betonul curge mai ușor, dar apa care nu intră în reacție se evaporă și lasă pori, deci pierzi ${num((1 - st / r.cub) * 100)}% din rezistență. Pentru beton mai fluid ceri aditiv la stație.` }
  if (d <= -12) return { tone: 'atentie', title: 'Beton tare, dar greu de turnat.', text: `Cu ${num(apa)} litri conul se lasă doar ${num(s)} mm. Rezistența pe hârtie crește, însă rămân goluri lângă armătură dacă nu îl vibrezi foarte bine.` }
  if (clasa === 'C12/15' && shape !== 'placa') return { tone: 'atentie', title: 'C12/15 nu ține structura.', text: 'E beton de egalizare și umplutură. Pentru tălpi și stâlpi clasa o scrie inginerul în proiect, de obicei de la C16/20 în sus.' }
  const o = orderAdvice(m.total)
  if (o === 'galeata') return { tone: 'bun', title: 'Merge cu saci.', text: `Sub 0,3 m³ amesteci singur, la betonieră mică sau în cuvă. Măsoară apa cu găleata: ${num(m.wc * sac, 1)} litri la fiecare sac de ${sac} kg de ciment.` }
  if (o === 'malaxor') return { tone: 'info', title: 'Merge cu saci, dar e o zi de muncă.', text: `Ai de mutat ${num(m.kg / 1000, 1)} tone cu lopata și trebuie turnat fără pauze. Pentru stâlpi și grinzi comandă la stație: fiecare șarjă făcută pe loc iese altfel.` }
  return { tone: 'bun', title: 'Comandă autobetonieră.', text: `Sunt ${num(m.total, 1)} m³, adică ${num(m.kg / 1000)} tone de amestecat. O mașină aduce 6‑9 m³ gata făcuți, cu aceeași rețetă de la primul la ultimul litru, și primești hârtie pentru clasa ${clasa}.` }
}
const SHAPES: { value: Shape; label: string }[] = [{ value: 'talpa', label: 'Talpă continuă' }, { value: 'placa', label: 'Placă' }, { value: 'stalp', label: 'Stâlpi' }]
const RANGE: Record<Shape, { l: [string, number, number, number]; w: [string, number, number, number]; h: [string, number, number, number] }> = {
  talpa: { l: ['Lungime totală', 4, 80, 1], w: ['Lățime', 0.3, 1.2, 0.05], h: ['Înălțime', 0.2, 1, 0.05] },
  placa: { l: ['Lungime', 2, 16, 0.5], w: ['Lățime', 2, 14, 0.5], h: ['Grosime', 0.08, 0.35, 0.01] },
  stalp: { l: ['O latură', 0.2, 0.6, 0.05], w: ['Cealaltă latură', 0.2, 0.6, 0.05], h: ['Înălțime', 1, 4, 0.1] },
}

/** Se umple de fiecare dată când se schimbă forma. */
export function useFill(key: string, ms = 1500) {
  const [f, set] = useState(1)
  useEffect(() => { if (calm()) return; let raf = 0; const t0 = performance.now(), go = (n: number) => { const k = Math.min(1, (n - t0) / ms); set(1 - (1 - k) ** 2.4); if (k < 1) raf = requestAnimationFrame(go) }; set(0); raf = requestAnimationFrame(go); return () => cancelAnimationFrame(raf) }, [key, ms])
  return f
}

export default function Beton({ compact }: { compact?: boolean }) {
  const [shape, setShape] = useState<Shape>('talpa'), [all, setAll] = useState(BETON_DEFAULT), [clasa, setC] = useState<Clasa>('C20/25'), [apa, setApa] = useState(180), [loss, setLoss] = useState(8), [sac, setSac] = useState<25 | 40>(25)
  const d = all[shape], vol = volume(d), m = mix(vol, clasa, apa, loss, sac), st = strength(clasa, apa), sl = slump(clasa, apa), fill = useFill(shape), r = RANGE[shape], rec = RETETE[clasa], trucks = m.total / TRUCK, station = orderAdvice(m.total) === 'statie'
  const set = (o: Partial<Dims>) => setAll({ ...all, [shape]: { ...d, ...o } }), fmt = (v: number) => v < 1 || (shape === 'stalp' && v < 1) ? `${num(v * 100)} cm` : `${num(v, v % 1 ? 1 : 0)} m`
  const show = Math.min(m.saci, 150)
  return <div className={`lab lab-beton ${compact ? 'lab--compact' : ''}`}>
    <aside className="lab-side">
      <Pills small label="Ce torni" value={shape} options={SHAPES} onChange={setShape} />
      {(['l', 'w', 'h'] as const).map(k => <Slider key={k} label={r[k][0]} value={d[k]} min={r[k][1]} max={r[k][2]} step={r[k][3]} format={fmt} onChange={v => set({ [k]: +v.toFixed(2) })} />)}
      {shape === 'stalp' && <Slider label="Câți stâlpi" value={d.n} min={1} max={16} onChange={n => set({ n })} />}
      <Slider label="Rezervă pentru pierderi" value={loss} min={5} max={10} unit="%" onChange={setLoss} />
      <Pills small label="Clasa betonului" value={clasa} options={(Object.keys(RETETE) as Clasa[]).map(v => ({ value: v, label: v }))} onChange={c => { setC(c); setApa(RETETE[c].apa + (apa - rec.apa)) }} />
      <p className="xs mute">{clasa}: {rec.rol}.</p>
    </aside>
    <div className="lab-main">
      <div className="lab-beton__stage">
        <PourStage shape={shape} dims={d} fill={fill} wet={Math.max(0, Math.min(0.5, (apa - rec.apa) / 110))} />
        <div className="lab-beton__vol"><Big value={m.total} dec={m.total < 10 ? 2 : 1} unit="m³" size="l" /><p className="small">{num(vol, 2)} m³ calculați, plus {num(loss)}% rezervă</p></div>
      </div>
      <Say {...explain(vol, clasa, apa, m, shape, sac)} />
      <div className="lab-beton__buy">
        <div className="lab-sacks" role="img" aria-label={station ? `${num(Math.ceil(trucks))} autobetoniere` : `${m.saci} saci`}>
          {station ? <div className="lab-trucks">{Array.from({ length: Math.min(8, Math.ceil(trucks)) }, (_, i) => <Truck key={i} fill={Math.min(1, trucks - i)} />)}</div> : <div className="lab-pile">{Array.from({ length: show }, (_, i) => <i key={i} />)}</div>}
          <p className="small"><b>{station ? `${num(Math.ceil(trucks))} ${Math.ceil(trucks) === 1 ? 'autobetonieră' : 'autobetoniere'}` : `${num(m.saci)} ${m.saci === 1 ? 'sac' : 'saci'} de ciment`}</b> {station ? `sau ${num(m.saci)} saci de ciment` : ''}</p>
        </div>
        <dl className="lab-list num"><div><dt>Ciment, saci de <button type="button" className="lab-link" onClick={() => setSac(sac === 25 ? 40 : 25)} aria-label={`Sac de ${sac} kg, schimbă`}>{sac} kg</button></dt><dd>{num(m.saci)}</dd></div><div><dt>Nisip</dt><dd>{num(m.nisip / 1000, 1)} t</dd></div><div><dt>Pietriș</dt><dd>{num(m.pietris / 1000, 1)} t</dd></div><div><dt>Apă</dt><dd>{num(m.apa)} l</dd></div></dl>
      </div>
    </div>
    <aside className="lab-side lab-beton__water">
      <div className="lab-stat"><span className="lab-stat__label">Raport apă/ciment</span><Big value={m.wc} dec={2} /></div>
      <div><Slider label="Apă pe m³" value={apa} min={rec.apa - 40} max={rec.apa + 80} step={5} unit="litri" onChange={setApa} />
      <button type="button" className="lab-link" disabled={apa === rec.apa} onClick={() => setApa(rec.apa)}>Rețeta corectă: {rec.apa} l la {rec.ciment} kg de ciment</button></div>
      <div className="lab-meter"><span>Rezistență</span><b className="num">{num(st, 1)} N/mm²</b><div className="lab-meter__bar"><i style={{ width: `${Math.min(100, (st / (rec.cub * 1.5)) * 100)}%`, background: st < rec.cub * 0.97 ? 'var(--brick)' : 'var(--ink)' }} /><s style={{ left: `${100 / 1.5}%` }} /></div><small className="mute">{st < rec.cub * 0.97 ? `După 28 de zile, sub cei ${rec.cub} N/mm² ceruți de ${clasa}.` : `După 28 de zile. Linia e la cei ${rec.cub} N/mm² ceruți.`}</small></div>
      <div className="lab-meter"><span>Cât de ușor curge</span><b className="num">{consistenta(sl)}</b><Cone mm={sl} /><small className="mute">Conul se lasă cu {num(sl)} mm. Se comandă de obicei S3 sau S4.</small></div>
    </aside>
  </div>
}
const Truck = ({ fill }: { fill: number }) => { const id = useId(); return <svg viewBox="0 0 92 46" width="92" height="46"><defs><linearGradient id={id}><stop offset={fill} stopColor="#8f938f" /><stop offset={fill} stopColor="#fff" /></linearGradient></defs><path d="M4 33h84v4H4z" fill="var(--ink)" /><path d="M70 14h11l7 9v10H70z" fill="var(--sun)" /><path d="M74 17h6l4.6 6H74z" fill="#fff" opacity=".85" /><path d="M10 14 30 5l28 4 8 9-6 12H16z" fill={`url(#${id})`} stroke="var(--ink)" strokeWidth="1.6" strokeLinejoin="round" /><path d="m30 5 6 25M46 7l-1 23" stroke="var(--ink)" strokeOpacity=".4" />{[16, 28, 78].map(x => <circle key={x} cx={x} cy="38" r="6" fill="var(--ink)" stroke="#fff" strokeWidth="1.5" />)}</svg> }
