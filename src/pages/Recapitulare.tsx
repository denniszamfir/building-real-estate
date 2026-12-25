import { useState } from 'react'
import { isExercise, lessonById } from '../content/index.ts'
import { href } from '../lib/router.ts'
import { dueCards, useStore } from '../lib/store.ts'
import { Exercise, type ExerciseStep } from '../ui/Exercise.tsx'
import { Button, LinkButton } from '../ui/kit.tsx'
import './lectii.css'

const find = (key: string) => { const [id, k] = key.split('#'), lesson = lessonById(id), step = lesson?.steps[+k]; return lesson && step && isExercise(step) ? { key, lesson, step: step as ExerciseStep } : null }
const MAX = 12

export default function Recapitulare() {
  const { cards, answer } = useStore()
  const draw = () => dueCards(useStore.getState().cards).map(find).filter(c => c !== null).slice(0, MAX)
  const [deck, setDeck] = useState(draw), [i, setI] = useState(0), [good, setGood] = useState(0)
  const c = deck[i], left = dueCards(cards).filter(find).length
  if (c) return <main className="page recap">
    <p className="recap__meta"><span className="num">{i + 1} din {deck.length}</span><span className="mute">Din lecția <a href={href('lectie', c.lesson.id)}>{c.lesson.title}</a></span></p>
    <Exercise key={c.key} step={c.step} onResult={ok => { answer(c.key, ok); if (ok) setGood(g => g + 1) }} onNext={() => setI(i + 1)} nextLabel={i + 1 < deck.length ? 'Următorul' : 'Gata'} />
  </main>
  const soon = Object.values(cards).map(x => x.due).sort((a, b) => a - b)[0], day = soon && new Date(soon).toLocaleDateString('ro-RO', { weekday: 'long', day: 'numeric', month: 'long' })
  return <main className="page"><div className="wrap"><div className="empty">
    {deck.length ? <><h1>{good} din {deck.length} corecte</h1><p>Ce ai știut revine tot mai rar: după 3, 7, 16 și 35 de zile. Ce ai greșit revine mâine.</p>{left ? <Button onClick={() => { setDeck(draw()); setI(0); setGood(0) }}>Mai repetă {left}</Button> : <LinkButton href={href('lectii')}>Înapoi la lecții</LinkButton>}</>
      : soon ? <><h1>Nimic de repetat azi</h1><p>Următoarele exerciții revin {day}. Până atunci poți face o lecție nouă.</p><LinkButton href={href('lectii')}>Vezi lecțiile</LinkButton></>
        : <><h1>Aici repeți ce ai învățat</h1><p>Exercițiile din lecții revin aici după o zi, apoi tot mai rar. Fă prima lecție ca să ai ce repeta.</p><LinkButton href={href('lectii')}>Vezi lecțiile</LinkButton></>}
  </div></div></main>
}
