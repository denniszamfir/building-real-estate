import { MagnifyingGlass, X } from '@phosphor-icons/react'
import { useEffect, useMemo, useRef } from 'react'
import { CATEGORY_NAMES, MATERIALS } from '../../content/index.ts'
import type { Material } from '../../content/types.ts'
import { href } from '../../lib/router.ts'
import { Button, Pills } from '../../ui/kit.tsx'
import { CompareBar, Head, isGear, PickButton, range, Tex, unitShort, useMat, type Sort } from './parts.tsx'
import { count, match, near } from './text.ts'

type Group = { title?: string; items: Material[] }
const CATS = Object.keys(CATEGORY_NAMES) as Material['category'][]
const byName = (a: Material, b: Material) => a.name.localeCompare(b.name, 'ro')

/** Prețurile au unități diferite (mp, metru, bucată), deci ordinea după preț merge pe scor, nu pe cifră. */
const LEVELS: Partial<Record<Sort, { key: keyof Material['scores']; names: string[] }>> = {
  pret: { key: 'cost', names: ['Ieftine', 'Accesibile', 'Preț mediu', 'Scumpe', 'Foarte scumpe'] },
  izolare: { key: 'insulation', names: ['Izolează foarte bine', 'Izolează bine', 'Izolează mediu', 'Izolează slab', 'Aproape nu izolează'] },
  durabilitate: { key: 'durability', names: ['Țin o viață', 'Țin mult', 'Țin rezonabil', 'Țin mai puțin', 'Se schimbă des'] },
}
function arrange(items: Material[], sort: Sort, searching: boolean): Group[] {
  const lv = LEVELS[sort]
  if (lv) {
    const levels = (xs: Material[], names: string[]) => names.map((title, i) => ({ title, items: xs.filter(m => m.scores[lv.key] === 5 - i).sort(byName) }))
    if (sort !== 'izolare') return levels(items, lv.names).filter(g => g.items.length)
    // la echipamente același scor înseamnă eficiență, nu izolare
    return [...levels(items.filter(m => !isGear(m)), lv.names), { title: 'Echipamente, după eficiența energetică', items: items.filter(isGear).sort((a, b) => b.scores.insulation - a.scores.insulation || byName(a, b)) }].filter(g => g.items.length)
  }
  if (searching) return [{ items }]
  if (sort === 'nume') return [{ items: [...items].sort(byName) }]
  return CATS.map(c => ({ title: CATEGORY_NAMES[c], items: items.filter(m => m.category === c) })).filter(g => g.items.length)
}
/** Împarte planșa în rânduri inegale, ca o planșă de mostre, nu ca o grilă. */
function rows(n: number, seed: number): number[] {
  const out: number[] = [], cycle = [[2, 4, 3], [3, 2, 4], [4, 3, 2]][seed % 3]
  for (let i = 0; n > 0; i++) { let k = Math.min(cycle[i % 3], n); if (n - k === 1) k += k < 4 ? 1 : -1; out.push(k); n -= k }
  return out
}
const SPANS: Record<number, number[][]> = { 1: [[12]], 2: [[7, 5], [5, 7]], 3: [[5, 4, 3], [3, 5, 4], [4, 3, 5]], 4: [[3, 3, 3, 3]] }

export default function Biblioteca() {
  const { query, cat, sort, set } = useMat(), input = useRef<HTMLInputElement>(null)
  const hits = useMemo(() => {
    if (!query.trim()) return MATERIALS
    return MATERIALS.map(m => ({ m, s: match(query, `${m.name} ${m.id.replaceAll('-', ' ')}`, `${m.summary} ${m.about} ${CATEGORY_NAMES[m.category]}`) })).filter(x => x.s).sort((a, b) => b.s - a.s || byName(a.m, b.m)).map(x => x.m)
  }, [query])
  const shown = cat === 'toate' ? hits : hits.filter(m => m.category === cat), groups = arrange(shown, sort, !!query.trim())
  const guess = useMemo(() => shown.length ? [] : MATERIALS.map(m => ({ m, s: near(query, m.name) })).filter(x => x.s > 0.34).sort((a, b) => b.s - a.s).slice(0, 3).map(x => x.m), [query, shown.length])
  // înapoi din fișă: reiei planșa de unde ai lăsat-o
  useEffect(() => { const y = useMat.getState().scroll; if (y) { set({ scroll: 0 }); const t = setTimeout(() => scrollTo(0, y)); return () => clearTimeout(t) } }, [set])
  const present = CATS.filter(c => MATERIALS.some(m => m.category === c))

  return <main className="page mat"><div className="wrap">
    <Head here="materiale" title="Materiale" />
    <div className="mat-tools">
      <div className="mat-search" role="search">
        <MagnifyingGlass size={21} aria-hidden="true" />
        <input ref={input} type="text" value={query} placeholder="Caută: cărămidă, țeavă, parchet" aria-label="Caută un material" onChange={e => set({ query: e.target.value })} onKeyDown={e => e.key === 'Escape' && set({ query: '' })} />
        {query && <button type="button" className="mat-search__x" aria-label="Șterge căutarea" onClick={() => { set({ query: '' }); input.current?.focus() }}><X size={17} weight="bold" /></button>}
      </div>
      <div className="mat-sort"><span className="small mute" aria-hidden="true">Ordonează după</span>
        <Pills small label="Ordonează după" value={sort} onChange={v => set({ sort: v })} options={[{ value: 'categorii', label: 'Categorii' }, { value: 'nume', label: 'Nume' }, { value: 'pret', label: 'Preț' }, { value: 'izolare', label: 'Izolare' }, { value: 'durabilitate', label: 'Durabilitate' }]} />
      </div>
      <Pills small className="mat-cats" label="Categorie" value={cat} onChange={v => set({ cat: v })} options={[{ value: 'toate' as const, label: 'Toate' }, ...present.map(c => ({ value: c, label: CATEGORY_NAMES[c] }))]} />
    </div>
    <p className="sr" role="status">{count(shown.length, 'material', 'materiale')}</p>

    {groups.map((g, gi) => { let at = 0; return <section key={g.title ?? 'toate'} className="mat-group">
      {g.title && <h2>{g.title}<span className="mat-group__n num">{g.items.length}</span></h2>}
      {rows(g.items.length, gi).map((k, ri) => { const spans = SPANS[k][(gi + ri) % SPANS[k].length], items = g.items.slice(at, at += k)
        return <ul key={items[0].id} className={`mat-row mat-row--${k}`}>{items.map((m, i) => <Item key={m.id} m={m} span={spans[i]} />)}</ul> })}
    </section> })}

    {!shown.length && <div className="empty mat-empty">
      <h2>{query.trim() ? `Nimic pentru „${query.trim()}”` : 'Nimic în categoria asta'}</h2>
      {hits.length > 0 ? <><p>Nu apare la {CATEGORY_NAMES[cat as Material['category']]}, dar există în alte categorii.</p><Button onClick={() => set({ cat: 'toate' })}>Arată {count(hits.length, 'rezultat', 'rezultate')} din toate</Button></>
        : <>{guess.length ? <><p>Poate căutai:</p><ul className="mat-guess">{guess.map(m => <li key={m.id}><a href={href('material', m.id)}><Tex id={m.id} texture={m.texture} size={130} />{m.name}</a></li>)}</ul></> : <p>Încearcă un cuvânt mai scurt sau numele materialului, nu al mărcii.</p>}
          <Button onClick={() => { set({ query: '', cat: 'toate' }); input.current?.focus() }}>Șterge căutarea</Button></>}
    </div>}
    <CompareBar />
  </div></main>
}

function Item({ m, span }: { m: Material; span: number }) {
  const on = useMat(s => s.picked.includes(m.id)), set = useMat(s => s.set)
  return <li className={`mat-item ${on ? 'is-on' : ''}`} style={{ gridColumn: `span ${span}` }}>
    <Tex id={m.id} texture={m.texture} size={span >= 7 ? 420 : span >= 5 ? 340 : 280} />
    <div className="mat-item__text">
      <h3><a href={href('material', m.id)} onClick={() => set({ scroll: scrollY })}>{m.name}</a></h3>
      <p>{m.summary}</p>
      <p className="mat-item__price num">{range(m.price)} <small>{unitShort(m.price.unit)}</small></p>
    </div>
    <PickButton m={m} />
  </li>
}
