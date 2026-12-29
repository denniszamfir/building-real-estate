import { createContext, Fragment, useContext, useEffect, useId, useRef, type MouseEvent, type PointerEvent, type ReactNode } from 'react'
import type { Explained, Marks } from '../lib/termeni.ts'
import './terms.css'

/** Termenii de explicat în pasul curent. În afara lecțiilor lipsește, iar textele rămân simple. */
export const TermsCtx = createContext<{ inline: Marks['inline']; chips: (extra: string[]) => Explained[] } | null>(null)

const W = 340
/** Un termen subliniat; la hover arată definiția din dicționar, sub el. Un clic o ține deschisă, iar Esc sau un clic în altă parte o închide. */
function Term({ term, def, children }: Explained & { children: ReactNode }) {
  const id = useId(), pinned = useRef(false), btn = useRef<HTMLButtonElement>(null), card = useRef<HTMLSpanElement>(null)
  // definiția stă lipită de termen: dacă pagina se derulează, se închide
  useEffect(() => { const f = () => { if (card.current?.matches(':popover-open')) card.current.hidePopover() }; addEventListener('scroll', f, true); addEventListener('resize', f); return () => { removeEventListener('scroll', f, true); removeEventListener('resize', f) } }, [])
  const place = () => {
    const r = btn.current!.getBoundingClientRect(), s = card.current!.style, tall = 60 + Math.ceil(def.length / 40) * 23, up = r.bottom + 8 + tall > innerHeight - 8
    s.left = `${Math.max(16, Math.min(r.left - 16, innerWidth - W - 16))}px`; s.top = up ? 'auto' : `${r.bottom + 8}px`; s.bottom = up ? `${innerHeight - r.top + 8}px` : 'auto'
  }
  const peek = {
    onPointerEnter: (e: PointerEvent) => { if (e.pointerType === 'mouse' && !card.current!.matches(':popover-open')) card.current!.showPopover() },
    onPointerLeave: () => { if (!pinned.current && card.current!.matches(':popover-open')) card.current!.hidePopover() },
    onClick: (e: MouseEvent) => { if (e.detail && !pinned.current && card.current!.matches(':popover-open')) { e.preventDefault(); pinned.current = true } },
  }
  return <><button ref={btn} type="button" className="term" popoverTarget={id} {...peek}>{children}</button><span ref={card} id={id} popover="auto" className="term__card" style={{ width: W }} onBeforeToggle={e => { if (e.newState === 'open') place(); else pinned.current = false }}><strong>{term}</strong>{def}</span></>
}

/** Taie textul în bucăți și pune termenii la locul lor. `from` e poziția bucății în textul întreg. */
export function mark(t: string, from: number, hits: NonNullable<ReturnType<Marks['inline']['get']>>): ReactNode {
  const out: ReactNode[] = []; let at = 0
  for (const h of hits) {
    const a = h.start - from, b = h.end - from
    if (a < at || b > t.length) continue
    out.push(<Fragment key={a}>{t.slice(at, a)}<Term term={h.term} def={h.def}>{t.slice(a, b)}</Term></Fragment>); at = b
  }
  return <>{out}{t.slice(at)}</>
}

/** Termenii din răspunsuri: răspunsurile sunt butoane, deci explicațiile lor stau dedesubt. `extra` sunt textele apărute după răspuns. */
export function Words({ extra = [] }: { extra?: string[] }) {
  const list = useContext(TermsCtx)?.chips(extra) ?? []
  return list.length ? <p className="words"><span className="mute">Ce înseamnă:</span>{list.map(x => <span key={x.term}><Term {...x}>{x.term}</Term></span>)}</p> : null
}
