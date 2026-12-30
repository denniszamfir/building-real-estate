import { CaretDown, Check, LockSimple, Play } from '@phosphor-icons/react'
import { useState } from 'react'
import { MODULES } from '../content/index.ts'
import type { ModuleId } from '../content/types.ts'
import HouseScene from '../house/HouseScene.tsx'
import { stage } from '../house/view.ts'
import { count, moduleRows, nextLesson } from '../lib/drum.ts'
import { href } from '../lib/router.ts'
import { dueCards, useStore } from '../lib/store.ts'
import { Big, LinkButton } from '../ui/kit.tsx'
import { Progres } from '../ui/Progres.tsx'
import './lectii.css'

/** `#lectii-verificare` deschide lecțiile închise, doar în fila de browser în care l-ai scris. */
function checking(asked?: boolean) { try { if (asked) sessionStorage.setItem('verificare', '1'); return !!sessionStorage.getItem('verificare') } catch { return !!asked } }

export default function Lectii({ check }: { check?: boolean }) {
  const { params, done, at, cards } = useStore(), { n, total } = count(done), due = dueCards(cards).length
  const next = nextLesson(done, at), st = stage(params, n, total), peek = checking(check)
  const [open, setOpen] = useState<ModuleId | null>(next?.module.id ?? 'teren')
  return <main className="track">
    <div className="track__scene"><HouseScene params={params} upTo={st.phase.layer} view="exterior" pins={false} zoom={0.82} inset={{ left: 0, right: 640, top: 110, bottom: 190 }} /></div>
    <section className="track__me">
      <h1>Casa ta</h1>
      <p>{!n ? 'Acum e doar un teren cu sfori. Crește pe măsură ce înveți.' : st.left ? `A ajuns la etapa „${st.phase.name}”. Mai ${st.left === 1 ? 'e o lecție' : `sunt ${st.left} lecții`} până la „${st.next.name}”.` : 'E gata, până la ultimul fotoliu.'}</p>
      <Progres />
    </section>
    <section className="track__next glass panel">
      <Big value={n} unit={`din ${total} lecții`} />
      {next && <div><h2>{next.title}</h2><p className="small mute">{next.module.title}, {next.minutes} minute</p></div>}
      <div className="track__acts">{next && <LinkButton kind="sun" href={href('lectie', next.id)}><Play size={16} weight="fill" />{at[next.id] ? 'Continuă' : n ? 'Următoarea lecție' : 'Prima lecție'}</LinkButton>}{!!due && <LinkButton kind="soft" href={href('recapitulare')}>Repetă {due}</LinkButton>}</div>
    </section>
    <ol className="track__list">{peek && <li className="small track__check">Verifici lecțiile închise. Doar tu le vezi deschise, în fila asta, și nu se salvează la progres.</li>}{MODULES.map((m, i) => {
      const { free, closed, old } = moduleRows(m.id, done, at), mine = [...free, ...old.filter(l => done[l.id])], k = mine.filter(l => done[l.id]).length, on = open === m.id
      const row = (l: (typeof free)[number]) => <li key={l.id}><a href={href('lectie', l.id)} className={l.id === next?.id ? 'is-next' : ''}><span className={`mod__dot ${done[l.id] ? 'is-on' : ''}`}>{done[l.id] ? <Check size={14} weight="bold" aria-label="Făcută" /> : l.id === next?.id ? <Play size={12} weight="fill" /> : null}</span><span>{l.title}</span><span className="small mute num">{at[l.id] ? `pasul ${at[l.id] + 1}` : `${l.minutes} min`}</span></a></li>
      return <li key={m.id} className={`mod ${on ? 'is-open' : ''}`}>
        <button className="mod__head" aria-expanded={on} onClick={() => setOpen(on ? null : m.id)}>
          <span className="mod__n num">{i + 1}</span><span className="mod__title">{m.title}</span>
          <span className="mod__bar" role="img" aria-label={`${k} din ${mine.length} ${mine.length === 1 ? 'lecție făcută' : 'lecții făcute'}`}>{mine.map(l => <i key={l.id} className={done[l.id] ? 'is-on' : ''} />)}</span><CaretDown size={18} />
        </button>
        {on && <div className="mod__body"><p>{m.summary}</p><ul>
          {free.map(row)}
          {closed.map(l => { const inside = <><span className="mod__dot"><LockSimple size={14} /></span><span>{l.title}</span><span className="small">În curând</span></>; return <li key={l.id}>{peek && l.steps.length ? <a href={href('lectie', l.id)}>{inside}</a> : <div className="is-shut">{inside}</div>}</li> })}
        </ul>{!!old.length && <><h3>Aprofundare</h3><ul>{old.map(row)}</ul></>}</div>}
      </li>
    })}</ol>
  </main>
}
