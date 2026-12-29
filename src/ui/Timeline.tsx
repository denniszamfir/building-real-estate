import { BookOpen, Cube, Flask, ListNumbers, MagnifyingGlass, Notepad, PuzzlePiece, Signpost, SlidersHorizontal, type Icon } from '@phosphor-icons/react'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { calm } from '../lib/motion.ts'
import type { Step } from '../content/types.ts'
import './timeline.css'

const KIND: Record<Step['type'], [Icon, string]> = {
  text: [BookOpen, 'Explicație'], facts: [Notepad, 'Pe scurt'], house: [Cube, 'Casa 3D'], lab: [Flask, 'Laborator'],
  choice: [MagnifyingGlass, 'Întrebare'], scenario: [Signpost, 'Decizie'], order: [ListNumbers, 'Pune în ordine'], match: [PuzzlePiece, 'Potrivește'], estimate: [SlidersHorizontal, 'Estimare'],
}
const W = 310
const titleOf = (s: Step) => ('title' in s ? s.title : s.question)
/** Numele scurt al unui pas, pentru „Continuă”: titlul lui sau, dacă e prea lung ca să încapă, felul pasului. */
export const nameOf = (s: Step) => { const t = titleOf(s).replaceAll('**', ''); return t.length > 48 ? KIND[s.type][1] : t }

/** Pașii lecției, ca un șir de capsule. Sub cursor cresc și arată ce e la pasul acela; se poate sări doar la cei deja deschiși. */
export function Timeline({ steps, at, seen, onGo }: { steps: Step[]; at: number; seen: number; onGo: (i: number) => void }) {
  const list = useRef<HTMLOListElement>(null), lens = useRef<HTMLDivElement>(null), [over, setOver] = useState(-1), n = steps.length
  // valul are poziție (x) și înălțime (a); amândouă merg spre țintă la fiecare cadru, deci nu depind de cât de des vine cursorul
  const w = useRef({ x: 0, tx: 0, a: 0, ta: 0, raf: 0, last: 0 }).current
  const paint = () => {
    const c = list.current!.offsetWidth / n;
    [...list.current!.children].forEach((li, i) => { const d = (w.x - (i + .5) * c) / c; (li as HTMLElement).style.setProperty('--k', (w.a * Math.exp(-d * d * .8)).toFixed(4)) })
    lens.current!.style.setProperty('--x', `${Math.max(0, Math.min(n * c - W, w.x - W / 2)).toFixed(2)}px`)
  }
  const run = (t: number) => {
    const dt = Math.min(40, w.last ? t - w.last : 16); w.last = t
    w.x += (w.tx - w.x) * (1 - Math.exp(-dt / 85)); w.a += (w.ta - w.a) * (1 - Math.exp(-dt / 120))
    const still = Math.abs(w.tx - w.x) < .1 && Math.abs(w.ta - w.a) < .002
    if (still) { w.x = w.tx; w.a = w.ta; w.last = 0 }
    if (list.current) paint(); w.raf = still ? 0 : requestAnimationFrame(run)
  }
  const wake = () => { if (calm()) { w.x = w.tx; w.a = w.ta; paint() } else w.raf ||= requestAnimationFrame(run) }
  const show = (i: number, x: number) => { w.tx = x; if (w.a < .02) w.x = x; w.ta = 1; wake(); setOver(i) }, hide = () => { w.ta = 0; wake(); setOver(-1) }
  useLayoutEffect(paint, [n]); useEffect(() => () => { cancelAnimationFrame(w.raf); w.raf = 0 }, [])
  // la ieșire eticheta se stinge cu textul ei, nu goală
  const last = useRef(0); if (over >= 0) last.current = over
  const s = steps[last.current] ?? steps[0], k = last.current
  return <nav className="tl" aria-label="Pașii lecției"
    onPointerMove={e => { const r = list.current!.getBoundingClientRect(), x = Math.max(0, Math.min(r.width - 1, e.clientX - r.left)); show(Math.floor(x / r.width * n), x) }} onPointerLeave={hide}>
    <ol ref={list}>{steps.map((x, i) => {
      const Mark = KIND[x.type][0]
      return <li key={i} className={i < at ? 'is-past' : i === at ? 'is-now' : ''}><button aria-label={`Pasul ${i + 1}: ${titleOf(x)}`} aria-current={i === at ? 'step' : undefined} aria-disabled={i > seen}
        onClick={() => i <= seen && onGo(i)} onFocus={e => { if (e.target.matches(':focus-visible')) show(i, (i + .5) * list.current!.offsetWidth / n) }} onBlur={hide}><span className="tl__cap"><Mark size={19} weight="fill" /></span></button></li>
    })}</ol>
    <div ref={lens} className={`tl__lens glass ${over >= 0 ? 'is-on' : ''}`} style={{ width: W }} aria-hidden>
      <span className="tl__n num">{k + 1}</span><b>{titleOf(s)}</b><span className="xs mute">{KIND[s.type][1]}{k > seen ? ', încă închis' : k === at ? ', ești aici' : ''}</span>
    </div>
  </nav>
}
