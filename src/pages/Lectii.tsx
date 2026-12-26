import { CaretDown, Check, Play } from '@phosphor-icons/react'
import { useState } from 'react'
import { LESSONS, MODULES } from '../content/index.ts'
import type { ModuleId } from '../content/types.ts'
import HouseScene from '../house/HouseScene.tsx'
import { stage } from '../house/view.ts'
import { href } from '../lib/router.ts'
import { dueCards, useStore } from '../lib/store.ts'
import { Big, LinkButton } from '../ui/kit.tsx'
import { Progres } from '../ui/Progres.tsx'
import './lectii.css'

export default function Lectii() {
  const { params, done, at, cards } = useStore(), n = LESSONS.filter(l => done[l.id]).length, due = dueCards(cards).length
  const next = LESSONS.find(l => at[l.id] && !done[l.id]) ?? LESSONS.find(l => !done[l.id]), st = stage(params, n, LESSONS.length)
  const [open, setOpen] = useState<ModuleId | null>(next?.module.id ?? 'teren')
  return <main className="track">
    <div className="track__scene"><HouseScene params={params} upTo={st.phase.layer} view="exterior" pins={false} zoom={0.82} inset={{ left: 0, right: 640, top: 110, bottom: 190 }} /></div>
    <section className="track__me">
      <h1>Casa ta</h1>
      <p>{!n ? 'Acum e doar un teren cu sfori. Crește pe măsură ce înveți.' : st.left ? `A ajuns la etapa „${st.phase.name}”. Mai ${st.left === 1 ? 'e o lecție' : `sunt ${st.left} lecții`} până la „${st.next.name}”.` : 'E gata, până la ultimul fotoliu.'}</p>
      <Progres />
    </section>
    <section className="track__next glass panel">
      <Big value={n} unit={`din ${LESSONS.length} lecții`} />
      {next && <div><h2>{next.title}</h2><p className="small mute">{next.module.title}, {next.minutes} minute</p></div>}
      <div className="track__acts">{next && <LinkButton kind="sun" href={href('lectie', next.id)}><Play size={16} weight="fill" />{at[next.id] ? 'Continuă' : n ? 'Următoarea lecție' : 'Prima lecție'}</LinkButton>}{!!due && <LinkButton kind="soft" href={href('recapitulare')}>Repetă {due}</LinkButton>}</div>
    </section>
    <ol className="track__list">{MODULES.map((m, i) => {
      const k = m.lessons.filter(l => done[l.id]).length, on = open === m.id
      return <li key={m.id} className={`mod ${on ? 'is-open' : ''}`}>
        <button className="mod__head" aria-expanded={on} onClick={() => setOpen(on ? null : m.id)}>
          <span className="mod__n num">{i + 1}</span><span className="mod__title">{m.title}</span>
          <span className="mod__bar" role="img" aria-label={`${k} din ${m.lessons.length} lecții făcute`}>{m.lessons.map(l => <i key={l.id} className={done[l.id] ? 'is-on' : ''} />)}</span><CaretDown size={18} />
        </button>
        {on && <div className="mod__body"><p>{m.summary}</p><ul>{m.lessons.map(l => <li key={l.id}><a href={href('lectie', l.id)} className={l.id === next?.id ? 'is-next' : ''}><span className={`mod__dot ${done[l.id] ? 'is-on' : ''}`}>{done[l.id] ? <Check size={14} weight="bold" aria-label="Făcută" /> : l.id === next?.id ? <Play size={12} weight="fill" /> : null}</span><span>{l.title}</span><span className="small mute num">{at[l.id] ? `pasul ${at[l.id] + 1}` : `${l.minutes} min`}</span></a></li>)}</ul></div>}
      </li>
    })}</ol>
  </main>
}
