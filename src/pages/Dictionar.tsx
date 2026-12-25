import { ArrowRight, CaretDown, Check, MagnifyingGlass, X } from '@phosphor-icons/react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { MODULES } from '../content/index.ts'
import { Big, Button, Pills } from '../ui/kit.tsx'
import { count, fold, match, near, words } from './materiale/text.ts'
import './dictionar.css'

interface Sense { def: string; modules: string[] }
interface Term { key: string; term: string; senses: Sense[]; modules: string[] }

/** „Lucrare ascunsă” și „Lucrări ascunse” sunt același termen; „Lambda (λ)” la fel cu „Lambda”. */
const keyOf = (t: string) => { const w = words(t.replace(/\(.*?\)/g, '')); return w.length > 1 ? w.map(x => x.slice(0, 5)).join(' ') : w.join('') || fold(t) }
const FILLER = new Set('care este sunt prin pentru dintre unde fara dupa sau din intre catre atunci cand unui unei'.split(' '))
const stems = (s: string) => new Set(words(s).filter(w => w.length > 3 && !FILLER.has(w)).map(w => w.slice(0, 5)))
/** Două definiții fără nimic în comun înseamnă două sensuri (coloana de scurgere, coloana electrică). */
const sameSense = (a: string, b: string) => { const x = stems(a), y = stems(b); let n = 0; x.forEach(w => y.has(w) && n++); return n > 0 }
const TERMS: Term[] = (() => {
  const by = new Map<string, Term>()
  for (const m of MODULES) for (const g of m.glossary) {
    const k = keyOf(g.term), t = by.get(k)
    if (!t) { by.set(k, { key: k, term: g.term, senses: [{ def: g.def, modules: [m.id] }], modules: [m.id] }); continue }
    if (!t.modules.includes(m.id)) t.modules.push(m.id)
    if (g.term.length < t.term.length) t.term = g.term
    const s = t.senses.find(s => sameSense(s.def, g.def))
    s ? s.modules.push(m.id) : t.senses.push({ def: g.def, modules: [m.id] })
  }
  return [...by.values()].sort((a, b) => a.term.localeCompare(b.term, 'ro'))
})()
const letter = (t: Term) => t.term[0].toLocaleUpperCase('ro')
const titleOf = (id: string) => MODULES.find(m => m.id === id)?.title ?? id

export default function Dictionar() {
  const [mode, setMode] = useState<'termeni' | 'test'>('termeni'), [mod, setMod] = useState('toate'), [query, setQuery] = useState('')
  const pool = useMemo(() => mod === 'toate' ? TERMS : TERMS.filter(t => t.modules.includes(mod)), [mod])
  const input = useRef<HTMLInputElement>(null)
  return <main className="page dic"><div className="wrap">
    <header className="dic-head"><h1>Dicționar</h1>
      <Pills label="Ce faci în dicționar" value={mode} onChange={setMode} options={[{ value: 'termeni', label: 'Toți termenii' }, { value: 'test', label: 'Testează-mă' }]} /></header>
    <div className="dic-tools">
      {mode === 'termeni' && <div className="dic-search" role="search"><MagnifyingGlass size={21} aria-hidden="true" />
        <input ref={input} type="text" value={query} placeholder="Caută: sapa, COP, buiandrug" aria-label="Caută un termen" onChange={e => setQuery(e.target.value)} onKeyDown={e => e.key === 'Escape' && setQuery('')} />
        {query && <button type="button" aria-label="Șterge căutarea" onClick={() => { setQuery(''); input.current?.focus() }}><X size={17} weight="bold" /></button>}</div>}
      <label className="dic-select"><span className="sr">Modul</span><select value={mod} onChange={e => setMod(e.target.value)}><option value="toate">Toate modulele</option>{MODULES.map(m => <option key={m.id} value={m.id}>{m.title}</option>)}</select><CaretDown size={17} aria-hidden="true" /></label>
      <span className="mute num" role="status">{count(pool.length, 'termen', 'termeni')}</span>
    </div>
    {mode === 'termeni' ? <Lista pool={pool} query={query} clear={() => { setQuery(''); setMod('toate'); input.current?.focus() }} pick={q => { setMod('toate'); setQuery(q) }} />
      : <Test key={mod} pool={pool} whole={mod === 'toate'} />}
  </div></main>
}

function Lista({ pool, query, clear, pick }: { pool: Term[]; query: string; clear: () => void; pick: (q: string) => void }) {
  const q = query.trim(), hits = useMemo(() => !q ? pool : pool.map(t => ({ t, s: match(q, t.term, t.senses.map(s => s.def).join(' ')) })).filter(x => x.s).sort((a, b) => b.s - a.s || a.t.term.localeCompare(b.t.term, 'ro')).map(x => x.t), [pool, q])
  const letters = useMemo(() => [...new Set(TERMS.map(letter))], []), have = new Set(hits.map(letter)), [here, setHere] = useState('')
  useEffect(() => {
    if (q) return
    const f = () => { const s = [...document.querySelectorAll<HTMLElement>('.dic-letter')], end = innerHeight + scrollY >= document.documentElement.scrollHeight - 4; setHere((end ? s.at(-1) : s.filter(e => e.getBoundingClientRect().top < 230).at(-1) ?? s[0])?.dataset.l ?? '') }
    f(); addEventListener('scroll', f, { passive: true }); return () => removeEventListener('scroll', f)
  }, [hits, q])
  const jump = (l: string) => { const e = document.querySelector<HTMLElement>(`.dic-letter[data-l="${l}"]`); e?.scrollIntoView(); e?.querySelector<HTMLElement>('h2')?.focus({ preventScroll: true }) }

  if (!hits.length) {
    const guess = TERMS.map(t => ({ t, s: near(q, t.term) })).filter(x => x.s > 0.34).sort((a, b) => b.s - a.s).slice(0, 4), elsewhere = TERMS.filter(t => match(q, t.term, '')).length
    return <div className="empty dic-empty"><h2>Nimic pentru „{q}”</h2>
      {elsewhere > 0 ? <><p>Termenul există, dar în alt modul.</p><Button onClick={() => pick(q)}>Caută în toate modulele</Button></>
        : <>{guess.length > 0 && <><p>Poate căutai:</p><div className="pills pills--card">{guess.map(g => <button key={g.t.key} type="button" className="pill" onClick={() => pick(g.t.term)}>{g.t.term}</button>)}</div></>}{!guess.length && <p>Încearcă un cuvânt mai scurt sau începutul lui.</p>}<Button onClick={clear}>Arată toți termenii</Button></>}</div>
  }
  if (q) return <dl className="dic-terms dic-terms--hits">{hits.map(t => <Entry key={t.key} t={t} />)}</dl>
  return <div className="dic-body">
    <nav className="dic-letters" aria-label="Sari la literă">{letters.map(l => <button key={l} type="button" disabled={!have.has(l)} aria-current={here === l ? 'true' : undefined} onClick={() => jump(l)}>{l}</button>)}</nav>
    <div>{letters.filter(l => have.has(l)).map(l => <section key={l} className="dic-letter" data-l={l}><h2 tabIndex={-1}>{l}</h2><dl className="dic-terms">{hits.filter(t => letter(t) === l).map(t => <Entry key={t.key} t={t} />)}</dl></section>)}</div>
  </div>
}
const Entry = ({ t }: { t: Term }) => <div className="dic-term"><dt>{t.term}</dt>{t.senses.map(s => <dd key={s.def}>{s.def}<small>{s.modules.map(titleOf).join(', ')}</small></dd>)}</div>

/* ---------- Testează-mă ---------- */
const N = 10
const shuffle = <T,>(a: T[]) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]] } return b }
interface Q { t: Term; def: string; options: Term[] }
/** Definiția nu are voie să dea răspunsul de gol. */
const hide = (def: string, term: string) => { const own = new Set(words(term.replace(/\(.*?\)/g, '')).filter(w => w.length > 3).map(w => w.slice(0, 5))); return def.split(/([\p{L}\d]+)/u).map(w => own.has(fold(w).slice(0, 5)) ? '____' : w).join('') }
function deal(from: Term[]): Q[] {
  return shuffle(from).slice(0, N).map(t => {
    const s = t.senses[0], clash = (o: Term) => o.key === t.key || o.key.split(' ')[0] === t.key.split(' ')[0]
    const close = shuffle(TERMS.filter(o => !clash(o) && o.modules.some(m => s.modules.includes(m)))), far = shuffle(TERMS.filter(o => !clash(o) && !close.includes(o)))
    return { t, def: hide(s.def, t.term), options: shuffle([t, ...[...close, ...far].slice(0, 3)]) }
  })
}
function Test({ pool, whole }: { pool: Term[]; whole: boolean }) {
  const [qs, setQs] = useState(() => deal(pool)), [i, setI] = useState(0), [picks, setPicks] = useState<string[]>([]), next = useRef<HTMLButtonElement>(null), title = useRef<HTMLHeadingElement>(null)
  const q = qs[i], picked = picks[i], good = qs.filter((x, k) => picks[k] === x.t.key).length, right = picked === q?.t.key
  const restart = (from: Term[]) => { setQs(deal(from)); setI(0); setPicks([]) }
  const answer = (k: string) => setPicks(p => p.length > i ? p : [...p, k])
  useEffect(() => { if (picked) next.current?.focus({ preventScroll: true }) }, [picked])
  useEffect(() => { title.current?.focus({ preventScroll: true }) }, [i, qs])
  useEffect(() => {
    const f = (e: KeyboardEvent) => { if (!q || picked || e.altKey || e.ctrlKey || e.metaKey || (e.target as HTMLElement).closest('select,input')) return; const o = q.options[+e.key - 1]; if (o) answer(o.key) }
    addEventListener('keydown', f); return () => removeEventListener('keydown', f)
  })
  if (!q) {
    const wrong = qs.map((x, k) => ({ x, p: picks[k] })).filter(w => w.p !== w.x.t.key)
    return <section className="dic-end"><div className="dic-score"><Big value={good} size="l" /><span>din {qs.length}</span></div>
      <div><h2 ref={title} tabIndex={-1}>{!wrong.length ? 'Le știi pe toate.' : good >= qs.length * 0.7 ? 'Bine. Mai rămân câteva de fixat.' : 'Citește definițiile de mai jos, apoi mai încearcă o dată.'}</h2>
        <div className="dic-end__do">{wrong.length > 0 && <Button onClick={() => restart(wrong.map(w => w.x.t))}>Repetă ce ai greșit</Button>}<Button kind={wrong.length ? 'soft' : 'solid'} onClick={() => restart(pool)}>{pool.length > N ? 'Alte întrebări' : 'Încă o dată'}</Button></div>
        {wrong.length > 0 && <dl className="dic-wrong">{wrong.map(w => <div key={w.x.t.key}><dt>{w.x.t.term}</dt><dd>{w.x.t.senses[0].def}</dd></div>)}</dl>}</div>
    </section>
  }
  const chosen = q.options.find(o => o.key === picked)
  return <section className="dic-test">
    <div className="dic-test__bar"><span className="num">Întrebarea {i + 1} din {qs.length}{whole ? '' : `, ${titleOf(q.t.senses[0].modules[0])}`}</span><ol aria-hidden="true">{qs.map((x, k) => <li key={k} className={k < picks.length ? (picks[k] === x.t.key ? 'is-good' : 'is-bad') : k === i ? 'is-here' : ''} />)}</ol><span className="num">{good} {good === 1 ? 'corect' : 'corecte'}</span></div>
    <h2 ref={title} tabIndex={-1}><span className="sr">Ce termen are definiția: </span>{q.def}</h2>
    <div className="dic-options" role="group" aria-label="Alege termenul">{q.options.map((o, k) => { const ok = o.key === q.t.key, st = !picked ? '' : ok ? 'is-good' : o.key === picked ? 'is-bad' : 'is-off'
      return <button key={o.key} type="button" className={st} disabled={!!picked} onClick={() => answer(o.key)}><kbd>{st === 'is-good' ? <Check size={18} weight="bold" aria-label="corect" /> : st === 'is-bad' ? <X size={18} weight="bold" aria-label="greșit" /> : k + 1}</kbd>{o.term}</button> })}</div>
    <div className="dic-say" aria-live="polite">{picked && <><div><p><b>{right ? 'Corect.' : `Nu. Răspunsul este ${q.t.term}.`}</b></p>{!right && chosen && <p className="mute"><b>{chosen.term}</b> înseamnă altceva: {chosen.senses[0].def}</p>}</div>
      <button ref={next} type="button" className="btn btn--solid" onClick={() => setI(i + 1)}>{i + 1 < qs.length ? 'Următoarea' : 'Vezi scorul'}<ArrowRight size={18} /></button></>}</div>
    {!picked && <p className="xs mute dic-hint">Poți răspunde și de la tastatură, cu 1-4.</p>}
  </section>
}
