import { ArrowLeft, ArrowsLeftRight } from '@phosphor-icons/react'
import { useMemo, useState } from 'react'
import { COMPARISONS, materialById, MODULES } from '../../content/index.ts'
import type { Comparison, Material } from '../../content/types.ts'
import { href } from '../../lib/router.ts'
import { Cons, LinkButton, num, Pills, Pros, Rich } from '../../ui/kit.tsx'
import { Head, isGear, KEYS, lookId, ownFrom, range, Tex, unitRest, unitShort, wishLabel } from './parts.tsx'
import { low } from './text.ts'
import { Weigh } from './Weigh.tsx'

const moduleTitle = (id: string) => MODULES.find(m => m.id === id)?.title ?? ''

/** Întrebările, spuse mare, cu mostrele între care alegi. */
export function Intrebari() {
  const [mod, setMod] = useState('toate'), mods = [...new Set(COMPARISONS.map(c => c.module))]
  return <main className="page mat"><div className="wrap">
    <Head here="comparatii" title="Comparații" />
    {mods.length > 1 && <Pills small className="mat-cats mat-cats--only" label="Temă" value={mod} onChange={setMod} options={[{ value: 'toate', label: 'Toate' }, ...mods.map(id => ({ value: id as string, label: moduleTitle(id) }))]} />}
    {COMPARISONS.length ? <ul className="mat-asks">{COMPARISONS.filter(c => mod === 'toate' || c.module === mod).map((c, i) => <Ask key={c.id} c={c} wide={i % 5 === 0} />)}</ul>
      : <div className="empty"><h2>Încă nu sunt comparații</h2><p>Până apar, alege două materiale din bibliotecă și compară-le tu.</p><LinkButton href={href('materiale')}>Deschide biblioteca</LinkButton></div>}
    {!!COMPARISONS.length && <p className="mat-own"><ArrowsLeftRight size={22} /><span>Nu e aici ce cauți? Alege două sau trei materiale din <a href={href('materiale')}>bibliotecă</a> și le pui tu față în față.</span></p>}
  </div></main>
}
const Ask = ({ c, wide }: { c: Comparison; wide?: boolean }) => <li className={`mat-ask ${wide ? 'mat-ask--wide' : ''}`}>
  <h2><a href={href('comparatie', c.id)}>{c.question}</a></h2>
  <div className="mat-ask__strip">{c.options.map(o => <Tex key={o.name} id={lookId(o)} texture={o.texture} size={wide ? 340 : 230}><span className="glass">{o.name}</span></Tex>)}</div>
</li>

export function Comparatie({ id }: { id: string }) {
  const own = useMemo(() => ownFrom(id), [id])
  if (own && own.length > 1) return <Alese ms={own} />
  const at = COMPARISONS.findIndex(c => c.id === id), c = COMPARISONS[at]
  if (!c) return <main className="page mat"><div className="wrap"><div className="empty"><h1>Nu găsesc comparația asta</h1><p>Vezi lista de întrebări sau alege tu două materiale din bibliotecă.</p><LinkButton href={href('comparatii')}>Vezi comparațiile</LinkButton></div></div></main>
  const others = [1, 2].map(k => COMPARISONS[(at + k) % COMPARISONS.length]).filter((x, i, a) => x !== c && a.indexOf(x) === i)
  return <main className="page mat"><div className="wrap">
    <nav className="mat-crumb" aria-label="Înapoi"><a className="pill" href={href('comparatii')}><ArrowLeft size={17} />Toate comparațiile</a><span className="small mute">{moduleTitle(c.module)}</span></nav>
    <header className="mat-answer"><h1>{c.question}</h1><p><Rich text={c.short} /></p></header>
    <Weigh key={c.id} criteria={c.criteria} start={c.start} options={c.options.map(o => ({ name: o.name, id: lookId(o), texture: o.texture, scores: o.scores }))} />
    <ul className="mat-cols" style={{ gridTemplateColumns: `repeat(${c.options.length}, 1fr)` }}>{c.options.map(o => <li key={o.name}>
      <Tex id={lookId(o)} texture={o.texture} size={300} />
      <h2>{o.name}</h2>
      <p className="mat-cols__pick"><b>Alege dacă</b> {o.pickIf[0].toLowerCase() + o.pickIf.slice(1)}</p>
      <Pros items={o.pros} /><Cons items={o.cons} />
      {o.materialId && materialById(o.materialId) && <LinkButton kind="line" href={href('material', o.materialId)}>Fișa: {materialById(o.materialId)!.name}</LinkButton>}
    </li>)}</ul>
    {!!others.length && <section><h2>Mai departe</h2><ul className="mat-asks">{others.map(x => <Ask key={x.id} c={x} />)}</ul></section>}
  </div></main>
}

/** Comparația făcută de tine din bibliotecă. */
function Alese({ ms }: { ms: Material[] }) {
  const mixed = new Set(ms.map(m => m.category)).size > 1, gear = ms.every(isGear), cols = { gridTemplateColumns: `220px repeat(${ms.length}, 1fr)` }
  const labels = [...new Set(ms.flatMap(m => m.specs.map(s => s.label)))].filter(l => ms.filter(m => m.specs.some(s => s.label === l)).length > 1)
  const rows: { label: string; cell: (m: Material) => React.ReactNode }[] = [
    { label: 'Preț orientativ, 2026', cell: m => <><b className="num">{range(m.price)}</b> {unitShort(m.price.unit)}{unitRest(m.price.unit) && <span className="mute xs"> {unitRest(m.price.unit)}</span>}</> },
    { label: 'Cât ține', cell: m => m.lifespan },
    ...(ms.some(m => m.lambda !== undefined) && !labels.some(l => /lambda|conductiv/i.test(l)) ? [{ label: 'Lambda, mai mic e mai bine', cell: (m: Material) => m.lambda === undefined ? <span className="mute">nu se aplică</span> : <span className="num">{num(m.lambda, m.lambda < 0.1 ? 3 : 2)} W/mK</span> }] : []),
    ...labels.map(l => ({ label: l, cell: (m: Material) => m.specs.find(s => s.label === l)?.value ?? <span className="mute">nu e în fișă</span> })),
    { label: 'Plusuri', cell: m => <Pros items={m.pros} /> }, { label: 'Minusuri', cell: m => <Cons items={m.cons} /> },
    { label: 'Folosește când', cell: m => <ul className="mat-plain">{m.useWhen.map(t => <li key={t}>{t}</li>)}</ul> }, { label: 'Ocolește când', cell: m => <ul className="mat-plain">{m.avoidWhen.map(t => <li key={t}>{t}</li>)}</ul> },
  ]
  return <main className="page mat"><div className="wrap">
    <nav className="mat-crumb" aria-label="Înapoi"><a className="pill" href={href('materiale')}><ArrowLeft size={17} />Înapoi la bibliotecă</a></nav>
    <header className="mat-answer mat-answer--own"><h1>{ms.map((m, i) => { const n = m.name.replace(/ \(.*\)/, ''); return i ? low(n) : n }).join(' sau ').replace(/ sau (?=.* sau )/g, ', ')}?</h1>
      {mixed && <p>Materialele astea fac treabă diferită în casă. Uită-te mai mult la rolul lor decât la puncte.</p>}</header>
    <Weigh key={ms.map(m => m.id).join()} criteria={KEYS.map(k => k === 'insulation' && mixed && !gear && ms.some(isGear) ? 'Izolare sau eficiență' : wishLabel(k, gear))} options={ms.map(m => ({ name: m.name, id: m.id, texture: m.texture, scores: KEYS.map(k => m.scores[k]) }))} />
    <div className="mat-table" role="table" aria-label="Valori alăturate">
      <div role="row" className="mat-table__head" style={cols}><span role="columnheader"><span className="sr">Ce comparăm</span></span>{ms.map(m => <div role="columnheader" key={m.id}><Tex id={m.id} texture={m.texture} size={280} /><a href={href('material', m.id)}>{m.name}</a></div>)}</div>
      {rows.map(r => <div role="row" key={r.label} style={cols}><b role="rowheader">{r.label}</b>{ms.map(m => <div role="cell" key={m.id}>{r.cell(m)}</div>)}</div>)}
    </div>
  </div></main>
}
