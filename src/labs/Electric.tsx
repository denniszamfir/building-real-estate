import { ChargingStation, Coffee, CookingPot, HairDryer, LightbulbFilament, Oven, Plus, ShieldCheck, ShieldSlash, Snowflake, Television, Thermometer, Trash, Tree, Warning, WashingMachine, X } from '@phosphor-icons/react'
import { useEffect, useState, type ComponentType, type CSSProperties } from 'react'
import { Big, Button, IconButton, Pills, Switch, num } from '../ui/kit.tsx'
import { amps, BREAKERS, circuitState, consumer, CONSUMERS, MONO_KW, SECTIONS, VOLT, type Circuit, type CircuitState, type Section } from './calc.ts'
import { low, Say, Tag, type Tone } from './parts.tsx'

/** Phosphor nu are cuptor cu microunde. */
const Microwave = ({ size = 20 }: { size?: number | string }) => <svg width={size} height={size} viewBox="0 0 256 256" fill="none" stroke="currentColor" strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" aria-hidden><rect x="24" y="56" width="208" height="136" rx="10" /><rect x="52" y="84" width="108" height="80" rx="6" /><path d="M196 92v.1M196 124v.1M196 156v.1M56 192v16M200 192v16" /></svg>
const THE: Record<string, string> = { cuptor: 'cuptorul', plita: 'plita', spalat: 'mașina de spălat', boiler: 'boilerul', ac: 'aerul condiționat', auto: 'încărcarea mașinii' }
const ICONS: Record<string, ComponentType<{ size?: number | string }>> = { iluminat: LightbulbFilament, living: Television, fierbator: Coffee, microunde: Microwave, cuptor: Oven, plita: CookingPot, spalat: WashingMachine, boiler: Thermometer, baie: HairDryer, ac: Snowflake, curte: Tree, auto: ChargingStation }
const mm2 = (s: Section) => num(s, s % 1 ? 1 : 0)
let ck = 1
const circ = (items: string[], section: Section = 2.5, breaker = 16, rcd = true): Circuit => ({ key: ck++, items, section, breaker, rcd, tripped: false })
const START: Record<string, { label: string; make: () => { circuits: Circuit[]; on: string[] } }> = {
  inceput: { label: 'Baza', make: () => ({ circuits: [circ(['iluminat'], 1.5, 10), circ(['living', 'fierbator']), circ([])], on: ['iluminat', 'living'] }) },
  gresit: { label: 'Greșeala clasică', make: () => ({ circuits: [circ(['iluminat'], 1.5, 10, false), circ(['living']), circ(['fierbator', 'cuptor'], 2.5, 25), circ(['spalat', 'baie'], 2.5, 16, false)], on: ['iluminat', 'fierbator', 'cuptor'] }) },
  corect: { label: 'Corect', make: () => ({ circuits: [circ(['iluminat'], 1.5, 10), circ(['living']), circ(['fierbator', 'microunde']), circ(['cuptor']), circ(['plita'], 6, 32), circ(['spalat']), circ(['boiler'])], on: ['iluminat', 'living', 'fierbator', 'cuptor'] }) },
}
/** Firul se încălzește de la gri la portocaliu, apoi roșu. */
const heatColor = (t: number) => t < 45 ? `color-mix(in srgb, #6c7477, #ff9a3c ${Math.max(0, (t - 30) / 15) * 45}%)` : t < 70 ? `color-mix(in srgb, #ff9a3c, #f04a1c ${((t - 45) / 25) * 100}%)` : '#c2200c'

export function Breaker({ c, st, i, on, onSelect, onReset }: { c: Circuit; st: CircuitState; i: number; on?: boolean; onSelect?: () => void; onReset?: () => void }) {
  return <div className={`lab-mcb ${on ? 'is-on' : ''} is-${st.level}`}>
    <button type="button" className="lab-mcb__body" onClick={onSelect} aria-pressed={on} tabIndex={onSelect ? 0 : -1} aria-label={`Circuitul ${i + 1}: siguranță ${c.breaker} A, cablu ${mm2(c.section)} mm²`}>
      <span className="lab-mcb__screw" /><span className="lab-mcb__a num">{c.breaker}<small>A</small></span>
      <span className="lab-mcb__slot"><i className={c.tripped ? 'is-down' : ''} /></span><span className="lab-mcb__screw" />
    </button>
    {c.tripped && <button type="button" className="lab-mcb__reset" onClick={onReset} aria-label={`Ridică siguranța circuitului ${i + 1}`}>Ridică</button>}
  </div>
}

function explain(cs: Circuit[], ss: CircuitState[], active: Set<string>, sel: number): { tone: Tone; title: string; text: string } {
  const order = ['arde', 'cablu', 'cade', 'diferential', 'solo', 'plin'] as const
  for (const k of order) {
    const idx = ss.findIndex((s, i) => s.issues.includes(k) && cs[i].key === sel) , i = idx >= 0 ? idx : ss.findIndex(s => s.issues.includes(k))
    if (i < 0) continue
    const c = cs[i], s = ss[i], n = `Circuitul ${i + 1}`, on = c.items.filter(x => active.has(x)).map(x => low(consumer(x).name)).join(' și ')
    if (k === 'arde') return { tone: 'pericol', title: `${n}: cablul se încinge și siguranța nu vede nimic.`, text: `Prin ${mm2(c.section)} mm² trec ${num(s.on, 1)} A, iar cablul e bun pentru ${s.max} A. Siguranța de ${c.breaker} A așteaptă să treci de ${c.breaker}, deci arde cablul din perete înaintea ei. Pune siguranță de ${s.max} A sau cablu mai gros.` }
    if (k === 'cablu') return { tone: 'pericol', title: `${n}: siguranță prea mare pentru cablu.`, text: `Cablul de ${mm2(c.section)} mm² merge cu cel mult ${s.max} A, iar siguranța lasă să treacă ${c.breaker} A. Acum poate nu se întâmplă nimic. În ziua în care pornești mai multe, cablul rămâne neprotejat.` }
    if (k === 'cade') return { tone: 'atentie', title: c.tripped ? `${n}: siguranța a căzut.` : `${n}: siguranța urmează să cadă.`, text: `${on ? on[0].toUpperCase() + on.slice(1) : 'Consumatorii'} cer ${num(amps(c.items.filter(x => active.has(x)).reduce((a, x) => a + consumer(x).w, 0)), 1)} A, mai mult decât cei ${c.breaker} A. ${c.tripped ? 'Și-a făcut treaba: a oprit curentul înainte să se încingă cablul.' : 'Într-o clipă oprește curentul, ca să nu se încingă cablul.'} Nu pune una mai mare, mută un consumator pe alt circuit.` }
    if (k === 'diferential') { const wet = c.items.map(consumer).find(x => x.zone); return { tone: 'atentie', title: `${n}: lipsește diferențialul de 30 mA.`, text: `${wet?.zone === 'baie' ? 'Aici sunt aparate lângă apă, deci e cel mai periculos loc fără el. ' : wet ? 'Afară, pe pământ ud, e cel mai periculos loc fără el. ' : ''}Siguranța apără cablul, nu pe tine: prin om trec zeci de miliamperi, iar ea așteaptă ${c.breaker} A. Normativul I7 îl cere la prize și la iluminat.` } }
    if (k === 'solo') { const x = c.items.map(consumer).find(x => x.solo)!; return { tone: 'atentie', title: `${n}: ${THE[x.id] ?? low(x.name)} vrea circuit separat.`, text: `Singur trage ${num(amps(x.w), 1)} A, minute sau ore în șir. Lângă alt consumator, cablul stă mereu aproape de limită, iar un defect le oprește pe amândouă.` } }
    return { tone: 'atentie', title: `${n}: merge doar dacă nu le pornești pe toate.`, text: `Toate împreună ar cere ${num(s.all, 1)} A, iar siguranța are ${c.breaker} A. Va cădea exact când ai musafiri. Împarte-le pe două circuite.` }
  }
  const kw = ss.reduce((a, s) => a + s.on, 0) * VOLT / 1000
  if (kw > MONO_KW) return { tone: 'atentie', title: `Merg deodată ${num(kw, 1)} kW.`, text: `Circuitele sunt bune, dar un branșament monofazat duce cam ${MONO_KW} kW. Fie nu le pornești pe toate, fie ceri trifazat, care împarte consumul pe trei fire.` }
  const left = CONSUMERS.length - cs.reduce((a, c) => a + c.items.length, 0)
  return { tone: 'bun', title: 'Totul e protejat.', text: `Pe fiecare circuit siguranța cade înainte să se încingă cablul, iar diferențialul te apără pe tine.${left ? ` Mai ai ${left} consumatori de împărțit.` : ' Ai împărțit toată casa.'}` }
}

export default function Electric({ compact }: { compact?: boolean }) {
  const [init] = useState(() => START.inceput.make()), [cs, setCs] = useState(init.circuits), [active, setActive] = useState(() => new Set(init.on)), [sel, setSel] = useState(init.circuits[2].key), [preset, setPreset] = useState('inceput')
  const ss = cs.map(c => circuitState(c, active)), si = Math.max(0, cs.findIndex(c => c.key === sel)), cur = cs[si], st = ss[si]
  const upd = (key: number, o: Partial<Circuit>) => { setPreset(''); setCs(x => x.map(c => c.key === key ? { ...c, ...o } : c)) }
  const over = cs.filter(c => !c.tripped && circuitState(c, active).issues.includes('cade')).map(c => c.key).join()
  useEffect(() => { if (!over) return; const ids = over.split(',').map(Number), t = setTimeout(() => setCs(x => x.map(c => ids.includes(c.key) ? { ...c, tripped: true } : c)), 1300); return () => clearTimeout(t) }, [over])
  const load = (id: string) => { const p = START[id].make(); setCs(p.circuits); setActive(new Set(p.on)); setSel(p.circuits[id === 'corect' ? 4 : 2].key); setPreset(id) }
  const toggle = (id: string) => setActive(a => { const n = new Set(a); n.has(id) ? n.delete(id) : n.add(id); return n })
  const add = (id: string, key = cur?.key) => { if (key === undefined) return; setPreset(''); setCs(x => x.map(c => c.key === key ? { ...c, items: [...c.items, id] } : { ...c, items: c.items.filter(i => i !== id) })); setSel(key) }
  const fresh = () => { if (cs.length >= 8) return; const c = circ([]); setPreset(''); setCs([...cs, c]); setSel(c.key) }
  const free = CONSUMERS.filter(x => !cs.some(c => c.items.includes(x.id))), kw = ss.reduce((a, s) => a + s.on, 0) * VOLT / 1000
  return <div className={`lab lab-electric ${compact ? 'lab--compact' : ''}`} style={{ '--cols': Math.max(6, Math.min(8, cs.length + 1)) } as CSSProperties}>
    <div className="lab-main">
      <div className="lab-board">
        <div className="lab-board__box">
          <div className="lab-board__gen"><span className="lab-mcb__slot"><i /></span><span>General</span><Big value={kw} dec={1} unit="kW" size="s" /><small className={kw > MONO_KW ? 'is-bad' : ''}>{kw > MONO_KW && <Warning size={14} weight="fill" />} din {MONO_KW} kW</small></div>
          <div className="lab-board__rail">{cs.map((c, i) => <Breaker key={c.key} c={c} st={ss[i]} i={i} on={c === cur} onSelect={() => setSel(c.key)} onReset={() => { upd(c.key, { tripped: false }) }} />)}
            {cs.length < 8 && <button type="button" className="lab-board__add" onClick={fresh}><Plus size={22} /><span>Circuit nou</span></button>}</div>
        </div>
        <div className="lab-board__runs"><div className="lab-board__pad" />{cs.map((c, i) => { const s = ss[i], hot = s.temp > 70; return <div key={c.key} className={`lab-run ${c === cur ? 'is-on' : ''}`} style={{ '--cable': heatColor(s.temp), '--thick': `${3 + c.section * 1.5}px` } as CSSProperties}
          onDragOver={e => e.preventDefault()} onDrop={e => { const id = e.dataTransfer.getData('text/plain'); if (id && !c.items.includes(id)) add(id, c.key) }}>
          <button type="button" className="lab-run__amp" onClick={() => setSel(c.key)}><b className="num">{num(s.on, 1)} A</b><span className="xs num">{mm2(c.section)} mm²</span></button>
          <span className={`lab-run__rcd ${c.rcd ? '' : 'is-missing'}`}>{c.rcd ? <ShieldCheck size={16} weight="fill" /> : <ShieldSlash size={16} weight="fill" />}{c.rcd ? '30 mA' : 'lipsă'}</span>
          <span className={`lab-run__cable ${hot ? 'is-hot' : ''}`} />
          <div className={`lab-run__items ${c.items.length > 2 ? 'is-many' : ''}`}>{c.items.map(id => { const x = consumer(id), I = ICONS[id], on = active.has(id); return <button key={id} type="button" role="switch" aria-checked={on} className="lab-load" draggable onDragStart={e => e.dataTransfer.setData('text/plain', id)} onClick={() => toggle(id)} aria-label={`${x.name}, ${num(amps(x.w), 1)} A`} title={x.name}><i><I size={21} /></i><span>{id === 'plita' ? 'Plită' : x.name}</span></button> })}{!c.items.length && <span className="xs mute">gol</span>}</div>
        </div> })}{cs.length < 8 && <div className="lab-run lab-run--ghost" />}</div>
      </div>
      <Say {...explain(cs, ss, active, cur?.key)} />
      <div className="lab-tray"><span className="small">{free.length ? `Pune pe circuitul ${si + 1}:` : 'Toți consumatorii sunt pe circuite.'}</span>{free.map(x => { const I = ICONS[x.id]; return <button key={x.id} type="button" className="pill" draggable onDragStart={e => e.dataTransfer.setData('text/plain', x.id)} onClick={() => add(x.id)}><I size={18} />{x.name}<small className="num mute">{num(amps(x.w), 1)} A</small></button> })}</div>
      <p className="lab-anre small"><Warning size={17} weight="fill" /><span><strong>Tabloul real îl face doar un electrician autorizat ANRE.</strong> Aici înveți să citești ce îți propune.</span></p>
    </div>
    <aside className="lab-side">
      <Pills small label="Exemple" value={preset} options={Object.entries(START).map(([value, p]) => ({ value, label: p.label }))} onChange={load} />
      {cur && <>
        <div className="lab-row"><h3>Circuitul {si + 1}</h3><IconButton clear label={`Șterge circuitul ${si + 1}`} disabled={cs.length < 2} onClick={() => { setCs(cs.filter(c => c !== cur)); setSel(cs[si ? si - 1 : 1].key) }}><Trash size={17} /></IconButton></div>
        <div className="lab-field"><span>Cablu de cupru, mm²</span><Pills small label="Secțiunea cablului" value={cur.section} options={SECTIONS.map(v => ({ value: v, label: <><i className="lab-wire" style={{ width: 4 + v * 2, height: 4 + v * 2 }} />{mm2(v)}</> }))} onChange={section => upd(cur.key, { section })} /></div>
        <div className="lab-field"><span>Siguranță, A</span><Pills small label="Siguranța" value={cur.breaker} options={BREAKERS.map(v => ({ value: v as number, label: v }))} onChange={breaker => upd(cur.key, { breaker, tripped: false })} /></div>
        <Gauge st={st} breaker={cur.breaker} />
        <Switch label="Diferențial de 30 mA" on={cur.rcd} onChange={rcd => upd(cur.key, { rcd })} />
        {cur.items.length > 0 && <ul className="lab-items">{cur.items.map(id => { const x = consumer(id); return <li key={id}><Switch label={x.name} on={active.has(id)} onChange={() => toggle(id)} /><span className="num mute xs">{num(x.w)} W</span><button type="button" aria-label={`Scoate ${x.name} de pe circuit`} onClick={() => upd(cur.key, { items: cur.items.filter(i => i !== id) })}><X size={15} /></button></li> })}</ul>}
      </>}
    </aside>
  </div>
}
/** Curentul, față de cât duce cablul și de cât lasă siguranța. */
function Gauge({ st, breaker }: { st: CircuitState; breaker: number }) {
  const max = 40, x = (v: number) => `${Math.min(100, (v / max) * 100)}%`, bad = breaker > st.max
  return <div className="lab-gauge" role="img" aria-label={`Curent ${num(st.on, 1)} A, cablul duce ${st.max} A, siguranța cade la ${breaker} A`}>
    <div className="lab-gauge__top"><Big value={st.on} dec={1} unit="A" size="s" /><Tag tone={bad ? 'pericol' : st.on > breaker ? 'atentie' : 'bun'}>{bad ? 'cablu neprotejat' : 'cablu protejat'}</Tag></div>
    <div className="lab-gauge__bar"><i style={{ width: x(st.on), background: heatColor(st.temp) }} />{bad && <em style={{ left: x(st.max), width: `calc(${x(breaker)} - ${x(st.max)})` }} />}<s style={{ left: x(st.max) }} /><s style={{ left: x(breaker) }} /></div>
    <p className="xs num"><span>Cablul duce {st.max} A</span><span>Siguranța cade peste {breaker} A</span><span>Firul are cam {num(Math.min(st.temp, 200))} °C{st.temp > 70 ? ', izolația se topește' : ''}</span></p>
  </div>
}
