import { ArrowDown, ArrowsLeftRight, ArrowUp, Drop, PushPin, Trash, X } from '@phosphor-icons/react'
import { useId, useMemo, useState } from 'react'
import { Big, IconButton, Pills, Swatch, num } from '../ui/kit.tsx'
import { DEW_ROOM, flipInsulation, layer, MOULD_LIMIT, presetLayers, T_IN, U_LIMIT, U_TARGET, wall, WALL_MATS, WALL_PRESETS, wallMat, type MatKind, type WallLayer, type WallResult } from './calc.ts'
import { low, Say, Slider, Stat, Tag, useSize, type Tone } from './parts.tsx'

const deg = (t: number) => `${num(Math.abs(t) < 0.05 ? 0 : t, 1)}\u00a0°C`
const cm = (mm: number) => mm < 10 ? `${num(mm, mm % 1 ? 1 : 0)} mm` : `${num(mm / 10, mm % 10 ? 1 : 0)} cm`

/** Secțiunea prin perete, cu temperatura și punctul de rouă desenate peste texturile reale. */
export function WallStage({ layers, res, tOut, selected, onSelect, mini }: { layers: WallLayer[]; res: WallResult; tOut: number; selected?: number; onSelect?: (key: number) => void; mini?: boolean }) {
  const [ref, { w, h }] = useSize<HTMLDivElement>(), id = useId()
  const air = mini ? w * 0.13 : Math.min(150, w * 0.17), x0 = air, x1 = w - air, min = 9, top = 0, foot = mini ? 0 : 46, H = h - foot
  // lățimi la scară reală; foliile primesc un minim ca să se vadă
  const widths = useMemo(() => {
    const free = x1 - x0, t = layers.reduce((s, l) => s + l.mm, 0) || 1, thin = layers.filter(l => (l.mm / t) * free < min), rest = layers.filter(l => !thin.includes(l)).reduce((s, l) => s + l.mm, 0) || 1
    return layers.map(l => thin.includes(l) ? min : (l.mm / rest) * (free - thin.length * min))
  }, [layers, x0, x1])
  const lefts = widths.map((_, i) => x0 + widths.slice(0, i).reduce((a, b) => a + b, 0))
  const X = (mm: number, i: number) => lefts[i] + ((mm - res.bounds[i]) / (layers[i].mm || 1)) * widths[i]
  const lo = Math.min(tOut, 0) - 4, hi = 24, Y = (t: number) => top + 14 + ((hi - t) / (hi - lo)) * (H - 28)
  const tag = Y(tOut) < 120 ? Y(tOut) + 14 : Y(tOut) - 74
  if (!layers.length) return <div ref={ref} className="lab-wall lab-wall--empty"><p>Peretele e gol. Adaugă un material din lista din dreapta.</p></div>
  const pts = res.points.map(p => [X(p.mm, p.layer), Y(p.t), Y(p.dew)])
  const line = `M0 ${Y(tOut)} L${x0 - 16} ${Y(tOut)} L` + pts.map(p => `${p[0]} ${p[1]}`).join('L') + `L${x1 + 16} ${Y(T_IN)} L${w} ${Y(T_IN)}`
  const dew = 'M' + pts.map(p => `${p[0]} ${p[2]}`).join('L') + `L${w} ${Y(DEW_ROOM)}`
  const spots = res.spots.map(s => ({ ...s, x: X(s.mm, s.layer), y: Y(res.points.reduce((a, b) => Math.abs(b.mm - s.mm) < Math.abs(a.mm - s.mm) ? b : a).t) }))
  return <div ref={ref} className={`lab-wall ${mini ? 'is-mini' : ''}`}>
    {w > 0 && <>
      <div className="lab-wall__slabs">{layers.map((l, i) => {
        const m = wallMat(l.mat), on = l.key === selected, s = { left: lefts[i], width: widths[i], height: H }
        return <button key={l.key} type="button" className={`lab-slab ${on ? 'is-on' : ''}`} style={s} tabIndex={mini ? -1 : 0} disabled={mini} aria-pressed={on} aria-label={`${m.name}, ${cm(l.mm)}`} onClick={() => onSelect?.(l.key)}><Swatch texture={m.texture} size={Math.max(170, H * 0.55)} style={{ borderRadius: 0, position: 'absolute', inset: 0 }} /></button>
      })}</div>
      <svg className="lab-wall__plot" width={w} height={h} aria-hidden>
        <defs><linearGradient id={id} gradientUnits="userSpaceOnUse" x1="0" x2="0" y1={Y(T_IN)} y2={Y(Math.min(tOut, 5))}><stop offset="0" stopColor="#ff5a1f" /><stop offset=".45" stopColor="#ffc93c" /><stop offset="1" stopColor="#2f78c8" /></linearGradient></defs>
        {!mini && Array.from({ length: Math.floor((hi - lo) / 5) }, (_, i) => Math.ceil(lo / 5) * 5 + i * 5).filter(t => t !== tOut && (Y(t) < tag - 8 || Y(t) > tag + 66)).map(t => <g key={t}><line x1={8} x2={t === 0 ? 24 : 17} y1={Y(t)} y2={Y(t)} stroke="var(--ink)" strokeOpacity={t === 0 ? 0.8 : 0.35} />{t % 10 === 0 && <text x={30} y={Y(t) + 4} className="lab-t">{num(t)}</text>}</g>)}
        <path d={dew} fill="none" stroke="#fff" strokeOpacity=".75" strokeWidth={mini ? 4 : 6} strokeLinejoin="round" /><path d={line} fill="none" stroke="#fff" strokeOpacity=".85" strokeWidth={mini ? 6 : 9} strokeLinejoin="round" />
        <path d={dew} fill="none" stroke="var(--ink)" strokeWidth={mini ? 1.6 : 2} strokeDasharray="2 5" strokeLinecap="round" /><path d={line} fill="none" stroke={`url(#${id})`} strokeWidth={mini ? 3 : 4.5} strokeLinejoin="round" />
        {!mini && res.dewAt && !spots.length && (() => { const x = X(res.dewAt.mm, res.dewAt.layer), y = Y(DEW_ROOM); return <g><circle cx={x} cy={y} r="6" fill="#fff" stroke="var(--ink)" strokeWidth="2" /></g> })()}
        {!mini && layers.map((_, i) => i > 0 && <line key={i} x1={lefts[i]} x2={lefts[i]} y1={H} y2={H + 7} stroke="var(--ink)" strokeOpacity=".4" />)}
      </svg>
      {spots.map((s, i) => { const r = mini ? 15 : 12 + Math.min(16, Math.sqrt(s.g) * 2.6); return <span key={i} className="lab-drop" style={{ left: s.x, top: s.y, width: r * 2, height: r * 2 }}><Drop size={r * 1.1} weight="fill" aria-hidden /></span> })}
      {!mini && <>
        <div className="lab-wall__end" style={{ left: 0, width: x0, top: tag }}><span>Afară</span><Big value={tOut} size="s" unit="°C" /></div>
        <div className="lab-wall__end lab-wall__end--in" style={{ left: x1, width: w - x1 }}><span style={{ top: Y(T_IN) + 10 }}>În casă 20 °C</span><span style={{ top: Y(DEW_ROOM) + 8 }}>Punct de rouă {deg(DEW_ROOM)}</span></div>
        <div className="lab-wall__names">{layers.map((l, i) => widths[i] > 62 && <span key={l.key} style={{ left: lefts[i], width: widths[i] }}><b>{wallMat(l.mat).short}</b>{cm(l.mm)}</span>)}</div>
      </>}
    </>}
  </div>
}

const cold = (t: number) => t >= 5 ? `Izolația stă la exterior, deci zidul rămâne cald, la ${deg(t)} sau mai mult.` : t > 0 ? `Izolația de afară ține structura peste îngheț: ${deg(t)} în locul cel mai rece.` : `Izolația de afară e subțire, așa că structura coboară la ${deg(t)}.`
function explain(layers: WallLayer[], r: WallResult): { tone: Tone; title: string; text: string } {
  if (!layers.length) return { tone: 'info', title: 'Nu ai niciun strat.', text: 'Începe cu zidul care duce greutatea, apoi pune izolația la exterior.' }
  const name = (i: number) => low(wallMat(layers[i].mat).name), kind = (i: number) => wallMat(layers[i].mat).kind
  const core = layers.findIndex(l => wallMat(l.mat).kind === 'zid'), ins = layers.findIndex(l => wallMat(l.mat).kind === 'izolatie'), inside = ins > core && core >= 0
  if (r.verdict !== 'uscat') {
    const s = r.spots.reduce((a, b) => b.g > a.g ? b : a), cold = r.points.reduce((a, b) => Math.abs(b.mm - s.mm) < Math.abs(a.mm - s.mm) ? b : a).t
    const g = `Cam ${num(s.g, s.g < 10 ? 1 : 0)} g de apă pe metru pătrat, zilnic.`
    const where = s.iface ? `Condensul apare între stratul de ${name(s.layer + 1)} și cel de ${name(s.layer)}.` : `Condensul apare în stratul de ${name(s.layer)}.`
    const why = inside && s.iface ? `Izolația de pe interior ține zidul rece, la ${deg(cold)}, iar vaporii din casă trec prin ea și se opresc acolo. ${g}` : `Acolo sunt ${deg(cold)}, iar vaporii din casă ajung mai repede decât pot ieși. ${g}`
    const fix = r.verdict === 'mult' ? ' Mută izolația la exterior sau pune o **barieră de vapori** pe partea caldă.' : ' E puțin și se usucă de obicei vara, dar un gol în spatele plăcilor ar aduce mult mai mult.'
    return { tone: r.verdict === 'mult' ? 'pericol' : 'atentie', title: where, text: why + fix }
  }
  if (r.tSurf < MOULD_LIMIT + 0.05) return { tone: 'pericol', title: `Fața interioară are doar ${deg(r.tSurf)}.`, text: `Sub ${deg(MOULD_LIMIT)} aerul de lângă perete trece de 80% umiditate și apare mucegaiul, întâi în colțuri și după dulapuri. Peretele trebuie încălzit, adică izolat.` }
  const dew = r.dewAt ? ` Punctul de rouă cade în stratul de ${name(r.dewAt.layer)}, ${kind(r.dewAt.layer) === 'izolatie' ? 'unde ajung puțini vapori, deci peretele rămâne uscat' : 'dar vaporii ies mai repede decât se adună'}.` : ' Nicăieri în perete nu e destul de rece ca să se facă apă.'
  if (r.u > U_LIMIT + 0.005) return { tone: 'atentie', title: ins < 0 ? 'Uscat, dar pierde multă căldură.' : 'Aproape, dar mai trebuie izolație.', text: `La U ${num(r.u, 2)} prin 100 m² pleacă ${num(r.u * 100 * 30)} W când afară sunt -10 °C. La casa nouă se recomandă cel mult ${num(U_LIMIT, 2)}.${dew}` }
  return { tone: 'bun', title: r.u <= U_TARGET + 0.0049 ? 'Perete bun pentru o casă nouă.' : 'Se încadrează în valoarea recomandată.', text: `${inside ? 'Bariera oprește vaporii înainte să ajungă la frig.' : core >= 0 && ins >= 0 ? cold(r.points.filter(p => p.layer === core)[0].t) : 'Un singur material face toată treaba, de aceea e atât de gros.'}${dew}` }
}

const KINDS: { kind: MatKind; label: string }[] = [{ kind: 'zid', label: 'Zid și structură' }, { kind: 'izolatie', label: 'Izolație' }, { kind: 'placa', label: 'Plăci' }, { kind: 'finisaj', label: 'Tencuieli' }, { kind: 'folie', label: 'Folii' }]
const U_MAX = 1
const uPos = (u: number) => `${Math.min(1, Math.sqrt(u / U_MAX)) * 100}%`

export default function Perete({ compact }: { compact?: boolean }) {
  const [layers, setL] = useState(() => presetLayers('vata')), [tOut, setT] = useState(-10), [tab, setTab] = useState<'straturi' | 'adauga'>('straturi'), [drag, setDrag] = useState<number | null>(null)
  const [sel, setSel] = useState<number | null>(() => null), [notes, setNotes] = useState<{ key: number; name: string; u: number; lei: number; mm: number }[]>([])
  const cur = layers.find(l => l.key === sel) ?? layers.find(l => wallMat(l.mat).kind === 'izolatie') ?? layers[0]
  const res = useMemo(() => wall(layers, tOut), [layers, tOut]), say = explain(layers, res), flip = flipInsulation(layers)
  const preset = WALL_PRESETS.find(p => p.layers.length === layers.length && p.layers.every(([m, mm], i) => layers[i].mat === m && layers[i].mm === mm))?.id ?? ''
  const move = (from: number, to: number) => { if (to < 0 || to >= layers.length || from === to) return; const n = [...layers], [x] = n.splice(from, 1); n.splice(to, 0, x); setL(n) }
  const add = (id: string) => {
    const x = layer(id), kind = wallMat(id).kind, core = layers.findIndex(l => wallMat(l.mat).kind === 'zid')
    // intră unde îl aștepți: izolația afară, bariera pe partea caldă, restul lângă stratul ales
    const at = kind === 'izolatie' && core >= 0 ? core : kind === 'folie' ? (() => { const i = layers.length - 1; return i >= 0 && ['placa', 'finisaj'].includes(wallMat(layers[i].mat).kind) ? i : layers.length })() : cur ? layers.indexOf(cur) + 1 : 0
    setL([...layers.slice(0, at), x, ...layers.slice(at)]); setSel(x.key); setTab('straturi')
  }
  const note = () => { const i = layers.filter(l => wallMat(l.mat).kind === 'izolatie').reduce((s, l) => s + l.mm, 0), z = layers.find(l => wallMat(l.mat).kind === 'zid'); setNotes(n => [...n, { key: Date.now(), name: `${z ? wallMat(z.mat).short : 'Fără zid'}, ${i ? 'izolat ' + cm(i) : 'neizolat'}`, u: res.u, lei: res.lei, mm: res.mm }].slice(compact ? -2 : -3)) }
  const last = notes[notes.length - 1]

  return <div className={`lab lab-perete ${compact ? 'lab--compact' : ''}`}>
    <div className="lab-main">
      <Pills small label="Pereți gata făcuți" value={preset} options={WALL_PRESETS.map(p => ({ value: p.id, label: p.name }))} onChange={p => { setL(presetLayers(p)); setSel(null) }} />
      <WallStage layers={layers} res={res} tOut={tOut} selected={cur?.key} onSelect={x => { setSel(x); setTab('straturi') }} />
      <Say {...say} />
      <div className="lab-perete__nums">
        <div className="lab-u">
          <div className="lab-u__head"><Big value={res.u} dec={2} unit="W/m²K" /><Tag tone={res.u <= U_TARGET + 0.0049 ? 'bun' : res.u <= U_LIMIT + 0.0049 ? 'info' : 'atentie'}>{res.u <= U_TARGET + 0.0049 ? 'ținta casei noi' : res.u <= U_LIMIT + 0.0049 ? 'în valoarea recomandată' : 'peste 0,25 recomandat'}</Tag></div>
          <div className="lab-u__scale" role="img" aria-label={`U ${num(res.u, 2)}. Ținta e 0,20, valoarea recomandată e cel mult 0,25.`}><i style={{ width: uPos(res.u) }} /><s style={{ left: uPos(U_TARGET) }}><small>0,20 țintă</small></s><s style={{ left: uPos(U_LIMIT) }}><small className="is-r">0,25 maxim</small></s></div>
        </div>
        <Stat label="Grosime" value={res.mm / 10} dec={1} unit="cm" />
        <Stat label="Materiale" value={res.lei} unit="lei/m²" />
        <Stat label="Greutate" value={res.kg} unit="kg/m²" />
        <IconButton label="Notează varianta, ca să o compari" onClick={note}><PushPin size={20} /></IconButton>
      </div>
      {notes.length > 0 && <ul className="lab-notes" aria-label="Variante notate">{notes.map(n => <li key={n.key}><b>{n.name}</b><span className="num">U {num(n.u, 2)}</span><span className="num">{num(n.lei)} lei</span><button type="button" aria-label={`Șterge ${n.name}`} onClick={() => setNotes(notes.filter(x => x !== n))}><X size={14} /></button></li>)}
        {last && (Math.abs(res.u - last.u) > 0.004 || Math.abs(res.lei - last.lei) > 1) && <li className="is-diff">Acum: U {res.u < last.u ? 'minus' : 'plus'} {num(Math.abs(res.u - last.u), 2)}, {res.lei < last.lei ? 'minus' : 'plus'} {num(Math.abs(res.lei - last.lei))} lei</li>}</ul>}
    </div>

    <aside className="lab-side">
      <Pills small label="Ce faci" value={tab} options={[{ value: 'straturi', label: 'Straturi' }, { value: 'adauga', label: 'Adaugă material' }]} onChange={setTab} />
      {tab === 'straturi' ? <>
        <p className="xs mute">De afară spre casă. Trage un rând ca să îl muți.</p>
        <ol className="lab-layers">{layers.map((l, i) => { const m = wallMat(l.mat), on = l === cur; return <li key={l.key} className={`${on ? 'is-on' : ''} ${drag === l.key ? 'is-drag' : ''}`} draggable={!on}
          onDragStart={e => { setDrag(l.key); e.dataTransfer.effectAllowed = 'move' }} onDragOver={e => e.preventDefault()} onDragEnter={() => drag !== null && drag !== l.key && move(layers.findIndex(x => x.key === drag), i)} onDragEnd={() => setDrag(null)} onDrop={e => { e.preventDefault(); setDrag(null) }}>
          <button type="button" className="lab-layers__row" aria-expanded={on} onClick={() => setSel(l.key)}><Swatch texture={m.texture} size={70} /><span>{m.name}</span><span className="num mute">{cm(l.mm)}</span></button>
          {on && <div className="lab-layers__edit">
            {m.max > m.min && <Slider label="Grosime" value={l.mm} min={m.min} max={m.max} step={m.step} format={cm} onChange={mm => setL(layers.map(x => x === l ? { ...x, mm } : x))} />}
            <div className="lab-row"><span className="xs mute num">λ {num(m.lambda, 3)}{m.sd ? `, Sd ${m.sd} m` : ''}</span>
              <IconButton clear label="Mută spre exterior" disabled={!i} onClick={() => move(i, i - 1)}><ArrowUp size={17} /></IconButton><IconButton clear label="Mută spre interior" disabled={i === layers.length - 1} onClick={() => move(i, i + 1)}><ArrowDown size={17} /></IconButton><IconButton clear label={`Scoate ${m.name}`} onClick={() => setL(layers.filter(x => x !== l))}><Trash size={17} /></IconButton></div>
          </div>}
        </li> })}</ol>
        <div className="lab-side__end">
          <button type="button" className="btn btn--line" disabled={!flip} onClick={() => flip && (setL(flip), setSel(null))}><ArrowsLeftRight size={19} />{flip && layers.findIndex(l => wallMat(l.mat).kind === 'izolatie') > layers.findIndex(l => wallMat(l.mat).kind === 'zid') ? 'Mută izolația la exterior' : 'Mută izolația pe interior'}</button>
          <Slider label="Afară" value={tOut} min={-20} max={15} unit="°C" onChange={setT} />
        </div>
      </> : <div className="lab-mats">{KINDS.map(g => <section key={g.kind}><h3>{g.label}</h3>{WALL_MATS.filter(m => m.kind === g.kind).map(m => <button key={m.id} type="button" onClick={() => add(m.id)}><Swatch texture={m.texture} size={80} /><span>{m.name}<small className="num">{m.kind === 'folie' ? 'oprește vaporii' : `λ ${num(m.lambda, 3)}`}, {num(m.leiFix ?? (m.lei * m.mm) / 1000)} lei la {cm(m.mm)}</small></span></button>)}</section>)}</div>}
    </aside>
  </div>
}
