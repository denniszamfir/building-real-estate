import { ClipboardText, Cube, Flask, Question, TextAlignLeft, type Icon } from '@phosphor-icons/react'
import { useLayoutEffect, useRef, useState } from 'react'
import type { Step } from '../content/types.ts'
import './timeline.css'

const KIND: Record<Step['type'], [Icon, string]> = {
  text: [TextAlignLeft, 'Explicație'], facts: [ClipboardText, 'Pe scurt'], house: [Cube, 'Casa 3D'], lab: [Flask, 'Laborator'],
  choice: [Question, 'Întrebare'], scenario: [Question, 'Situație'], order: [Question, 'Pune în ordine'], match: [Question, 'Potrivește'], estimate: [Question, 'Estimare'],
}
const W = 310
const titleOf = (s: Step) => ('title' in s ? s.title : s.question)
/** Numele scurt al unui pas, pentru „Continuă”: titlul lui sau, dacă e prea lung ca să încapă, felul pasului. */
export const nameOf = (s: Step) => { const t = titleOf(s).replaceAll('**', ''); return t.length > 48 ? KIND[s.type][1] : t }

/** Pașii lecției, ca un șir de capsule. Sub cursor cresc și arată ce e la pasul acela; se poate sări doar la cei deja deschiși. */
export function Timeline({ steps, at, seen, onGo }: { steps: Step[]; at: number; seen: number; onGo: (i: number) => void }) {
  const list = useRef<HTMLOListElement>(null), lens = useRef<HTMLDivElement>(null), [over, setOver] = useState(-1), n = steps.length
  // mărimea se scrie direct în stil: se schimbă la fiecare mișcare a cursorului
  const wave = (x: number | null) => {
    const w = list.current!.offsetWidth / n;
    [...list.current!.children].forEach((li, i) => { const d = x === null ? 9 : (x - (i + .5) * w) / w; (li as HTMLElement).style.setProperty('--k', Math.exp(-d * d * 1.1).toFixed(3)) })
    if (x !== null) lens.current!.style.setProperty('--x', `${Math.max(0, Math.min(n * w - W, x - W / 2))}px`)
  }
  const show = (i: number, x: number) => { wave(x); setOver(i) }, hide = () => { wave(null); setOver(-1) }
  useLayoutEffect(() => wave(null), [n])
  // la ieșire eticheta se stinge cu textul ei, nu goală
  const last = useRef(0); if (over >= 0) last.current = over
  const s = steps[last.current] ?? steps[0], k = last.current
  return <nav className="tl" aria-label="Pașii lecției"
    onPointerMove={e => { const r = list.current!.getBoundingClientRect(), x = Math.max(0, Math.min(r.width - 1, e.clientX - r.left)); show(Math.floor(x / r.width * n), x) }} onPointerLeave={hide}>
    <ol ref={list}>{steps.map((x, i) => {
      const Mark = KIND[x.type][0]
      return <li key={i} className={i < at ? 'is-past' : i === at ? 'is-now' : ''}><button aria-label={`Pasul ${i + 1}: ${titleOf(x)}`} aria-current={i === at ? 'step' : undefined} aria-disabled={i > seen}
        onClick={() => i <= seen && onGo(i)} onFocus={e => { if (e.target.matches(':focus-visible')) show(i, (i + .5) * list.current!.offsetWidth / n) }} onBlur={hide}><span className="tl__cap"><Mark size={18} /></span></button></li>
    })}</ol>
    <div ref={lens} className={`tl__lens glass ${over >= 0 ? 'is-on' : ''}`} style={{ width: W }} aria-hidden>
      <span className="tl__n num">{k + 1}</span><b>{titleOf(s)}</b><span className="xs mute">{KIND[s.type][1]}{k > seen ? ', încă închis' : k === at ? ', ești aici' : ''}</span>
    </div>
  </nav>
}
