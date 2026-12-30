import { ArrowLeft, BookmarkSimple, X } from '@phosphor-icons/react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { isExercise, lessonById } from '../content/index.ts'
import type { Step } from '../content/types.ts'
import { LESSON_INSET } from '../house/frame.ts'
import HouseScene from '../house/HouseScene.tsx'
import { stage, viewFor } from '../house/view.ts'
import { Lab } from '../labs/index.tsx'
import { afterLesson, count } from '../lib/drum.ts'
import { usePlan } from '../lib/plan.ts'
import { go, href } from '../lib/router.ts'
import { useStore } from '../lib/store.ts'
import { calm } from '../lib/motion.ts'
import { marks, textsOf } from '../lib/termeni.ts'
import { Exercise, Foot } from '../ui/Exercise.tsx'
import { Pic } from '../ui/desene/Pic.tsx'
import { Figure } from '../ui/Figure.tsx'
import { Button, LinkButton, Rich } from '../ui/kit.tsx'
import type { ExerciseStep } from '../ui/raspuns.ts'
import { TermsCtx } from '../ui/Terms.tsx'
import { nameOf, Timeline } from '../ui/Timeline.tsx'
import { GoalCard } from './Goal.tsx'
import './lectie.css'

export default function Lectie({ id }: { id: string }) {
  const lesson = lessonById(id), { params, at, done, bookmark, finish, answer } = useStore()
  const [i, setI] = useState(() => Math.min(at[id] ?? 0, lesson ? lesson.steps.length - 1 : 0)), [seen, setSeen] = useState(i), [score, setScore] = useState<Record<number, boolean>>({})
  // lecția se deschide cu scopul ei; dacă ai rămas la un pas de mai târziu, intri direct acolo
  const [intro, setIntro] = useState(i === 0)
  // o lecție plătită nu lasă urme în progres, cât timp e închisă
  const keep = !lesson?.paid
  const main = useRef<HTMLElement>(null), n = lesson?.steps.length ?? 0, step = lesson?.steps[i], end = !!lesson && i >= n
  useEffect(() => { main.current?.scrollTo(0, 0); setSeen(s => Math.max(s, i)); if (lesson && keep && i < n) bookmark(id, i) }, [i])
  const terms = useMemo(() => {
    if (!lesson || !step) return null
    const all = textsOf(step), m = step.chapter ?? lesson.chapter
    return { inline: marks(m, all).inline, chips: (extra: string[]) => marks(m, { ...all, buttons: [...(all.buttons ?? []), ...extra] }).chips }
  }, [id, i])
  if (lesson && !n) return <main className="page"><div className="wrap empty"><h2>Lecția asta nu e gata încă</h2><p>O scriem acum. Până atunci, fă una dintre cele deschise.</p><LinkButton href={href('lectii')}>Vezi lecțiile</LinkButton></div></main>
  if (!lesson) return <main className="page"><div className="wrap empty"><h2>Lecția asta nu există</h2><p>Poate linkul e vechi. Începe cu cele din listă.</p><LinkButton href={href('lectii')}>Vezi lecțiile</LinkButton></div></main>

  // cardul cu scopul se stinge în primul pas și înapoi
  const morph = (v: boolean) => {
    if (calm() || document.hidden || !('startViewTransition' in document)) return setIntro(v)
    // dacă browserul renunță la animație, ecranul se schimbă oricum
    const t = document.startViewTransition(() => flushSync(() => setIntro(v))), skip = () => {}
    t.ready.catch(skip); t.finished.catch(skip); t.updateCallbackDone.catch(skip)
  }
  const after = lesson.steps[i + 1], peek = after && nameOf(after), label = after ? 'Continuă' : 'Termină lecția'
  const next = () => { if (keep && i + 1 >= n) finish(id); setI(i + 1) }
  const house = step?.type === 'house', dark = house && viewFor(step.layer) === 'raze'
  return <TermsCtx.Provider value={terms}><div className={`lesson ${dark ? 'raze' : ''}`}>
    <header className="lesson__top">
      <button className="icon" aria-label="Pasul anterior" title="Pasul anterior" disabled={intro} onClick={() => (i ? setI(i - 1) : morph(true))}><ArrowLeft size={19} /></button>
      <div className={`lesson__name ${intro ? 'is-off' : ''}`}><div><span className="small mute">{lesson.module.title}</span><b>{lesson.title}</b></div></div>
      <Timeline steps={lesson.steps} at={i} seen={seen} onGo={k => { if (intro && !k) return morph(false); setIntro(false); setI(k) }} />
      <span className="small num lesson__count">{end ? 'Gata' : <><b key={i}>{i + 1}</b> din {n}</>}</span>
      <button className="icon" aria-label="Închide lecția" title="Închide. Rămâi la pasul ăsta." onClick={() => go('lectii')}><X size={19} /></button>
    </header>
    <main ref={main} className={`lesson__body ${house || end ? 'lesson__body--scene' : ''} ${end ? 'lesson__body--end' : ''}`}>
      {intro ? <GoalCard lesson={lesson} onStart={() => morph(false)} /> : <>
        {step && isExercise(step)
          ? <Exercise key={i} first={!i} step={step as ExerciseStep} onNext={next} nextLabel={label} peek={peek} onResult={ok => { setScore(s => (i in s ? s : { ...s, [i]: ok })); if (keep) answer(`${id}#${i}`, ok) }} />
          : step ? <><Show key={i} step={step} /><Foot key={`foot-${i}`} label={label} peek={step.type === 'lab' ? undefined : peek} onClick={next}>{step.type === 'lab' ? <span><b>Misiune.</b> <Rich text={step.mission} /></span> : null}</Foot></>
            : <End lesson={lesson} score={score} done={done} params={params} />}
      </>}
    </main>
  </div></TermsCtx.Provider>
}

function Show({ step }: { step: Step }) {
  const params = useStore(s => s.params)
  if (step.type === 'house') {
    const view = viewFor(step.layer), p = step.layer === 'ventilatie' ? { ...params, ventilation: true } : params
    return <>
      <div className="lesson__scene">{/* lecțiile compară pereții de la parter cu cei de la etaj, iar etajul vine odată cu planșeul */}
        <HouseScene params={p} upTo={step.layer === 'pereti' ? 'plansee' : step.layer} view={view} focus={step.layer} level={0} fitPins inset={LESSON_INSET} /></div>
      <section className="lesson__aside panel glass"><h1><Rich text={step.title} /></h1>{step.body.map((t, i) => <p key={i}><Rich text={t} /></p>)}<p className="small mute">Trage ca să rotești. Apasă pe punctele portocalii.</p></section>
    </>
  }
  if (step.type === 'lab') return <section className="lesson__lab"><h1><Rich text={step.title} /></h1><Lab id={step.lab} compact /></section>
  if (step.type === 'facts') {
    const list = <section className="lesson__facts"><h1><Rich text={step.title} /></h1><dl>{step.rows.map(r => <div key={r.label}><dt><Rich text={r.label} /></dt><dd><b className="num"><Rich text={r.value} /></b>{r.note && <span className="small mute"><Rich text={r.note} /></span>}</dd></div>)}</dl></section>
    return step.pic ? <section className="lesson__two">{list}<Pic name={step.pic} /></section> : list
  }
  if (step.type !== 'text') return null
  const body = <div className="lesson__text"><h1><Rich text={step.title} /></h1>{step.body.map((t, i) => <p key={i}><Rich text={t} /></p>)}</div>
  if (step.pic) return <section className="lesson__two">{body}<Pic name={step.pic} /></section>
  return step.figure ? <section className="lesson__two">{body}<div className="lesson__fig"><Figure fig={step.figure} /></div></section> : <section className="lesson__one">{body}</section>
}

function End({ lesson, score, done, params }: { lesson: NonNullable<ReturnType<typeof lessonById>>; score: Record<number, boolean>; done: Record<string, number>; params: ReturnType<typeof useStore.getState>['params'] }) {
  const all = Object.values(score), good = all.filter(Boolean).length, after = afterLesson(lesson, done), { n, total } = count(done), st = stage(params, n, total), paid = usePlan(s => s.paid)
  return <>
    <div className="lesson__scene"><HouseScene params={params} upTo={st.phase.layer} view="exterior" pins={false} zoom={0.82} inset={{ left: 700, right: 20, top: 80, bottom: 80 }} /></div>
    <section className="lesson__end">
      <h1>Ai terminat lecția</h1>
      {!!all.length && <p>Ai răspuns bine din prima la {good} din {all.length} exerciții.{good < all.length && !lesson.paid && ' Cele greșite revin mâine la Recapitulare, când le-ai uitat pe jumătate. Atunci se fixează.'}</p>}
      <div className="card"><h2><BookmarkSimple size={20} weight="fill" />De ținut minte</h2><ul>{lesson.remember.map(r => <li key={r}><Rich text={r} /></li>)}</ul></div>
      {lesson.hook && <div className="card lesson__hook"><span className="small mute">{paid ? 'În lecțiile plătite' : 'În curând'}</span><p>{lesson.hook}</p>{!paid && <a className="small" href={href('preturi')}>Vezi ce primești</a>}</div>}
      {!lesson.paid && <p><b>{n} din {total} lecții făcute.</b> {!st.left ? 'Casa ta e gata, până la ultimul fotoliu.' : `Casa ta a ajuns la etapa „${st.phase.name}”. Mai ${st.left === 1 ? 'e o lecție' : `sunt ${st.left} lecții`} până la „${st.next.name}”.`}</p>}
      <div className="lesson__acts">{after && <Button onClick={() => go('lectie', after.id)}>Următoarea: {after.title}</Button>}<LinkButton kind={after ? 'soft' : 'solid'} href={href('lectii')}>Toate lecțiile</LinkButton></div>
      <details className="small"><summary>Surse ({lesson.sources.length})</summary><ul>{lesson.sources.map(s => <li key={s.url}><a href={s.url} target="_blank" rel="noreferrer">{s.title}</a></li>)}</ul></details>
    </section>
  </>
}
