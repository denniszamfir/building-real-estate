import { ArrowRight } from '@phosphor-icons/react'
import { useLayoutEffect, useRef, useState } from 'react'
import { isExercise, lessonById } from '../content/index.ts'
import { PIN_BOX } from '../house/frame.ts'
import HouseScene from '../house/HouseScene.tsx'
import { MODULE_VIEW, stage } from '../house/view.ts'
import { count, nextLesson } from '../lib/drum.ts'
import { byDay, dayIn, daysTo, inDays, longDay } from '../lib/revine.ts'
import { href } from '../lib/router.ts'
import { dueCards, useStore } from '../lib/store.ts'
import { LinkButton } from '../ui/kit.tsx'
import { tilt, untilt } from '../ui/light.ts'
import { PeekButton } from '../ui/Peek.tsx'
import type { ExerciseStep } from '../ui/raspuns.ts'
import { Intrebare } from './Intrebare.tsx'
import { count as say } from './materiale/text.ts'
import './lectii.css'
import './recapitulare.css'

const find = (key: string) => { const [id, k] = key.split('#'), lesson = lessonById(id), step = lesson?.steps[+k]; return lesson && step && isExercise(step) ? { key, lesson, step: step as ExerciseStep } : null }
const MAX = 12, cap = (s: string) => s[0].toUpperCase() + s.slice(1)

/** Locul liber dintre întrebare și progres, măsurat: întrebările au lungimi diferite, iar casa se încadrează mereu în ce rămâne. */
function useRoom() {
  const main = useRef<HTMLElement>(null), cell = useRef<HTMLDivElement>(null), [r, set] = useState<{ left: number; top: number; right: number; bottom: number; w: number; low: boolean } | null>(null)
  useLayoutEffect(() => {
    const f = () => { const m = main.current!.getBoundingClientRect(), c = cell.current!.getBoundingClientRect(); set({ left: c.left - m.left, top: c.top - m.top, right: m.right - c.right, bottom: m.bottom - c.bottom, w: c.width, /** prea puțin loc ca să încadrăm casa pe toată pagina */ low: m.height > c.height * 2.6 }) }, o = new ResizeObserver(f)
    f(); o.observe(main.current!); o.observe(cell.current!); return () => o.disconnect()
  }, [])
  return { main, cell, room: r }
}

export default function Recapitulare() {
  const { cards, answer, params, done, at } = useStore(), { main, cell, room } = useRoom()
  const draw = () => dueCards(useStore.getState().cards).map(find).filter(c => c !== null).slice(0, MAX)
  const [deck, setDeck] = useState(draw), [i, setI] = useState(0), [res, setRes] = useState<boolean[]>([])
  const c = deck[i], end = !c && !!deck.length, left = dueCards(cards).filter(find).length, { n, total } = count(done), next = nextLesson(done, at)
  // fără desen, casa arată partea despre care e întrebarea; razele X stau într-o ramă, ca pagina să rămână deschisă
  const show = (c && MODULE_VIEW[c.lesson.module.id]) || { upTo: stage(params, n, total).phase.layer, view: 'exterior' as const, focus: undefined }, framed = show.view === 'raze', pic = !!c && 'pic' in c.step && !!c.step.pic
  const soon = byDay<{ due: number; ok?: boolean }>(end ? deck.map((d, k) => ({ due: cards[d.key].due, ok: res[k] })) : Object.entries(cards).filter(([k]) => find(k)).map(([, x]) => ({ due: x.due })))
  const { left: l = 0, top: t = 0, right: r = 0, bottom: b = 0, w = 0, low = false } = room ?? {}
  // de obicei casa e fundalul paginii; când locul e scund, scena ocupă doar banda ei și se stinge spre margini
  const place = framed ? { inset: `${t}px ${r}px ${b}px ${l}px` } : low ? { inset: `${t - 24}px 0 ${b - 24}px` } : undefined
  // casa desfăcută își ține loc în dreapta pentru etichete; aici nu are
  const side = r - (show.view === 'desfacuta' ? PIN_BOX.SIDE : 0), inset = framed ? undefined : low ? { left: l, right: side, top: 24, bottom: 56 } : { left: l, right: side, top: t, bottom: b + (deck.length ? 44 : 100) }

  return <main ref={main} className={`rev ${c ? '' : 'is-end'}`}>
    <div className={`rev__scene ${framed ? 'is-framed' : low ? 'is-low' : ''} ${pic ? 'is-off' : ''}`} style={place}>
      {room && <HouseScene params={params} upTo={show.upTo} view={show.view} focus={show.focus} pins={false} zoom={(show.view === 'interior' ? 0.8 : 0.9) * (w < 640 && !framed ? 0.84 : 1)} inset={inset} />}
    </div>
    <div ref={cell} className="rev__cell" aria-hidden />
    {c ? <Intrebare key={c.key} step={c.step} from={<>Din lecția <a href={href('lectie', c.lesson.id)}>{c.lesson.title}</a></>} back={i in res ? `Revine ${inDays(daysTo(cards[c.key].due))}.` : undefined}
        onResult={ok => { answer(c.key, ok); setRes([...res, ok]) }} onNext={() => setI(i + 1)} nextLabel={i + 1 < deck.length ? 'Următorul' : 'Gata'} />
      : <>
        <section className="rev__me"><h1>{end ? <><b className="num">{res.filter(Boolean).length}</b> din {deck.length} corecte</> : soon.length ? 'Nimic de repetat azi' : 'Aici repeți ce ai învățat'}</h1></section>
        <aside className="when glass" aria-label="Când revin exercițiile">
          <div className="when__top"><h2>{soon.length ? 'Când revin' : 'Încă nimic de repetat'}</h2>
            <p>{end ? 'Ce ai știut revine tot mai rar: după 3, 7, 16 și 35 de zile. Ce ai greșit revine mâine.' : soon.length ? `Următoarele exerciții revin ${longDay(dayIn(soon[0].n))}. Până atunci poți face o lecție nouă.` : 'Exercițiile din lecții revin aici după o zi, apoi tot mai rar. Fă prima lecție ca să ai ce repeta.'}</p></div>
          {!!soon.length && <ol>{soon.slice(0, end ? undefined : 3).map(g => { const d = dayIn(g.n); return <li key={g.n}>
            <span className="when__d num">{d.getDate()}</span><span><b>{cap(inDays(g.n))}</b><small>{longDay(d)}</small></span>
            <span className="when__n">{end && <span className="when__bar" aria-hidden>{g.cards.map((x, k) => <i key={k} className={x.ok ? '' : 'is-bad'} />)}</span>}{say(g.cards.length, 'exercițiu', 'exerciții')}</span></li> })}</ol>}
          {end ? left ? <PeekButton label={`Mai repetă ${left}`} onClick={() => { setDeck(draw()); setI(0); setRes([]) }} /> : <LinkButton className="peekbtn" href={href('lectii')}>Înapoi la lecții<ArrowRight size={17} weight="bold" /></LinkButton> : <>
            {next && <div className="side__cell"><a className="side__go lit warm" href={href('lectie', next.id)} onPointerMove={e => tilt(e, 4)} onPointerLeave={untilt}><span><b>{next.title}</b><small>{at[next.id] ? `Ai rămas la pasul ${at[next.id] + 1} din ${next.steps.length}` : `${say(next.minutes, 'minut', 'minute')}, ${say(next.steps.filter(isExercise).length, 'exercițiu', 'exerciții')}`}</small></span><i><ArrowRight size={17} /></i></a></div>}
            <LinkButton kind="soft" href={href('lectii')}>Vezi lecțiile</LinkButton></>}
        </aside></>}
    {!!deck.length && <div className="rev__prog">
      {c && <p className="rev__n"><b className="num">{i + 1}</b>din {deck.length}</p>}
      <ol className="rev__bar" aria-label={c ? `Exercițiul ${i + 1} din ${deck.length}` : 'Rezultatele sesiunii'}>{deck.map((d, k) => <li key={d.key} className={`${k in res ? (res[k] ? 'is-good' : 'is-bad') : k === i ? 'is-next' : ''} ${k === i ? 'is-now' : ''}`} />)}</ol>
      {end && <p className="rev__key"><span><i />corect</span><span><i className="is-bad" />greșit</span></p>}
    </div>}
  </main>
}
