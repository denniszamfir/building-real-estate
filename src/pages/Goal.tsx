import { Target } from '@phosphor-icons/react'
import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { isExercise } from '../content/index.ts'
import type { Lesson } from '../content/types.ts'
import { calm } from '../lib/motion.ts'
import { Rich } from '../ui/kit.tsx'
import { follow, track } from '../ui/light.ts'
import { PeekButton } from '../ui/Peek.tsx'
import './goal.css'

/** O cifră care crește de la 1. `i` e locul ei în rând: fiecare pornește și ajunge după cea dinainte. */
function Stat({ n, name, i }: { n: number; name: string; i: number }) {
  const wait = 350 + i * 320, [v, setV] = useState(calm() ? n : 1)
  useEffect(() => {
    if (calm()) return
    let id = 0, from = 0
    const f = (t: number) => { from ||= t; const p = Math.min(1, Math.max(0, (t - from - wait) / 1000)); setV(1 + Math.round((n - 1) * (1 - (1 - p) ** 1.9))); if (p < 1) id = requestAnimationFrame(f) }
    id = requestAnimationFrame(f); return () => cancelAnimationFrame(id)
  }, [n, wait])
  // cifra finală, ascunsă, ține locul: rândul nu sare când 9 devine 10
  return <div style={{ '--wait': `${wait - 150}ms` } as CSSProperties}><dt>{name}</dt><dd className="num"><span className="sr">{n}</span><span aria-hidden className="goal__hold">{n}</span><span aria-hidden>{v}</span></dd></div>
}

/** Primul ecran al lecției: doar scopul ei. Ține de pasul 1, deci nu schimbă numărul pașilor. */
export function GoalCard({ lesson, onStart }: { lesson: Lesson; onStart: () => void }) {
  const card = useRef<HTMLDivElement>(null), ex = lesson.steps.filter(isExercise).length
  useEffect(() => follow(card.current!), [])
  return <section className="goal-stage"><div ref={card} className="goal goal--card">
    <h1><Target size={19} />Scopul lecției</h1>
    <p><Rich text={lesson.goal} /></p>
    <div className="goal__end">
      <dl><Stat n={lesson.minutes} name="minute" i={0} /><Stat n={lesson.steps.length} name="pași" i={1} /><Stat n={ex} name={ex === 1 ? 'exercițiu' : 'exerciții'} i={2} /></dl>
      <PeekButton label="Începe" peek={isExercise(lesson.steps[0]) ? 'cu prima întrebare' : 'cu primul pas'} joined onClick={onStart} />
    </div>
  </div></section>
}

/** Același scop, micșorat deasupra primului pas. */
export const GoalLine = ({ lesson }: { lesson: Lesson }) => <div className="goal-row"><div className="goal goal--line" onPointerMove={track}><Target size={19} /><p><span className="sr">Scopul lecției: </span><Rich text={lesson.goal} /></p></div></div>
