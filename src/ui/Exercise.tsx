import { ArrowDown, ArrowRight, ArrowUp, Check, DotsSixVertical, X } from '@phosphor-icons/react'
import { useState, type CSSProperties, type ReactNode } from 'react'
import { Mark, Sym } from './desene/Mark.tsx'
import { Pic } from './desene/Pic.tsx'
import { Big, num, Rich, Slider } from './kit.tsx'
import { press, tilt, track, untilt } from './light.ts'
import { PeekButton } from './Peek.tsx'
import { CHECK, RESULT, useChoice, useEstimate, useMatch, useOrder, useScenario, type Ex, type ExerciseStep } from './raspuns.ts'
import { Words } from './Terms.tsx'
import './exercise.css'

/** Capsula de jos, aceeași pentru orice pas: se lărgește cât textul din ea. `lead` stă în stânga; cât timp e `wait`, butonul e strâns. */
export function Foot({ label, onClick, disabled, verdict, title, why, mark, peek, lead, wait, children }: { label: string; onClick: () => void; disabled?: boolean; verdict?: 'bun' | 'gresit'; title?: string; why?: string; mark?: ReactNode; peek?: string; lead?: ReactNode; wait?: boolean; children?: ReactNode }) {
  return <div className={`foot ${verdict ? 'foot--' + verdict : ''} ${why ? 'foot--why' : ''}`}><div className="foot__in">{lead}
    {verdict && <span className="foot__mark" aria-hidden>{mark ?? (verdict === 'bun' ? <Check size={22} weight="bold" /> : <X size={22} weight="bold" />)}</span>}
    <div className="foot__say" aria-live="polite">{title ? <><b>{title}</b>{why && <p><Rich text={why} /></p>}</> : children}</div>
    <div className={`foot__btn ${wait ? 'is-wait' : ''}`}><div><PeekButton label={label} peek={peek} arrow={label !== CHECK} disabled={disabled || wait} onClick={onClick} /></div></div></div></div>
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

function Choice({ step, onResult, onNext, nextLabel = 'Continuă', peek, first }: ExerciseProps<Ex<'choice'>>) {
  const { opts, pick, setPick, shown, ok, title, check } = useChoice(step, onResult)
  return <section className="ex">
    {step.pic ? <div className="ex__scene"><Ask text={step.question} first={first} /><Pic name={step.pic} /></div> : <Ask text={step.question} first={first} />}
    <div className="ex__opts" role="radiogroup" aria-label={step.question}>{opts.map((o, i) => {
      const st = !shown ? (i === pick ? 'is-pick' : '') : o.correct ? 'is-good' : i === pick ? 'is-bad' : 'is-off'
      return <button key={o.text} role="radio" aria-checked={i === pick} aria-disabled={shown} className={`opt ${st}`} onPointerMove={track} onClick={e => { if (shown) return; press(e); setPick(i) }}>
        <span className="opt__mark">{shown && o.correct ? <Check size={17} weight="bold" /> : shown && i === pick ? <X size={17} weight="bold" /> : i + 1}</span>
        <span><span className="opt__text">{o.text}</span>{shown && <Reveal><span className="opt__why"><Rich text={o.why} /></span></Reveal>}</span>
      </button>
    })}</div>
    <Words extra={shown ? opts.map(o => o.why) : []} />
    <Foot label={shown ? nextLabel : CHECK} peek={shown ? peek : undefined} disabled={pick < 0} verdict={shown ? (ok ? 'bun' : 'gresit') : undefined} onClick={shown ? onNext : check} title={shown ? title : undefined} />
  </section>
}

function Scenario({ step, onResult, onNext, nextLabel = 'Continuă', peek, first: opening }: ExerciseProps<Ex<'scenario'>>) {
  const { opts, first, open, choose } = useScenario(step, onResult), [hot, setHot] = useState(-1)
  return <section className="ex">
    <div className={step.pic ? 'ex__scene' : undefined}><div><p className="ex__story"><Rich text={step.situation} /></p>
    <Ask text={step.question} first={opening} /></div>{step.pic && <Pic name={step.pic} />}</div>
    <div className="ex__fork">{opts.map((o, i) => {
      const on = open.includes(i)
      return <div key={o.text} onPointerEnter={() => setHot(i)} onPointerLeave={() => setHot(-1)}><button aria-expanded={on} className={`fork ${on ? 'fork--' + o.result : ''}`} onPointerMove={e => tilt(e, on ? 4 : 7)} onPointerLeave={untilt} onClick={e => { if (on) return; press(e); untilt(e); choose(i) }}>
        <span className="fork__text">{o.text}</span>{on ? <Reveal><span className="fork__out"><b>{RESULT[o.result]}</b><Rich text={o.outcome} /></span></Reveal> : <span className="fork__go small mute">Vezi ce urmează<i><ArrowRight size={17} /></i></span>}
      </button></div>
    })}</div>
    <Words extra={open.map(i => opts[i].outcome)} />
    <Foot label={nextLabel} peek={peek} wait={first < 0} onClick={onNext} lead={<>
      <span className="foot__dots" aria-hidden>{opts.map((o, i) => <i key={o.text} className={`${open.includes(i) ? 'dot--' + o.result : ''} ${hot === i ? 'is-hot' : ''}`} />)}</span>
      <span className="sr" aria-live="polite">{first < 0 ? 'Alege o variantă ca să vezi ce urmează.' : `${open.length} din ${opts.length} variante deschise.`}</span></>} />
  </section>
}

function Order({ step, onResult, onNext, nextLabel = 'Continuă', first: opening }: ExerciseProps<Ex<'order'>>) {
  const { items, move, shown, drag, ok, title, was: placed, list, grab, check } = useOrder(step, onResult)
  return <section className="ex">
    <Ask text={step.question} first={opening} />
    <ol className="ex__order" {...list}>{items.map((x, i) => {
      const was = placed(x)
      return <li key={x} className={`ord ${drag === x ? 'is-drag' : ''} ${shown ? (was === i ? 'is-good' : 'is-bad') : ''}`} onPointerDown={grab(x)}>
        <span className="ord__n num">{i + 1}</span><span className="ord__what">{step.icons && <i><Mark name={step.icons[step.items.indexOf(x)]} /></i>}{x}</span>
        {shown ? <span className="small mute">{was === i ? 'corect' : `la tine, locul ${was! + 1}`}</span>
          : <span className="ord__tools"><button aria-label={`Mută mai sus: ${x}`} disabled={!i} onClick={() => move(i, i - 1)}><ArrowUp size={17} /></button><button aria-label={`Mută mai jos: ${x}`} disabled={i === items.length - 1} onClick={() => move(i, i + 1)}><ArrowDown size={17} /></button><DotsSixVertical size={22} className="mute" /></span>}
      </li>
    })}</ol>
    <Words />
    <Foot label={shown ? nextLabel : CHECK} verdict={shown ? (ok ? 'bun' : 'gresit') : undefined} onClick={shown ? onNext : check} title={shown ? title : undefined} why={shown ? step.why : undefined}>
      {!shown && <span className="mute">Trage rândurile sau folosește săgețile.</span>}</Foot>
  </section>
}

function Match({ step, onResult, onNext, nextLabel = 'Continuă', first }: ExerciseProps<Ex<'match'>>) {
  const { n, right, got, shown, held, over, root, text, good, ok, title, chip: hold, check } = useMatch(step, onResult)
  const chip = (id: number) => <button key={id} type="button" className={`chip ${held === id ? 'is-held' : ''}`} {...hold(id)}><DotsSixVertical size={18} weight="bold" /><span>{step.pairs[id].right}</span></button>
  return <section className="ex">
    <Ask text={step.question} first={first} />
    <div className={`ex__match ${step.icons ? '' : 'ex__match--plain'} ${held !== null ? 'is-live' : ''}`} ref={root}>
      <ol style={{ gridTemplateColumns: `repeat(${n}, 1fr)` }}>{step.pairs.map((p, i) => <li key={i} data-drop className={`drop ${over === i ? 'is-over' : ''} ${got[i] !== null ? 'is-full' : ''} ${shown ? (good[i] ? 'is-good' : 'is-bad') : ''}`}>
        <span className="drop__top">{step.icons && (step.icons[i].startsWith('sim-') ? <Sym name={step.icons[i]} /> : <i><Mark name={step.icons[i]} size={26} /></i>)}{shown && (good[i] ? <Check size={20} weight="bold" /> : <X size={20} weight="bold" />)}</span>
        <b>{p.left}</b>
        <span className="drop__slot">{shown ? <span className="chip chip--done"><span>{p.right}</span></span> : got[i] !== null ? chip(got[i]!) : <span className="drop__hint">Trage aici</span>}</span>
        {shown && !good[i] && <small>Ai pus: {text(i)}</small>}
      </li>)}</ol>
      {!shown && <ul aria-label="Răspunsuri">{right.map(r => <li key={r.id}>{got.includes(r.id) ? <span className="chip chip--gone" aria-hidden><DotsSixVertical size={18} /><span>{r.text}</span></span> : chip(r.id)}</li>)}</ul>}
    </div>
    <Words />
    <Foot label={shown ? nextLabel : CHECK} disabled={got.includes(null)} verdict={shown ? (ok ? 'bun' : 'gresit') : undefined} onClick={shown ? onNext : check}
      title={shown ? title : undefined} why={shown ? step.why : undefined} />
  </section>
}

function Estimate({ step, onResult, onNext, nextLabel = 'Continuă', first }: ExerciseProps<Ex<'estimate'>>) {
  const { min, max } = step, { v, setV, shown, ok, dec, adec, low, title, line, check } = useEstimate(step, onResult)
  return <section className="ex">
    <Ask text={step.question} first={first} />
    <div className={`ex__est ${step.pic ? 'ex__est--pic' : ''}`}>{step.pic && <Pic name={step.pic} value={v} answer={shown ? step.answer : undefined} />}<div>
      <div className="est__num"><Big value={v} dec={dec} unit={step.unit} size="l" />{shown && <span className="est__ans">Răspuns: <b className="num">{num(step.answer, adec)} {step.unit}</b></span>}</div>
      {shown
        ? <div className="est__line" style={line as CSSProperties}><i className="est__band" /><i className="est__me" /><i className="est__true" /></div>
        : <Slider label="Estimarea ta" value={v} min={min} max={max} step={step.step} format={() => ''} onChange={setV} />}
      <div className="est__ends small mute num"><span>{num(min, dec)}</span><span>{num(max, dec)} {step.unit}</span></div>
    </div></div>
    <Foot label={shown ? nextLabel : CHECK} verdict={shown ? (ok ? 'bun' : 'gresit') : undefined} onClick={shown ? onNext : check}
      mark={ok ? undefined : low ? <ArrowUp size={22} weight="bold" /> : <ArrowDown size={22} weight="bold" />} title={shown ? title : undefined} why={shown ? step.why : undefined}>
      {!shown && !first && <span className="mute">Nu trebuie să știi. Ghicește, apoi vezi de ce.</span>}</Foot>
  </section>
}
