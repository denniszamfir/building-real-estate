import { ArrowLeft, ArrowRight, ArrowSquareOut } from '@phosphor-icons/react'
import { useEffect, useMemo } from 'react'
import { CATEGORY_NAMES, MATERIALS, materialById } from '../../content/index.ts'
import type { Material } from '../../content/types.ts'
import { go, href } from '../../lib/router.ts'
import { Big, Cons, Dots, LinkButton, num, Pros, Rich } from '../../ui/kit.tsx'
import { comparisonsFor, lessonsFor } from './links.ts'
import { houseCredits, lookCredit, lookScale } from './looks.ts'
import { CompareBar, isGear, KEYS, PickButton, range, scoreLabel, scoreWord, Tex, unitRest, unitShort, useMat, type ScoreKey } from './parts.tsx'
import { count } from './text.ts'

const TILE = 460
/** Rigla are aceeași scară cu textura: poți măsura din ochi un rând de cărămidă. */
function Ruler({ m }: { m: number }) {
  const px = TILE / m, len = px > 420 ? 0.5 : 1, n = len * 10
  return <div className="mat-ruler" style={{ width: len * px + 28 }} role="img" aria-label={`Riglă de ${len * 100} cm, la scara texturii`}>
    <i style={{ width: len * px, backgroundSize: `${(len * px - 1) / n}px 100%` }} /><span>0</span><span>{len * 100} cm</span>
  </div>
}
const DIFF: Record<ScoreKey, [string, string]> = { cost: ['Costă mai puțin', 'Costă mai mult'], durability: ['Ține mai mult', 'Ține mai puțin'], insulation: ['Izolează mai bine', 'Izolează mai slab'], ease: ['Se montează mai ușor', 'Se montează mai greu'], eco: ['Apasă mai puțin pe mediu', 'Apasă mai mult pe mediu'] }
function diffs(m: Material, a: Material) {
  return KEYS.map(k => ({ k, d: a.scores[k] - m.scores[k] })).filter(x => x.d).sort((x, y) => Math.abs(y.d) - Math.abs(x.d)).slice(0, 3).sort((x, y) => y.d - x.d)
    .map(x => ({ good: x.d > 0, text: x.k === 'insulation' && isGear(m) ? (x.d > 0 ? 'Eficiență mai bună' : 'Eficiență mai slabă') : DIFF[x.k][x.d > 0 ? 0 : 1] }))
}

export default function Fisa({ id }: { id: string }) {
  const m = materialById(id), set = useMat(s => s.set)
  const kin = useMemo(() => m ? MATERIALS.filter(x => x.category === m.category) : [], [m])
  const at = m ? kin.indexOf(m) : -1, prev = kin[at - 1] ?? (kin.length > 2 ? kin.at(-1) : undefined), next = kin[at + 1] ?? (kin.length > 2 ? kin[0] : undefined)
  useEffect(() => {
    const f = (e: KeyboardEvent) => { if (e.altKey || e.metaKey || e.ctrlKey || (e.target as HTMLElement).closest('input,select,textarea,[role=radiogroup]')) return; if (e.key === 'ArrowLeft' && prev) go('material', prev.id); if (e.key === 'ArrowRight' && next) go('material', next.id) }
    addEventListener('keydown', f); return () => removeEventListener('keydown', f)
  }, [prev, next])
  if (!m) return <main className="page mat"><div className="wrap"><div className="empty"><h1>Nu găsesc materialul ăsta</h1><p>Poate linkul e vechi. Îl cauți ușor în bibliotecă, după nume.</p><LinkButton href={href('materiale')}>Deschide biblioteca</LinkButton></div></div></main>

  const gear = isGear(m), scale = lookScale(m.id, m.texture), foto = lookCredit(m.id, m.texture), from = Math.max(0, Math.min(at - 4, kin.length - 9)), fan = kin.slice(from, from + 9)
  const alts = m.alternatives.map(materialById).filter(a => !!a), { found, lessons } = lessonsFor(m), comps = comparisonsFor(m.id), rest = unitRest(m.price.unit)
  return <main className="page mat"><div className="wrap">
    <nav className="mat-crumb" aria-label="Categorie">
      <a className="pill" href={href('materiale')}><ArrowLeft size={17} />Toate materialele</a>
      <a className="pill" href={href('materiale')} onClick={() => set({ cat: m.category, query: '', scroll: 0 })}>{CATEGORY_NAMES[m.category]}</a>
      {prev && next && <span className="mat-crumb__nav"><span className="small mute num">{at + 1} din {kin.length}</span>
        <a className="icon" href={href('material', prev.id)} aria-label={`Anteriorul: ${prev.name}`} title={prev.name}><ArrowLeft size={19} /></a>
        <a className="icon" href={href('material', next.id)} aria-label={`Următorul: ${next.name}`} title={next.name}><ArrowRight size={19} /></a></span>}
    </nav>

    <div className="mat-fan">{fan.map(x => x === m
      ? <article key={x.id} className="mat-fan__main">
          <Tex id={m.id} texture={m.texture} size={TILE} />
          <div className="mat-fan__label glass"><h1>{m.name}</h1><p>{m.summary}</p></div>
          {scale && <Ruler m={scale} />}
          <PickButton m={m} text />
        </article>
      : <a key={x.id} className="mat-fan__slab" href={href('material', x.id)} title={x.name}><Tex id={x.id} texture={x.texture} size={260} /><span className="glass">{x.name}</span></a>)}
    </div>

    <section className="mat-facts">
      <div className="mat-price">
        <h2>Cât costă</h2>
        <p className={`mat-price__n ${m.price.max >= 10000 ? 'mat-price--long' : ''}`}><Big value={m.price.min} dec={m.price.min % 1 ? 1 : 0} />{m.price.max !== m.price.min && <><span className="mat-price__dash" /><span className="sr">până la</span><Big value={m.price.max} dec={m.price.max % 1 ? 1 : 0} /></>}</p>
        <p><b>{unitShort(m.price.unit)}</b>{rest && <>, {rest}</>}</p>
        <p className="xs mute">Preț orientativ, 2026. Cere ofertă înainte să cumperi.</p>
        <h2 className="mat-price__life">Cât ține</h2><p className="mat-life">{m.lifespan}</p>
      </div>
      <dl className="mat-scores">{KEYS.map(k => <div key={k}><dt>{scoreLabel(k, gear)}</dt><dd><Dots score={m.scores[k]} /><span>{scoreWord(k, m.scores[k])}</span></dd></div>)}</dl>
    </section>

    <section className="mat-about">
      <p><Rich text={m.about} /></p>
      <dl className="mat-specs">{m.lambda !== undefined && !m.specs.some(s => /lambda|conductiv/i.test(s.label)) && <div><dt>Lambda</dt><dd className="num">{num(m.lambda, m.lambda < 0.1 ? 3 : 2)} W/mK</dd></div>}{m.specs.map(s => <div key={s.label}><dt>{s.label}</dt><dd className="num">{s.value}</dd></div>)}</dl>
    </section>

    <section className="mat-sides"><div><h2>Plusuri</h2><Pros items={m.pros} /></div><div><h2>Minusuri</h2><Cons items={m.cons} /></div></section>

    <section className="mat-when">
      <div><h2>Folosește când</h2><ul>{m.useWhen.map(t => <li key={t}><Rich text={t} /></li>)}</ul></div>
      <div><h2>Ocolește când</h2><ul>{m.avoidWhen.map(t => <li key={t}><Rich text={t} /></li>)}</ul></div>
      <div className="mat-wrong raze"><h2>Greșeli frecvente</h2><ul>{m.mistakes.map(t => <li key={t}><Rich text={t} /></li>)}</ul></div>
    </section>

    {!!alts.length && <section><h2>Ce ai putea pune în loc</h2>
      <ul className="mat-alts">{alts.map(a => <li key={a.id}><Tex id={a.id} texture={a.texture} size={260} />
        <div><h3><a href={href('material', a.id)}>{a.name}</a></h3><p className="num">{range(a.price)} <small className="mute">{unitShort(a.price.unit)}</small></p>
          <ul className="mat-diff">{diffs(m, a).map(d => <li key={d.text} className={d.good ? 'is-good' : ''}>{d.text}</li>)}{!diffs(m, a).length && <li>Note egale la toate criteriile</li>}</ul></div></li>)}</ul></section>}

    <section className="mat-more">
      <div><h2>{found ? 'Lecții în care apare' : 'Începe cu lecțiile astea'}</h2><ul className="mat-links">{lessons.map(l => <li key={l.id}><a href={href('lectie', l.id)}><b>{l.title}</b><span className="mute small">{l.module.title}, {count(l.minutes, 'minut', 'minute')}</span></a></li>)}</ul></div>
      {!!comps.length && <div><h2>Comparat cu altele</h2><ul className="mat-links">{comps.map(c => <li key={c.id}><a href={href('comparatie', c.id)}><b>{c.question}</b><span className="mute small">{c.options.map(o => o.name).join(', ')}</span></a></li>)}</ul></div>}
      <div><h2>Surse</h2><ul className="mat-sources">{m.sources.map(s => <li key={s.url}><a href={s.url} target="_blank" rel="noreferrer">{s.title}<ArrowSquareOut size={15} aria-label="se deschide în filă nouă" /></a></li>)}
        {foto && 'ai' in foto && <li className="mat-gen small mute">Imagine generată cu AI, orientativă</li>}
        {foto && !('ai' in foto) && <li><a href={foto.source} target="_blank" rel="noreferrer">Fotografia: {foto.title}, {foto.author}<ArrowSquareOut size={15} aria-label="se deschide în filă nouă" /></a>
          <span className="mat-credit xs mute">Licență <a href={foto.licenseUrl} target="_blank" rel="noreferrer">{foto.license}</a>{foto.changed && `, ${foto.changed}`}</span></li>}
        {houseCredits(m.id).map(c => <li key={c.file}><a href={c.source} target="_blank" rel="noreferrer">La casa 3D: {c.title}, {c.author}<ArrowSquareOut size={15} aria-label="se deschide în filă nouă" /></a>
          <span className="mat-credit xs mute">Licență <a href={c.licenseUrl} target="_blank" rel="noreferrer">{c.license}</a>{c.changed && `, ${c.changed}`}</span></li>)}</ul></div>
    </section>
    <CompareBar />
  </div></main>
}
