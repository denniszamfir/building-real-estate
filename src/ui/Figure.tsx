import type { Figure as Fig } from '../content/types.ts'
import { MODEL_HOUSE } from '../engine/params.ts'
import { Plan2D } from '../house/Plan2D.tsx'
import { PlanSheet } from '../house/PlanSheet.tsx'
import { Mark } from './desene/Mark.tsx'
import { num, Rich, Swatch } from './kit.tsx'
import './figure.css'

/** Desenele din lecții: secțiuni prin straturi, bare comparative, secvențe, planul care crește. */
export function Figure({ fig }: { fig: Fig }) {
  if (fig.kind === 'layers') {
    const h = fig.direction === 'horizontal'
    // grosimile reale diferă de sute de ori; rădăcina pătrată păstrează ordinea și lasă folia vizibilă
    const w = fig.layers.map(l => Math.max(1.6, Math.sqrt(l.mm)))
    return <figure className={`layers layers--${h ? 'h' : 'v'}`}>
      <div className="layers__ends"><span><Rich text={fig.from} /></span><span><Rich text={fig.to} /></span></div>
      <div className="layers__cut">{fig.layers.map((l, i) => <Swatch key={i} texture={l.texture} size={150} style={{ flexGrow: w[i] }} className="layers__slab" />)}</div>
      <ol className="layers__list">{fig.layers.map((l, i) => <li key={i} style={h ? undefined : { flexGrow: w[i] }}>
        <Swatch texture={l.texture} size={60} className="layers__chip" /><div><b><Rich text={l.name} /></b>{l.note && <span className="mute xs"><Rich text={l.note} /></span>}</div><span className="num">{num(l.mm, l.mm < 1 || l.mm % 1 ? 1 : 0)} mm</span>
      </li>)}</ol>
    </figure>
  }
  if (fig.kind === 'bars') {
    const max = Math.max(...fig.rows.map(r => r.value)), min = Math.min(...fig.rows.map(r => r.value))
    const best = fig.best === 'low' ? min : fig.best === 'high' ? max : NaN
    return <figure className="bars"><figcaption><Rich text={fig.title} /></figcaption>
      <ul>{fig.rows.map(r => <li key={r.label} className={r.value === best ? 'is-best' : ''}>
        <span className="bars__label"><Rich text={r.label} /></span><span className="bars__val num">{num(r.value, r.value % 1 ? (Math.abs(r.value) < 1 ? String(r.value).split('.')[1]?.length ?? 2 : r.value * 10 % 1 ? 2 : 1) : 0)} <small>{fig.unit}</small></span>
        <span className="bars__track"><i style={{ width: `${Math.max(1.5, (r.value / max) * 100)}%` }} /></span>
      </li>)}</ul>
      {fig.best !== 'none' && <p className="xs mute">{fig.best === 'low' ? 'Mai mic înseamnă mai bine.' : 'Mai mare înseamnă mai bine.'}</p>}
    </figure>
  }
  if (fig.kind === 'plan') return <figure className="planfig"><figcaption><Rich text={fig.title} /></figcaption>
    {fig.upTo === 'foaie' || fig.upTo === 'amprenta' ? <PlanSheet params={MODEL_HOUSE} footprint={fig.upTo === 'amprenta'} /> : <Plan2D params={MODEL_HOUSE} level={0} upTo={fig.upTo} />}
  </figure>
  return <figure className="seq"><ol>{fig.steps.map((s, i) => <li key={i}><span className="seq__n num">{s.icon ? <Mark name={s.icon} /> : i + 1}</span><div><b><Rich text={s.title} /></b><p><Rich text={s.detail} /></p></div></li>)}</ol></figure>
}
