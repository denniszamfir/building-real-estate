import { ArrowDown, ArrowRight, ArrowUp, Check, DotsSixVertical, X } from '@phosphor-icons/react'
import type { CSSProperties, ReactNode } from 'react'
import { Mark, Sym } from '../ui/desene/Mark.tsx'
import { Pic } from '../ui/desene/Pic.tsx'
import { Big, num, Rich, Slider } from '../ui/kit.tsx'
import { press, tilt, untilt } from '../ui/light.ts'
import { PeekButton } from '../ui/Peek.tsx'
import { CHECK, RESULT, useChoice, useEstimate, useMatch, useOrder, useScenario, type Ex, type ExerciseStep } from '../ui/raspuns.ts'
import '../ui/exercise.css'

interface Props<S extends ExerciseStep = ExerciseStep> { step: S; /** „Din lecția ...” */ from: ReactNode; /** după răspuns: când revine întrebarea */ back?: string; onResult: (ok: boolean) => void; onNext: () => void; nextLabel: string }
/** O întrebare din recapitulare: în stânga ce se întreabă și desenul, în dreapta răspunsurile. Se așază direct în grila paginii (recapitulare.css). */
export function Intrebare(p: Props) {
  switch (p.step.type) {
    case 'choice': return <Choice {...p} step={p.step} />
    case 'scenario': return <Scenario {...p} step={p.step} />
    case 'order': return <Order {...p} step={p.step} />
    case 'match': return <Match {...p} step={p.step} />
    case 'estimate': return <Estimate {...p} step={p.step} />
  }
}

function Board({ p, story, pic, shown, ok, title, mark, check, disabled, hint, children }: { p: Props; story?: string; pic?: ReactNode; shown: boolean; ok: boolean; title: string; mark?: ReactNode; /** lipsește la situații: acolo alegerea e și răspunsul */ check?: () => void; disabled?: boolean; hint?: string; children: ReactNode }) {
  return <>
    <section className="rev__me"><p className="rev__from">{p.from}</p>{story && <p className="rev__story"><Rich text={story} /></p>}<h1><Rich text={p.step.question} /></h1></section>
    {pic && <div className="rev__pic">{pic}</div>}
    <aside className="ans glass" aria-label="Răspunsuri">{children}
      <div className={`ans__foot ${shown && !ok ? 'foot--gresit' : ''}`}>
        {shown && <span className="foot__mark" aria-hidden>{mark ?? (ok ? <Check size={22} weight="bold" /> : <X size={22} weight="bold" />)}</span>}
        <div className="ans__say" aria-live="polite">{shown ? <><b>{title}</b><span>{p.back}</span></> : hint}</div>
        {(shown || check) && <PeekButton label={shown ? p.nextLabel : CHECK} arrow={shown} disabled={!shown && disabled} onClick={shown ? p.onNext : check!} />}
      </div>
    </aside>
  </>
}
const Why = ({ text }: { text: string }) => <p className="ans__why"><Rich text={text} /></p>

/** Rânduri în loc de carduri la patru variante; carduri mai strânse când explicațiile sunt lungi. Se hotărăște dinainte, ca după răspuns să nu se mute nimic. */
const fit = (texts: string[]) => `ans__list ${texts.length > 3 ? 'is-row' : ''} ${texts.join('').length > 440 ? 'is-long' : ''}`
/** Un răspuns de ales. `tone` e culoarea de după răspuns. */
function Option({ n, text, tone, on, role, off, mark, onPick, children }: { n: number; text: string; tone: string; on: boolean; role?: 'radio'; off: boolean; mark?: 'da' | 'nu'; onPick: () => void; children?: ReactNode }) {
  return <div className="ans__cell"><button type="button" className={`ans__opt lit ${tone}`} role={role} {...(role ? { 'aria-checked': on } : { 'aria-expanded': on })} aria-disabled={off} onPointerMove={e => tilt(e, off ? 0 : 3)} onPointerLeave={untilt} onClick={e => { if (off) return; press(e); untilt(e); onPick() }}>
    <span className="ans__n num">{n}</span>{mark && <span className="ans__mark">{mark === 'da' ? <Check size={17} weight="bold" aria-label="corect" /> : <X size={17} weight="bold" aria-label="greșit" />}</span>}
    <span className="ans__b"><b>{text}</b>{children}</span>
  </button></div>
}

function Choice(p: Props<Ex<'choice'>>) {
  const { step } = p, { opts, pick, setPick, shown, ok, title, check } = useChoice(step, p.onResult)
  return <Board p={p} pic={step.pic && <Pic name={step.pic} />} shown={shown} ok={ok} title={title} check={check} disabled={pick < 0}>
    <div className={fit(opts.map(o => o.text + o.why))} role="radiogroup" aria-label={step.question}>{opts.map((o, i) =>
      <Option key={o.text} n={i + 1} text={o.text} role="radio" on={i === pick} off={shown} tone={!shown ? (i === pick ? 'is-pick' : '') : o.correct ? 'is-good' : i === pick ? 'is-bad' : 'is-off'} mark={!shown ? undefined : o.correct ? 'da' : i === pick ? 'nu' : undefined} onPick={() => setPick(i)}>
        {shown && <small><Rich text={o.why} /></small>}</Option>)}</div>
  </Board>
}

function Scenario(p: Props<Ex<'scenario'>>) {
  const { step } = p, { opts, first, open, choose } = useScenario(step, p.onResult), mine = opts[first]?.result
  return <Board p={p} story={step.situation} pic={step.pic && <Pic name={step.pic} />} shown={first >= 0} ok={mine !== 'gresit'} title={mine ? `${RESULT[mine]}.` : ''} hint="Alege o variantă ca să vezi ce urmează.">
    <div className={fit(opts.map(o => o.text + RESULT[o.result] + o.outcome))}>{opts.map((o, i) => {
      const on = open.includes(i)
      return <Option key={o.text} n={i + 1} text={o.text} on={on} off={on} tone={!on ? '' : { bun: 'is-good', merge: 'is-mid', gresit: 'is-bad' }[o.result]} mark={!on ? undefined : o.result === 'gresit' ? 'nu' : 'da'} onPick={() => choose(i)}>
        {on ? <small><em>{RESULT[o.result]}. </em><Rich text={o.outcome} /></small> : <span className="ans__go">Vezi ce urmează<i><ArrowRight size={16} /></i></span>}</Option>
    })}</div>
  </Board>
}

function Order(p: Props<Ex<'order'>>) {
  const { step } = p, { items, move, shown, drag, ok, title, was, list, grab, check } = useOrder(step, p.onResult)
  return <Board p={p} shown={shown} ok={ok} title={title} check={check}>
    <ol className="ans__list ans__order" {...list}>{items.map((x, i) => {
      const mine = was(x)
      return <li key={x} className={`ans__ord ${drag === x ? 'is-drag' : ''} ${shown ? (mine === i ? 'is-good' : 'is-bad') : ''}`} onPointerDown={grab(x)}>
        <span className="num">{i + 1}</span>{step.icons && <i><Mark name={step.icons[step.items.indexOf(x)]} /></i>}<b>{x}</b>
        {shown ? <small>{mine === i ? 'corect' : `la tine, locul ${mine! + 1}`}</small>
          : <span className="ans__move"><button type="button" aria-label={`Mută mai sus: ${x}`} disabled={!i} onClick={() => move(i, i - 1)}><ArrowUp size={18} /></button><button type="button" aria-label={`Mută mai jos: ${x}`} disabled={i === items.length - 1} onClick={() => move(i, i + 1)}><ArrowDown size={18} /></button></span>}
      </li>
    })}</ol>
    {shown && <Why text={step.why} />}
  </Board>
}

function Match(p: Props<Ex<'match'>>) {
  const { step } = p, { right, got, shown, held, over, root, text, good, ok, title, chip: hold, check } = useMatch(step, p.onResult)
  const chip = (id: number) => <button key={id} type="button" className={`ans__chip ${held === id ? 'is-held' : ''}`} {...hold(id)}><DotsSixVertical size={18} weight="bold" /><span>{step.pairs[id].right}</span></button>
  return <Board p={p} shown={shown} ok={ok} title={title} check={check} disabled={got.includes(null)}>
    <div className={`ans__match ${right.length > 4 ? 'is-many' : ''} ${held !== null ? 'is-live' : ''}`} ref={root}>
      <ol className="ans__list">{step.pairs.map((q, i) => <li key={i} data-drop className={`ans__drop ${over === i ? 'is-over' : ''} ${got[i] !== null ? 'is-full' : ''} ${shown ? (good[i] ? 'is-good' : 'is-bad') : ''}`}>
        {step.icons && (step.icons[i].startsWith('sim-') ? <Sym name={step.icons[i]} /> : <i><Mark name={step.icons[i]} size={24} /></i>)}
        <b>{q.left}{shown && !good[i] && <small>Ai pus: {text(i)}</small>}</b>
        <span className="ans__slot">{shown ? <span className="ans__chip is-done">{q.right}</span> : got[i] !== null ? chip(got[i]!) : <span>Trage aici</span>}</span>
      </li>)}</ol>
      {!shown && <ul className="ans__chips" aria-label="Răspunsuri">{right.map(r => <li key={r.id}>{got.includes(r.id) ? <span className="ans__chip is-gone" aria-hidden>{r.text}</span> : chip(r.id)}</li>)}</ul>}
    </div>
    {shown && <Why text={step.why} />}
  </Board>
}

function Estimate(p: Props<Ex<'estimate'>>) {
  const { step } = p, { min, max } = step, { v, setV, shown, ok, dec, adec, low, title, line, check } = useEstimate(step, p.onResult)
  return <Board p={p} pic={step.pic && <Pic name={step.pic} value={v} answer={shown ? step.answer : undefined} />} shown={shown} ok={ok} title={title} mark={ok ? undefined : low ? <ArrowUp size={22} weight="bold" /> : <ArrowDown size={22} weight="bold" />} check={check}>
    <div className="ex__est ans__est">
      <Big value={v} dec={dec} unit={step.unit} size="l" />
      <p className="est__ans">{shown && <>Răspuns: <b className="num">{num(step.answer, adec)} {step.unit}</b></>}</p>
      {shown ? <div className="est__line" style={line as CSSProperties}><i className="est__band" /><i className="est__me" /><i className="est__true" /></div>
        : <Slider label="Estimarea ta" value={v} min={min} max={max} step={step.step} format={() => ''} onChange={setV} />}
      <div className="est__ends small mute num"><span>{num(min, dec)}</span><span>{num(max, dec)} {step.unit}</span></div>
      <Why text={shown ? step.why : 'Nu trebuie să știi. Ghicește, apoi vezi de ce.'} />
    </div>
  </Board>
}
