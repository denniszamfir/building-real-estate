import { ArrowRight, Check, LockSimple, Play, X } from '@phosphor-icons/react'
import { useEffect, useState } from 'react'
import { isExercise, MODULES, PAID } from '../content/index.ts'
import type { ModuleId } from '../content/types.ts'
import HouseScene from '../house/HouseScene.tsx'
import { MODULE_VIEW, stage } from '../house/view.ts'
import { count, FREE, learned, moduleDone, moduleRows, nextLesson } from '../lib/drum.ts'
import { href } from '../lib/router.ts'
import { dueCards, useStore } from '../lib/store.ts'
import { IconButton, LinkButton } from '../ui/kit.tsx'
import { press, tilt, track, untilt } from '../ui/light.ts'
import { Progres } from '../ui/Progres.tsx'
import { count as say } from './materiale/text.ts'
import './lectii.css'

/** `#lectii-verificare` deschide lecțiile închise, doar în fila de browser în care l-ai scris. */
function checking(asked?: boolean) { try { if (asked) sessionStorage.setItem('verificare', '1'); return !!sessionStorage.getItem('verificare') } catch { return !!asked } }

/** Locul casei între panouri, pe mărimi de ecran. Prima care se potrivește; aceleași praguri ca în lectii.css. */
const ROOMS = [
  { q: '(min-width: 1240px) and (max-height: 699px)', zoom: 0.95, inset: { left: 150, right: 420, top: 84, bottom: 170 } },
  { q: '(min-width: 1240px)', zoom: 0.86, inset: { left: 40, right: 420, top: 90, bottom: 230 } },
  { q: '(orientation: portrait)', zoom: 0.96, inset: { left: 28, right: 28, top: 170, bottom: 500 } },
  { q: 'all', zoom: 0.84, inset: { left: 28, right: 380, top: 160, bottom: 180 } },
]
const room = () => ROOMS.findIndex(r => matchMedia(r.q).matches)
function useRoom() {
  const [i, set] = useState(room)
  useEffect(() => { const f = () => set(room()); addEventListener('resize', f); return () => removeEventListener('resize', f) }, [])
  return ROOMS[i]
}
/** Titlurile prea lungi pentru un card. */
const SHORT: Partial<Record<ModuleId, string>> = { teren: 'Teren, acte, bani', incalzire: 'Încălzire și aer' }

/** Verde la lecția terminată, portocaliu la cea începută, gri la restul. */
const tone = (id: string, done: Record<string, number>, at: Record<string, number>) => done[id] ? 'is-done' : at[id] ? 'is-begun' : ''

export default function Lectii({ check, onDark }: { check?: boolean; onDark: (dark: boolean) => void }) {
  const { params, done, at, cards } = useStore(), { n, total } = count(done), due = dueCards(cards).length, facts = learned(done)
  const next = nextLesson(done, at), all = FREE.every(l => done[l.id]), st = stage(params, n, total), peek = checking(check), { zoom, inset } = useRoom()
  const [open, setOpen] = useState<ModuleId | null>(all ? null : next?.module.id ?? null)
  const i = MODULES.findIndex(m => m.id === open), m = MODULES[i], rows = m && moduleRows(m.id, done, at), learnt = !!rows && rows.free.every(l => done[l.id])
  // un modul terminat arată partea lui din casă; altfel casa e la etapa la care ai ajuns
  const show = (learnt && MODULE_VIEW[m.id]) || { upTo: st.phase.layer, view: 'exterior' as const, focus: undefined }, dark = show.view === 'raze'
  useEffect(() => { onDark(dark) }, [dark, onDark])

  return <main className="track">
    <div className="track__scene"><HouseScene params={params} upTo={show.upTo} view={show.view} focus={show.focus} pins={false} zoom={show.view === 'interior' ? zoom * 0.8 : zoom} inset={inset} /></div>
    <section className="track__me">
      <h1>Casa ta</h1>
      <dl className="track__facts num">
        <div><dt>lecții</dt><dd>{n}<small>din {total}</small></dd></div>
        <div><dt>exerciții</dt><dd>{facts.exercises}<small>din {facts.all}</small></dd></div>
        <div><dt>de învățat</dt><dd>{facts.minutes}<small>min</small></dd></div>
      </dl>
    </section>
    <ol className="mods" aria-label="Module">{MODULES.map((x, k) => {
      const { free, closed } = moduleRows(x.id, done, at), ok = free.every(l => done[l.id]), whole = moduleDone(x.id, done), on = x.id === open
      return <li key={x.id}><button className="mod glass lit" aria-pressed={on} aria-label={`${k + 1}, ${x.title}${whole ? ', toate lecțiile făcute' : ok ? ', lecția gratuită făcută' : free.some(l => at[l.id]) ? ', lecția gratuită începută' : ''}`} onPointerMove={e => tilt(e, 8)} onPointerLeave={untilt} onClick={e => { if (!on) press(e); setOpen(on && all ? null : x.id) }}>
        <span className="mod__n num">{k + 1}</span>
        {whole ? <span className="mod__dot is-done"><Check size={14} weight="bold" /></span> : x.id === next?.module.id ? <span className="mod__dot is-next"><Play size={12} weight="fill" /></span> : <span className="mod__dot is-go"><ArrowRight size={13} weight="bold" /></span>}
        <span className="mod__t">{SHORT[x.id] ?? x.title}</span>
        <span className="mod__bar">{[...free, ...closed].map(l => <i key={l.id} className={tone(l.id, done, at)} />)}</span>
      </button></li>
    })}</ol>
    <aside className="side glass" aria-label={m ? m.title : 'Toate lecțiile gratuite sunt făcute'}>{m && rows ? <div className="side__two">
      <div className="side__one">
        <div className="side__intro"><div className="side__head"><span className="num">{i + 1}</span><h2>{m.title}</h2>{all && <IconButton label="Înapoi la toată casa" onClick={() => setOpen(null)}><X size={18} /></IconButton>}</div><p>{m.summary}</p></div>
        {rows.free.map(l => <div key={l.id} className="side__cell"><a href={href('lectie', l.id)} className={`side__go lit ${done[l.id] ? '' : 'warm'}`} onPointerMove={e => tilt(e, 4)} onPointerLeave={untilt}>
          <span><b>{l.title}</b><small>{done[l.id] ? <><em>Făcută.</em> O poți relua oricând.</> : at[l.id] ? `Ai rămas la pasul ${at[l.id] + 1} din ${l.steps.length}` : `${say(l.minutes, 'minut', 'minute')}, ${say(l.steps.filter(isExercise).length, 'exercițiu', 'exerciții')}`}</small></span>
          <i><ArrowRight size={17} /></i>
        </a></div>)}
      </div>
      <div className="side__soon">
        {!!rows.closed.length && <><h3>În curând</h3><ul>{rows.closed.map(l => <li key={l.id}>{peek && l.steps.length ? <a className="side__row lit" onPointerMove={track} href={href('lectie', l.id)}><LockSimple size={16} />{l.title}</a> : <div className="side__row"><LockSimple size={16} />{l.title}</div>}</li>)}</ul></>}
        {!!rows.old.length && <><h3>Aprofundare</h3><ul>{rows.old.map(l => <li key={l.id}><a className={`side__row lit ${tone(l.id, done, at)}`} onPointerMove={track} href={href('lectie', l.id)}>{done[l.id] ? <Check size={16} weight="bold" aria-label="Făcută" /> : <Play size={14} weight="fill" aria-label="Începută" />}{l.title}</a></li>)}</ul></>}
        {peek && <p className="xs">Verifici lecțiile închise. Doar tu le vezi deschise, în fila asta, și nu se salvează la progres.</p>}
      </div>
    </div> : <div className="side__two">
      <div className="side__end warm"><h2>Casa e gata, până la ultimul fotoliu.</h2></div>
      <div className="side__acts">
        <p>Ai făcut toate lecțiile gratuite. Alege un modul de jos și vezi partea lui din casă.</p>
        {next && <LinkButton kind="soft" href={href('lectie', next.id)}>Continuă lecția începută<Play size={16} weight="fill" /></LinkButton>}
        <LinkButton href={href('casa')}>Plimbă-te prin casă<ArrowRight size={18} /></LinkButton>
        {!!due && <LinkButton kind="soft" href={href('recapitulare')}>Repetă {say(due, 'exercițiu', 'exerciții')}</LinkButton>}
        <p className="mute">Alte {say(PAID.length, 'lecție', 'lecții')} vin în curând.</p>
      </div>
    </div>}</aside>
    <div className="track__prog"><Progres /></div>
  </main>
}
