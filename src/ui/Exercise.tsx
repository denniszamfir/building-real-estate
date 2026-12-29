import { ArrowDown, ArrowRight, ArrowUp, Check, DotsSixVertical, X } from '@phosphor-icons/react'
import { useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import type { Step } from '../content/types.ts'
import { Big, num, Rich, Slider } from './kit.tsx'
import { press, tilt, track, untilt } from './light.ts'
import { PeekButton } from './Peek.tsx'
import { Words } from './Terms.tsx'
import './exercise.css'

type Ex<T extends Step['type']> = Extract<Step, { type: T }>
export type ExerciseStep = Ex<'choice' | 'order' | 'match' | 'estimate' | 'scenario'>

const CHECK = 'Verifică'

/** Capsula de jos, aceeași pentru orice pas: se lărgește cât textul din ea. `lead` stă în stânga; cât timp e `wait`, butonul e strâns. */
export function Foot({ label, onClick, disabled, verdict, peek, lead, wait, children }: { label: string; onClick: () => void; disabled?: boolean; verdict?: 'bun' | 'gresit'; peek?: string; lead?: ReactNode; wait?: boolean; children?: ReactNode }) {
  return <div className={`foot ${verdict ? 'foot--' + verdict : ''}`}><div className="foot__in">{lead}<div className="foot__say" aria-live="polite">{children}</div>
    <div className={`foot__btn ${wait ? 'is-wait' : ''}`}><div><PeekButton label={label} peek={peek} arrow={label !== CHECK} disabled={disabled || wait} onClick={onClick} /></div></div></div></div>
}

/** Amestec stabil: aceeași întrebare pornește mereu la fel, dar niciodată gata rezolvată. */
function shuffle<T>(a: T[], seed: string): T[] {
  let h = 7; for (const c of seed) h = (h * 31 + c.charCodeAt(0)) >>> 0
  const o = a.map((_, i) => i)
  for (let i = o.length - 1; i > 0; i--) { h = (h * 1103515245 + 12345) >>> 0; const j = (h >>> 8) % (i + 1); [o[i], o[j]] = [o[j], o[i]] }
  if (o.every((v, i) => v === i)) o.push(o.shift()!)
  return o.map(i => a[i])
}

export interface ExerciseProps<S extends ExerciseStep = ExerciseStep> { step: S; onResult: (ok: boolean) => void; onNext: () => void; nextLabel?: string; /** numele pasului următor, arătat la hover pe „Continuă” */ peek?: string; /** primul pas al lecției: lângă întrebare scrie că e voie să ghicești */ first?: boolean }
export function Exercise(p: ExerciseProps) {
  switch (p.step.type) {
    case 'choice': return <Choice {...p} step={p.step} />
    case 'order': return <Order {...p} step={p.step} />
    case 'match': return <Match {...p} step={p.step} />
    case 'estimate': return <Estimate {...p} step={p.step} />
    case 'scenario': return <Scenario {...p} step={p.step} />
  }
}
const Ask = ({ text, first }: { text: string; first?: boolean }) => <div className="ex__ask"><h1><Rich text={text} /></h1>{first && <p className="small mute">Nu trebuie să știi încă. Ghicește, apoi vezi de ce.</p>}</div>
/** Text care apare după răspuns: își face loc treptat. */
const Reveal = ({ children }: { children: ReactNode }) => <span className="reveal"><span>{children}</span></span>
const YES = 'Corect.', NO = 'Nu chiar.'

function Choice({ step, onResult, onNext, nextLabel = 'Continuă', peek, first }: ExerciseProps<Ex<'choice'>>) {
  const [pick, setPick] = useState(-1), [shown, setShown] = useState(false), opts = useMemo(() => shuffle(step.options, step.question), [step])
  useEffect(() => { const f = (e: KeyboardEvent) => { const n = +e.key - 1; if (!shown && opts[n]) setPick(n) }; addEventListener('keydown', f); return () => removeEventListener('keydown', f) }, [shown, opts])
  const ok = !!opts[pick]?.correct
  return <section className="ex">
    <Ask text={step.question} first={first} />
    <div className="ex__opts" role="radiogroup" aria-label={step.question}>{opts.map((o, i) => {
      const st = !shown ? (i === pick ? 'is-pick' : '') : o.correct ? 'is-good' : i === pick ? 'is-bad' : 'is-off'
      return <button key={o.text} role="radio" aria-checked={i === pick} aria-disabled={shown} className={`opt ${st}`} onPointerMove={track} onClick={e => { if (shown) return; press(e); setPick(i) }}>
        <span className="opt__mark">{shown && o.correct ? <Check size={17} weight="bold" /> : shown && i === pick ? <X size={17} weight="bold" /> : i + 1}</span>
        <span><span className="opt__text">{o.text}</span>{shown && <Reveal><span className="opt__why"><Rich text={o.why} /></span></Reveal>}</span>
      </button>
    })}</div>
    <Words extra={shown ? opts.map(o => o.why) : []} />
    <Foot label={shown ? nextLabel : CHECK} peek={shown ? peek : undefined} disabled={pick < 0} verdict={shown ? (ok ? 'bun' : 'gresit') : undefined} onClick={() => { if (shown) return onNext(); setShown(true); onResult(ok) }}>{shown && <b>{ok ? YES : NO}</b>}</Foot>
  </section>
}

function Scenario({ step, onResult, onNext, nextLabel = 'Continuă', peek, first: opening }: ExerciseProps<Ex<'scenario'>>) {
  const [first, setFirst] = useState(-1), [open, setOpen] = useState<number[]>([]), opts = useMemo(() => shuffle(step.options, step.question + step.situation), [step])
  const [hot, setHot] = useState(-1), NAME = { bun: 'Alegere bună', merge: 'Merge, cu un preț', gresit: 'Te costă mai târziu' }
  return <section className="ex">
    <p className="ex__story"><Rich text={step.situation} /></p>
    <Ask text={step.question} first={opening} />
    <div className="ex__fork">{opts.map((o, i) => {
      const on = open.includes(i)
      return <div key={o.text} onPointerEnter={() => setHot(i)} onPointerLeave={() => setHot(-1)}><button aria-expanded={on} className={`fork ${on ? 'fork--' + o.result : ''}`} onPointerMove={e => tilt(e, on ? 4 : 7)} onPointerLeave={untilt} onClick={e => { if (on) return; press(e); untilt(e); if (first < 0) { setFirst(i); onResult(o.result !== 'gresit') } setOpen([...open, i]) }}>
        <span className="fork__text">{o.text}</span>{on ? <Reveal><span className="fork__out"><b>{NAME[o.result]}</b><Rich text={o.outcome} /></span></Reveal> : <span className="fork__go small mute">Vezi ce urmează<i><ArrowRight size={17} /></i></span>}
      </button></div>
    })}</div>
    <Words extra={open.map(i => opts[i].outcome)} />
    <Foot label={nextLabel} peek={peek} wait={first < 0} onClick={onNext} lead={<>
      <span className="foot__dots" aria-hidden>{opts.map((o, i) => <i key={o.text} className={`${open.includes(i) ? 'dot--' + o.result : ''} ${hot === i ? 'is-hot' : ''}`} />)}</span>
      <span className="sr" aria-live="polite">{first < 0 ? 'Alege o variantă ca să vezi ce urmează.' : `${open.length} din ${opts.length} variante deschise.`}</span></>} />
  </section>
}

function Order({ step, onResult, onNext, nextLabel = 'Continuă', first: opening }: ExerciseProps<Ex<'order'>>) {
  const [items, setItems] = useState(() => shuffle(step.items, step.question)), [shown, setShown] = useState(false), [drag, setDrag] = useState<string | null>(null)
  const list = useRef<HTMLOListElement>(null), [first, setFirst] = useState<string[] | null>(null)
  const move = (from: number, to: number) => setItems(a => { if (to < 0 || to >= a.length || from === to) return a; const b = [...a], [x] = b.splice(from, 1); b.splice(to, 0, x); return b })
  const over = (y: number) => { if (!drag || !list.current) return; const rows = [...list.current.children].map(r => r.getBoundingClientRect()), to = rows.findIndex(r => y < r.bottom); const from = items.indexOf(drag), t = to < 0 ? items.length - 1 : to
    // schimbă locul abia după jumătatea rândului, altfel rândurile de înălțimi diferite pâlpâie
    if (t !== from && (t > from ? y > rows[t].top + rows[t].height / 2 : y < rows[t].top + rows[t].height / 2)) move(from, t) }
  const ok = (first ?? items).every((x, i) => x === step.items[i])
  return <section className="ex">
    <Ask text={step.question} first={opening} />
    <ol className="ex__order" ref={list} onPointerMove={e => over(e.clientY)} onPointerUp={() => setDrag(null)} onPointerCancel={() => setDrag(null)}>{items.map((x, i) => {
      const was = first?.indexOf(x)
      return <li key={x} className={`ord ${drag === x ? 'is-drag' : ''} ${shown ? (was === i ? 'is-good' : 'is-bad') : ''}`} onPointerDown={e => { if (shown || (e.target as HTMLElement).closest('button')) return; list.current?.setPointerCapture(e.pointerId); setDrag(x) }}>
        <span className="ord__n num">{i + 1}</span><span>{x}</span>
        {shown ? <span className="small mute">{was === i ? 'corect' : `la tine, locul ${was! + 1}`}</span>
          : <span className="ord__tools"><button aria-label={`Mută mai sus: ${x}`} disabled={!i} onClick={() => move(i, i - 1)}><ArrowUp size={17} /></button><button aria-label={`Mută mai jos: ${x}`} disabled={i === items.length - 1} onClick={() => move(i, i + 1)}><ArrowDown size={17} /></button><DotsSixVertical size={22} className="mute" /></span>}
      </li>
    })}</ol>
    <Words />
    <Foot label={shown ? nextLabel : CHECK} verdict={shown ? (ok ? 'bun' : 'gresit') : undefined} onClick={() => { if (shown) return onNext(); onResult(items.every((x, i) => x === step.items[i])); setFirst(items); setShown(true); setItems(step.items) }}>
      {shown ? <><b>{ok ? YES : 'Asta e ordinea.'}</b> <Rich text={step.why} /></> : <span className="mute">Trage rândurile sau folosește săgețile.</span>}</Foot>
  </section>
}

function Match({ step, onResult, onNext, nextLabel = 'Continuă', first }: ExerciseProps<Ex<'match'>>) {
  // variantele se urmăresc după poziție: două pot avea același text, iar atunci oricare e bună
  const n = step.pairs.length, right = useMemo(() => shuffle(step.pairs.map((p, id) => ({ id, text: p.right })), step.question), [step])
  const [got, setGot] = useState<(number | null)[]>(() => Array(n).fill(null)), [cur, setCur] = useState(0), [shown, setShown] = useState(false)
  const put = (id: number) => { const g = got.map(x => (x === id ? null : x)); g[cur] = id; setGot(g); const free = [...g.keys()].map(i => (cur + 1 + i) % n).find(i => g[i] === null); if (free !== undefined) setCur(free) }
  const text = (i: number) => (got[i] === null ? null : step.pairs[got[i]!].right), good = step.pairs.map((p, i) => text(i) === p.right), ok = good.every(Boolean)
  return <section className="ex">
    <Ask text={step.question} first={first} />
    <div className="ex__match">
      <ol>{step.pairs.map((p, i) => <li key={i}><button className={`pair ${!shown && cur === i ? 'is-pick' : ''} ${shown ? (good[i] ? 'is-good' : 'is-bad') : ''}`} aria-pressed={!shown && cur === i} onPointerMove={track} onClick={() => { if (shown) return; setCur(i); if (got[i] !== null) setGot(got.map((x, j) => (j === i ? null : x))) }}>
        <b>{p.left}</b><span className={got[i] !== null ? 'pair__in' : 'pair__in is-empty'}>{shown ? p.right : text(i) ?? 'alege din dreapta'}{shown && !good[i] && <small>ai pus: {text(i)}</small>}</span></button></li>)}</ol>
      {!shown && <ul aria-label="Variante">{right.map(r => <li key={r.id}><button className="opt opt--chip" onPointerMove={track} disabled={got.includes(r.id)} onClick={() => put(r.id)}>{r.text}</button></li>)}</ul>}
    </div>
    <Words />
    <Foot label={shown ? nextLabel : CHECK} disabled={got.includes(null)} verdict={shown ? (ok ? 'bun' : 'gresit') : undefined} onClick={() => { if (shown) return onNext(); setShown(true); onResult(ok) }}>
      {shown && <><b>{ok ? YES : `${good.filter(Boolean).length} din ${n} corecte.`}</b> <Rich text={step.why} /></>}</Foot>
  </section>
}

function Estimate({ step, onResult, onNext, nextLabel = 'Continuă', first }: ExerciseProps<Ex<'estimate'>>) {
  const { min, max } = step, dec = step.step % 1 ? String(step.step).split('.')[1].length : 0
  const mid = min + Math.round((max - min) / 2 / step.step) * step.step, [v, setV] = useState(+mid.toFixed(dec)), [shown, setShown] = useState(false)
  const ok = Math.abs(v - step.answer) <= step.tolerance + 1e-9, pc = (x: number) => Math.min(100, Math.max(0, ((x - min) / (max - min)) * 100))
  const adec = step.answer % 1 ? Math.max(dec, String(step.answer).split('.')[1].length) : dec
  return <section className="ex">
    <Ask text={step.question} first={first} />
    <div className="ex__est">
      <div className="est__num"><Big value={v} dec={dec} unit={step.unit} size="l" />{shown && <span className="est__ans">Răspuns: <b className="num">{num(step.answer, adec)} {step.unit}</b></span>}</div>
      {shown
        ? <div className="est__line" style={{ '--a': `${pc(step.answer - step.tolerance)}%`, '--b': `${pc(step.answer + step.tolerance)}%`, '--v': `${pc(v)}%`, '--x': `${pc(step.answer)}%` } as CSSProperties}><i className="est__band" /><i className="est__me" /><i className="est__true" /></div>
        : <Slider label="Estimarea ta" value={v} min={min} max={max} step={step.step} format={() => ''} onChange={setV} />}
      <div className="est__ends small mute num"><span>{num(min, dec)}</span><span>{num(max, dec)} {step.unit}</span></div>
    </div>
    <Foot label={shown ? nextLabel : CHECK} verdict={shown ? (ok ? 'bun' : 'gresit') : undefined} onClick={() => { if (shown) return onNext(); setShown(true); onResult(ok) }}>
      {shown ? <><b>{ok ? 'Aproape la fix.' : v < step.answer ? 'E mai mult.' : 'E mai puțin.'}</b> <Rich text={step.why} /></> : !first && <span className="mute">Nu trebuie să știi. Ghicește, apoi vezi de ce.</span>}</Foot>
  </section>
}
