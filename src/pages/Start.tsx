import { ArrowRight } from '@phosphor-icons/react'
import { useEffect, useRef, useState } from 'react'
import { isExercise, lessonById, MATERIALS, PAID } from '../content/index.ts'
import type { HouseLayer } from '../content/types.ts'
import { DEFAULT_PARAMS } from '../engine/params.ts'
import { PIN_BOX } from '../house/frame.ts'
import HouseScene, { type View } from '../house/HouseScene.tsx'
import { FREE } from '../lib/drum.ts'
import { PRET } from '../lib/plan.ts'
import { href } from '../lib/router.ts'
import { LinkButton, Rich } from '../ui/kit.tsx'
import { press, tilt, untilt } from '../ui/light.ts'
import { RESULT, useScenario, type Ex } from '../ui/raspuns.ts'
import '../ui/exercise.css'
import './start.css'

/** Casa se desface pe măsură ce cobori: întâi pe bucăți, apoi instalațiile, zidurile și fundația. */
const PASI: { upTo: HouseLayer; view: View; title: string; text: string }[] = [
  { upTo: 'mobilier', view: 'desfacuta', title: 'O casă e făcută din straturi', text: 'Acoperiș, planșeu, ziduri, fundație. Fiecare are o treabă, iar în Prispa le iei pe rând.' },
  { upTo: 'mobilier', view: 'raze', title: 'Prin pereți trec curentul, apa și căldura', text: 'După tencuială nu le mai vezi. Aici afli pe unde merg și ce se hotărăște înainte.' },
  { upTo: 'plansee', view: 'exterior', title: 'Unele ziduri țin casa', text: 'Altele doar despart camerele. Înveți cum bănuiești un zid portant și de ce nu îl tai fără inginer.' },
  { upTo: 'fundatie', view: 'exterior', title: 'Totul se sprijină pe pământ', text: 'Fundația împarte greutatea casei. Terenul decide ce fel de fundație îți trebuie.' },
]
const zid = lessonById('structura-gratuit')!, INTREBARE = zid.steps.find((s): s is Ex<'scenario'> => s.type === 'scenario' && s.pic === 'zid')!

/** Prima pagină, pentru cine nu știe încă ce e Prispa. */
export default function Start({ onDark }: { onDark: (d: boolean) => void }) {
  const [at, setAt] = useState(0), panels = useRef<HTMLDivElement>(null), pas = at ? PASI[at - 1] : null, dark = pas?.view === 'raze'
  useEffect(() => {
    // panoul care trece prin mijlocul ecranului hotărăște cum se vede casa
    const all = [...panels.current!.children], o = new IntersectionObserver(es => { for (const e of es) if (e.isIntersecting) setAt(all.indexOf(e.target)) }, { rootMargin: '-50% 0px -50% 0px' })
    all.forEach(p => o.observe(p)); return () => o.disconnect()
  }, [])
  useEffect(() => { onDark(dark) }, [dark, onDark])
  const [wide, setWide] = useState(innerWidth)
  useEffect(() => { const f = () => setWide(innerWidth); addEventListener('resize', f); return () => removeEventListener('resize', f) }, [])
  const first = <LinkButton className="peekbtn" href={href('lectie', FREE[0].id)}>Începe prima lecție<ArrowRight size={17} weight="bold" /></LinkButton>

  return <main className="start">
    <div className="start__tur">
      <div className="start__scena" aria-hidden><HouseScene params={DEFAULT_PARAMS} upTo={pas?.upTo ?? 'mobilier'} view={pas?.view ?? 'exterior'} pins={false} interactive={false} inset={{ left: Math.min(620, wide * 0.47), /* casa desfăcută își păstrează loc de etichete, care aici lipsesc */ right: pas?.view === 'desfacuta' ? -PIN_BOX.SIDE : 0, top: 90, bottom: 50 }} /></div>
      <div className="start__pasi" ref={panels}>
        <section><div>
          <h1>Înveți cum se construiește o casă înainte să dai bani pe ea</h1>
          <p>Lecții scurte, cu exerciții și o casă 3D pe care o desfaci strat cu strat. Pornești de la zero.</p>
          <div className="start__acts">{first}<LinkButton kind="soft" href={href('casa')}>Plimbă-te prin casă</LinkButton></div>
          <p className="small">{FREE.length} lecții gratuite, fără cont</p>
        </div></section>
        {PASI.map(p => <section key={p.title}><div><h2>{p.title}</h2><p>{p.text}</p></div></section>)}
      </div>
    </div>

    <div className="start__rest">
      <Incearca />
      <section className="wrap start__stii" aria-labelledby="start-stii">
        <h2 id="start-stii">După lecțiile gratuite știi să răspunzi</h2>
        <ol>{FREE.map(l => <li key={l.id}><a href={href('lectie', l.id)}><span>{l.title}</span><span className="small mute num">{l.minutes} min</span></a></li>)}</ol>
      </section>
      <section className="wrap start__pret" aria-labelledby="start-pret">
        <h2 id="start-pret">Începi gratuit</h2>
        <div>
          <article className="glass"><h3>Gratuit</h3><p className="big big--l">0<span className="big__unit">lei</span></p><p>{FREE.length} lecții cu {FREE.reduce((a, l) => a + l.steps.filter(isExercise).length, 0)} de exerciții, casa 3D și {MATERIALS.length} de materiale explicate.</p></article>
          <article className="glass"><h3>Complet</h3><p className="big big--l">{PRET}<span className="big__unit">lei</span></p><p>Încă {PAID.length} de lecții și toate laboratoarele, plătite o singură dată. Plata nu e disponibilă încă.</p></article>
        </div>
        <a href={href('preturi')}>Vezi ce primești în fiecare variantă</a>
      </section>
      <section className="start__gata"><h2>Prima lecție durează {FREE[0].minutes} minute</h2>{first}</section>
      <footer className="wrap small"><p>Prispa e pentru învățat. Nu ține loc de proiect, de arhitect sau de inginer.</p><a href={href('date-si-limite')}>Date și limite</a></footer>
    </div>
  </main>
}

/** Un exercițiu adevărat, dintr-o lecție gratuită. Răspunsul de aici nu se salvează la progres. */
function Incearca() {
  const { opts, open, choose } = useScenario(INTREBARE, () => {})
  return <section className="wrap start__ex" aria-labelledby="start-ex">
    <h2 id="start-ex">Tu ce ai răspunde?</h2>
    <p className="start__caz"><Rich text={INTREBARE.situation} /></p>
    <div className="ex__fork">{opts.map((o, i) => {
      const on = open.includes(i)
      return <div key={o.text}><button aria-expanded={on} className={`fork lit ${on ? 'fork--' + o.result : ''}`} onPointerMove={e => tilt(e, on ? 4 : 7)} onPointerLeave={untilt} onClick={e => { if (on) return; press(e); untilt(e); choose(i) }}>
        <span className="fork__text">{o.text}</span>{on ? <span className="reveal"><span><span className="fork__out"><b>{RESULT[o.result]}</b><Rich text={o.outcome} /></span></span></span> : <span className="fork__go small mute">Vezi ce urmează<i><ArrowRight size={17} /></i></span>}
      </button></div>
    })}</div>
    <p className="small" aria-live="polite">{open.length ? <>Exercițiul e din lecția gratuită <a href={href('lectie', zid.id)}>{zid.title}</a></> : 'Alege o variantă. Nu trebuie să știi încă.'}</p>
  </section>
}
