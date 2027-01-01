import { ArrowRight, Check, LockSimple, LockSimpleOpen, Play, Target, X } from '@phosphor-icons/react'
import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { isExercise, MODULES, PAID } from '../content/index.ts'
import type { ModuleId } from '../content/types.ts'
import HouseScene from '../house/HouseScene.tsx'
import { MODULE_VIEW, stage } from '../house/view.ts'
import { count, FREE, learned, moduleDone, moduleRows, nextLesson } from '../lib/drum.ts'
import { usePlan } from '../lib/plan.ts'
import { PLATA } from '../lib/plata.ts'
import { href } from '../lib/router.ts'
import { useStore } from '../lib/store.ts'
import { IconButton, LinkButton, PeekButton } from '../ui/kit.tsx'
import { follow, press, tilt, track, untilt } from '../ui/light.ts'
import { Progres } from '../ui/Progres.tsx'
import { list, count as say } from './materiale/text.ts'
import './lectii.css'

/** Locul casei, pe mărimi de ecran. Prima care se potrivește; aceleași praguri ca în lectii.css. `wide`: cardul modulului se deschide în rândul de jos. */
const ROOMS = [
  { q: '(min-width: 1240px) and (max-height: 799px)', wide: true, zoom: 0.95, inset: { left: 28, right: 28, top: 84, bottom: 130 } },
  { q: '(min-width: 1240px)', wide: true, zoom: 0.9, inset: { left: 28, right: 28, top: 90, bottom: 200 } },
  { q: '(orientation: portrait)', wide: false, zoom: 0.96, inset: { left: 28, right: 28, top: 170, bottom: 560 } },
  { q: 'all', wide: false, zoom: 0.84, inset: { left: 28, right: 400, top: 160, bottom: 180 } },
]
const room = () => ({ i: ROOMS.findIndex(r => matchMedia(r.q).matches), w: innerWidth })
function useRoom() {
  const [at, set] = useState(room)
  useEffect(() => { const f = () => set(room()); addEventListener('resize', f); return () => removeEventListener('resize', f) }, [])
  return { ...ROOMS[at.i], w: at.w }
}
/** Cât se dă casa la o parte din fața cardului deschis, ca parte din lățimea ecranului: la dreapta pentru modulele din stânga, apoi invers. */
const aside = (i: number) => i < 2 ? 0.12 : i < 5 ? 0.17 : i < 6 ? 0.23 : i < 7 ? -0.14 : -0.08
/** Titlurile prea lungi pentru un card. */
const SHORT: Partial<Record<ModuleId, string>> = { teren: 'Teren, acte, bani', incalzire: 'Încălzire și aer' }

type Lesson = (typeof FREE)[number]; type Nums = Record<string, number>
/** Verde la lecția terminată, portocaliu cât ai parcurs din cea începută, gri la restul. */
const tone = (l: Lesson, done: Nums, at: Nums) => done[l.id] ? { className: 'is-done' } : at[l.id] ? { className: 'is-begun', style: { '--p': `${(at[l.id] / l.steps.length) * 100}%` } as CSSProperties } : {}
const Bar = ({ lessons, done, at }: { lessons: Lesson[]; done: Nums; at: Nums }) => <span className="bar" aria-hidden>{lessons.map(l => <i key={l.id} {...tone(l, done, at)} />)}</span>
const size = (l: Lesson) => `${say(l.minutes, 'minut', 'minute')}, ${say(l.steps.filter(isExercise).length, 'exercițiu', 'exerciții')}`

/** Cardul deschis al unui modul: lecția la care ești, cu butonul ei, apoi celelalte lecții. */
function Modul({ id, next, onClose }: { id: ModuleId; next?: Lesson; onClose?: () => void }) {
  const { done, at } = useStore(), paid = usePlan(s => s.paid), card = useRef<HTMLElement>(null), [pick, setPick] = useState<string>()
  const k = MODULES.findIndex(m => m.id === id), { free, closed, old } = moduleRows(id, done, at), lessons = [...free, ...closed]
  const can = (l: Lesson) => !l.paid || (paid && !!l.steps.length), open = lessons.filter(can), locked = lessons.filter(l => !can(l)), no = (l: Lesson) => lessons.indexOf(l) + 1
  const l = open.find(x => x.id === pick) ?? open.find(x => at[x.id] && !done[x.id]) ?? open.find(x => !done[x.id]) ?? open[0], step = done[l.id] ? 0 : at[l.id] ?? 0
  useEffect(() => follow(card.current!), [])
  const nos = list(locked.map(x => String(no(x)))).replaceAll(' ', '\u00a0')

  return <article ref={card} className="les glass glow" aria-labelledby="modul"><div className="les__in">
    <div className="les__main">
      <header><span className="num" aria-hidden>{k + 1}</span><div><small>Modul<span className="sr"> {k + 1}</span></small><h2 id="modul" tabIndex={-1}>{SHORT[id] ?? MODULES[k].title}</h2></div>{onClose && <IconButton label="Înapoi la toată casa" onClick={onClose}><X size={18} /></IconButton>}</header>
      <p className="les__bar"><Bar lessons={lessons} done={done} at={at} />{lessons.filter(x => done[x.id]).length} din {say(lessons.length, 'lecție', 'lecții')} făcute</p>
      <div className="les__now">
        <p>{!done[l.id] && (step > 0 || l.id === next?.id) && <Target size={19} aria-hidden />}<b>Lecția {no(l)}</b>{done[l.id] ? 'Făcută' : step ? `Ai rămas la pasul ${step + 1}` : l.id === next?.id ? 'Începe de aici' : 'Neîncepută'}</p>
        <h3>{l.title}</h3>
        <div><span><span className="num">{l.minutes}</span>{l.minutes === 1 ? 'minut' : 'minute'}</span><PeekButton label={done[l.id] ? 'Reia' : step ? 'Continuă' : 'Începe'} peek={step ? `pasul ${step + 1}` : 'lecția'} joined enter={false} href={href('lectie', l.id)} /></div>
      </div>
    </div>
    <div className="les__rest">
      <ul>{lessons.filter(x => x !== l).map(x => {
        const row = <>{!can(x) ? <LockSimple size={17} aria-label="Închisă" /> : done[x.id] ? <span className="les__ok" role="img" aria-label="Făcută"><Check size={11} weight="bold" /></span> : <span className="les__ring" role="img" aria-label={at[x.id] ? 'Începută' : 'Neîncepută'} style={tone(x, done, at).style} />}<small>Lecția {no(x)}</small><span>{x.title}</span></>
        return <li key={x.id}>{can(x) ? <button className="les__row" onClick={() => { setPick(x.id); document.getElementById('modul')?.focus({ preventScroll: true }) }}>{row}</button> : <div className="les__row">{row}</div>}</li>
      })}</ul>
      {!!old.length && <><h4>Aprofundare</h4><ul>{old.map(x => <li key={x.id}><a className="les__row" href={href('lectie', x.id)}>{done[x.id] ? <span className="les__ok" role="img" aria-label="Făcută"><Check size={11} weight="bold" /></span> : <span className="les__ring" role="img" aria-label="Începută" style={tone(x, done, at).style} />}<span>{x.title}</span></a></li>)}</ul></>}
      {/* cât timp nu se poate cumpăra, nu promitem că se deschid acum */}
      {!!locked.length && !paid && <a className="les__hint" href={href('preturi')}><LockSimpleOpen size={19} aria-hidden /><span>{PLATA ? `Deblochezi ${locked.length === 1 ? 'lecția' : 'lecțiile'}\u00a0${nos} cu varianta completă.` : `${locked.length === 1 ? 'Lecția' : 'Lecțiile'}\u00a0${nos} ${locked.length === 1 ? 'vine' : 'vin'} în curând, în varianta completă.`}</span><ArrowRight size={17} weight="bold" aria-hidden /></a>}
      {paid && <p className="xs">Testezi varianta plătită. Doar tu o vezi, în fila asta, și lecțiile ei nu se salvează la progres.</p>}
    </div>
  </div></article>
}

export default function Lectii({ onDark }: { onDark: (dark: boolean) => void }) {
  const { params, done, at } = useStore(), { n, total } = count(done), { minutes } = learned(done)
  const next = nextLesson(done, at), all = FREE.every(l => done[l.id]), st = stage(params, n, total), paid = usePlan(s => s.paid), { wide, zoom, inset, w } = useRoom()
  const [open, setOpen] = useState<ModuleId | null>(all ? null : next?.module.id ?? null), moved = useRef<string | null>(null)
  const i = MODULES.findIndex(m => m.id === open), learnt = !!open && moduleRows(open, done, at).free.every(l => done[l.id])
  // un modul terminat arată partea lui din casă; altfel casa e la etapa la care ai ajuns
  const show = (learnt && MODULE_VIEW[open]) || { upTo: st.phase.layer, view: 'exterior' as const, focus: undefined }, dark = show.view === 'raze'
  useEffect(() => { onDark(dark) }, [dark, onDark])
  // cardul apăsat dispare când se deschide modulul, deci tastatura trece la titlul lui, iar la închidere înapoi pe card
  useEffect(() => { if (moved.current) document.getElementById(moved.current)?.focus({ preventScroll: true }); moved.current = null }, [open])
  const close = () => { moved.current = `modul-${open}`; setOpen(null) }
  const go = wide ? open ? aside(i) * 2 * w : -392 : 0, place = { ...inset, left: inset.left + Math.max(0, go), right: inset.right + Math.max(0, -go) }
  const card = open && <Modul key={open} id={open} next={next} onClose={all ? close : undefined} />

  return <main className="track">
    <div className="track__scene"><HouseScene params={params} upTo={show.upTo} view={show.view} focus={show.focus} pins={false} zoom={show.view === 'interior' ? zoom * 0.8 : zoom} inset={place} /></div>
    <section className="track__me">
      <h1>Casa ta</h1>
      <p><span className="num">{n}</span>din {say(total, 'lecție', 'lecții')}{minutes > 0 && `, ${say(minutes, 'minut învățat', 'minute învățate')}`}</p>
    </section>
    <ol className="mods" aria-label="Module">{MODULES.map((x, k) => {
      const { free, closed } = moduleRows(x.id, done, at), ok = free.every(l => done[l.id]), whole = moduleDone(x.id, done), on = x.id === open, l = free[0]
      if (on && wide) return <li key={x.id} className="is-open">{card}</li>
      // lângă margine, previzualizarea ar sta peste cardul deschis
      const tip = wide && !(open && ((k === 0 && i === 1) || (k === 9 && i === 8)))
      return <li key={x.id}><button id={`modul-${x.id}`} className="mod glass lit" aria-pressed={wide ? undefined : on} aria-expanded={wide ? false : undefined} aria-label={`${k + 1}, ${x.title}${whole ? ', toate lecțiile făcute' : ok ? ', lecția gratuită făcută' : free.some(f => at[f.id]) ? ', lecția gratuită începută' : ''}`} onPointerMove={e => tilt(e)} onPointerLeave={untilt} onClick={e => { if (!on) press(e); if (wide) moved.current = 'modul'; setOpen(on && all ? null : x.id) }}>
        <span className="mod__n num">{k + 1}</span>
        {whole ? <span className="mod__ok"><Check size={13} weight="bold" /></span> : x.id === next?.module.id && <span className="mod__here" />}
        <span className="mod__t">{SHORT[x.id] ?? x.title}</span>
        <Bar lessons={[...free, ...closed]} done={done} at={at} />
      </button>{tip && <div className={`mod__tip glass ${(open ? k > i && k < 9 : k < 5) || k === 0 ? '' : 'mod__tip--end'}`} aria-hidden><small>Lecția 1</small><b>{l.title}</b><small>{done[l.id] ? 'Făcută' : at[l.id] ? `Pasul ${at[l.id] + 1} din ${l.steps.length}` : size(l)}</small></div>}</li>
    })}</ol>
    {open ? !wide && <aside className="side">{card}</aside> : <aside className="side side--end glass" aria-label="Toate lecțiile gratuite sunt făcute">
      <div className="side__end warm"><h2>Casa e gata, până la ultimul fotoliu.</h2></div>
      <div className="side__acts">
        <p>Ai făcut toate lecțiile gratuite. Alege un modul de jos și vezi partea lui din casă.</p>
        {next && <LinkButton kind="soft" href={href('lectie', next.id)}>Continuă lecția începută<Play size={16} weight="fill" /></LinkButton>}
        <LinkButton href={href('casa')}>Plimbă-te prin casă<ArrowRight size={18} /></LinkButton>
        {!paid && <p className="mute">{PLATA ? `Încă ${say(PAID.length, 'lecție', 'lecții')} în varianta completă.` : `Alte ${say(PAID.length, 'lecție', 'lecții')} vin în curând.`} <a href={href('preturi')}>Vezi prețurile</a></p>}
      </div>
    </aside>}
    <div className="track__prog"><Progres /></div>
  </main>
}
