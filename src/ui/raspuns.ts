import { useEffect, useLayoutEffect, useMemo, useRef, useState, type HTMLAttributes, type PointerEvent as ReactPointerEvent } from 'react'
import type { Step } from '../content/types.ts'
import { calm } from '../lib/motion.ts'

/** Cum se răspunde la fiecare fel de exercițiu, fără aspect. Lecția (Exercise.tsx) și recapitularea (pages/Intrebare.tsx) arată diferit, dar judecă la fel. */
export type Ex<T extends Step['type']> = Extract<Step, { type: T }>
export type ExerciseStep = Ex<'choice' | 'order' | 'match' | 'estimate' | 'scenario'>
type Told = (ok: boolean) => void

export const CHECK = 'Verifică', YES = 'Corect.', NO = 'Nu chiar.'
export const RESULT = { bun: 'Alegere bună', merge: 'Merge, cu un preț', gresit: 'Te costă mai târziu' }

/** Amestec stabil: aceeași întrebare pornește mereu la fel, dar niciodată gata rezolvată. */
function shuffle<T>(a: T[], seed: string): T[] {
  let h = 7; for (const c of seed) h = (h * 31 + c.charCodeAt(0)) >>> 0
  const o = a.map((_, i) => i)
  for (let i = o.length - 1; i > 0; i--) { h = (h * 1103515245 + 12345) >>> 0; const j = (h >>> 8) % (i + 1); [o[i], o[j]] = [o[j], o[i]] }
  if (o.every((v, i) => v === i)) o.push(o.shift()!)
  return o.map(i => a[i])
}

export function useChoice(step: Ex<'choice'>, onResult: Told) {
  const [pick, setPick] = useState(-1), [shown, setShown] = useState(false), opts = useMemo(() => shuffle(step.options, step.question), [step])
  useEffect(() => { const f = (e: KeyboardEvent) => { const n = +e.key - 1; if (!shown && opts[n]) setPick(n) }; addEventListener('keydown', f); return () => removeEventListener('keydown', f) }, [shown, opts])
  const ok = !!opts[pick]?.correct
  return { opts, pick, setPick, shown, ok, title: ok ? YES : NO, check: () => { setShown(true); onResult(ok) } }
}

export function useScenario(step: Ex<'scenario'>, onResult: Told) {
  const [first, setFirst] = useState(-1), [open, setOpen] = useState<number[]>([]), opts = useMemo(() => shuffle(step.options, step.question + step.situation), [step])
  /** contează prima alegere; celelalte se pot deschide doar ca să vezi ce urmează */
  const choose = (i: number) => { if (first < 0) { setFirst(i); onResult(opts[i].result !== 'gresit') } setOpen([...open, i]) }
  return { opts, first, open, choose }
}

export function useOrder(step: Ex<'order'>, onResult: Told) {
  const [items, setItems] = useState(() => shuffle(step.items, step.question)), [shown, setShown] = useState(false), [drag, setDrag] = useState<string | null>(null)
  const list = useRef<HTMLOListElement>(null), [first, setFirst] = useState<string[] | null>(null)
  const move = (from: number, to: number) => setItems(a => { if (to < 0 || to >= a.length || from === to) return a; const b = [...a], [x] = b.splice(from, 1); b.splice(to, 0, x); return b })
  const over = (y: number) => { if (!drag || !list.current) return; const rows = [...list.current.children].map(r => r.getBoundingClientRect()), to = rows.findIndex(r => y < r.bottom); const from = items.indexOf(drag), t = to < 0 ? items.length - 1 : to
    // schimbă locul abia după jumătatea rândului, altfel rândurile de înălțimi diferite pâlpâie
    if (t !== from && (t > from ? y > rows[t].top + rows[t].height / 2 : y < rows[t].top + rows[t].height / 2)) move(from, t) }
  const ok = (first ?? items).every((x, i) => x === step.items[i])
  return {
    items, move, shown, drag, ok, title: ok ? YES : 'Asta e ordinea.', /** locul pe care l-ai ales tu */ was: (x: string) => first?.indexOf(x),
    list: { ref: list, onPointerMove: (e: ReactPointerEvent) => over(e.clientY), onPointerUp: () => setDrag(null), onPointerCancel: () => setDrag(null) },
    grab: (x: string) => (e: ReactPointerEvent) => { if (shown || (e.target as HTMLElement).closest('button')) return; list.current?.setPointerCapture(e.pointerId); setDrag(x) },
    check: () => { onResult(items.every((x, i) => x === step.items[i])); setFirst(items); setShown(true); setItems(step.items) },
  }
}

/** Potrivire prin tragere. Un clic pe un răspuns îl pune în primul loc liber; un clic pe unul așezat îl trimite înapoi. Locurile se marchează cu `data-drop`. */
export function useMatch(step: Ex<'match'>, onResult: Told) {
  // variantele se urmăresc după poziție: două pot avea același text, iar atunci oricare e bună
  const n = step.pairs.length, right = useMemo(() => shuffle(step.pairs.map((p, id) => ({ id, text: p.right })), step.question), [step])
  const [got, setGot] = useState<(number | null)[]>(() => Array(n).fill(null)), [shown, setShown] = useState(false), [held, setHeld] = useState<number | null>(null), [over, setOver] = useState(-1)
  const root = useRef<HTMLDivElement>(null), from = useRef<{ id: number; r: DOMRect } | null>(null), grab = useRef<{ id: number; x: number; y: number; el: HTMLElement; moved: boolean } | null>(null)
  const text = (i: number) => (got[i] === null ? null : step.pairs[got[i]!].right), good = step.pairs.map((p, i) => text(i) === p.right), ok = good.every(Boolean)
  const place = (id: number, to: number, el: HTMLElement) => { from.current = { id, r: el.getBoundingClientRect() }; setGot(g => { const a = g.map(x => (x === id ? null : x)); if (to >= 0) a[to] = id; return a }) }
  // răspunsul alunecă din locul în care a fost lăsat până în locul nou
  useLayoutEffect(() => {
    const f = from.current; from.current = null; if (!f || calm()) return
    const el = root.current?.querySelector<HTMLElement>(`[data-chip="${f.id}"]`); if (!el) return
    const r = el.getBoundingClientRect(); el.animate([{ transform: `translate(${f.r.left - r.left}px, ${f.r.top - r.top}px)`, zIndex: 5 }, { transform: 'none', zIndex: 5 }], { duration: 460, easing: 'cubic-bezier(.2, .9, .25, 1)' })
  }, [got])
  const hit = (x: number, y: number) => [...root.current!.querySelectorAll('[data-drop]')].findIndex(d => { const r = d.getBoundingClientRect(); return x > r.left - 6 && x < r.right + 6 && y > r.top - 12 && y < r.bottom + 12 })
  const end = (e: ReactPointerEvent, drop: boolean) => {
    const g = grab.current; if (!g) return; grab.current = null
    const to = drop && g.moved ? hit(e.clientX, e.clientY) : -1
    if (g.moved) place(g.id, drop ? to : got.indexOf(g.id), g.el)
    g.el.style.transform = ''; setHeld(null); setOver(-1)
    if (g.moved) g.el.dataset.moved = '1'
  }
  const chip = (id: number): HTMLAttributes<HTMLButtonElement> & { 'data-chip': number } => ({
    'data-chip': id,
    onPointerDown: e => { if (e.button) return; delete e.currentTarget.dataset.moved; grab.current = { id, x: e.clientX, y: e.clientY, el: e.currentTarget, moved: false }; e.currentTarget.setPointerCapture(e.pointerId) },
    onPointerMove: e => { const g = grab.current; if (!g) return; const dx = e.clientX - g.x, dy = e.clientY - g.y; if (!g.moved && Math.hypot(dx, dy) < 5) return; if (!g.moved) { g.moved = true; setHeld(id) } g.el.style.transform = `translate(${dx}px, ${dy}px) rotate(${Math.max(-4, Math.min(4, dx / 60))}deg) scale(1.05)`; setOver(hit(e.clientX, e.clientY)) },
    onPointerUp: e => end(e, true), onPointerCancel: e => end(e, false),
    onClick: e => { if (e.currentTarget.dataset.moved) { delete e.currentTarget.dataset.moved; return } const at = got.indexOf(id); place(id, at >= 0 ? -1 : got.indexOf(null), e.currentTarget) },
  })
  return { n, right, got, shown, held, over, root, text, good, ok, chip, title: ok ? YES : `${good.filter(Boolean).length} din ${n} corecte.`, check: () => { setShown(true); onResult(ok) } }
}

export function useEstimate(step: Ex<'estimate'>, onResult: Told) {
  const { min, max } = step, dec = step.step % 1 ? String(step.step).split('.')[1].length : 0
  const mid = min + Math.round((max - min) / 2 / step.step) * step.step, [v, setV] = useState(+mid.toFixed(dec)), [shown, setShown] = useState(false)
  const ok = Math.abs(v - step.answer) <= step.tolerance + 1e-9, pc = (x: number) => Math.min(100, Math.max(0, ((x - min) / (max - min)) * 100))
  const adec = step.answer % 1 ? Math.max(dec, String(step.answer).split('.')[1].length) : dec
  return {
    v, setV, shown, ok, dec, adec, low: v < step.answer, title: ok ? 'Aproape la fix.' : v < step.answer ? 'E mai mult.' : 'E mai puțin.', check: () => { setShown(true); onResult(ok) },
    /** locurile de pe linie: marginile acceptate, estimarea ta, răspunsul */
    line: { '--a': `${pc(step.answer - step.tolerance)}%`, '--b': `${pc(step.answer + step.tolerance)}%`, '--v': `${pc(v)}%`, '--x': `${pc(step.answer)}%` },
  }
}
