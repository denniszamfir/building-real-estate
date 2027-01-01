import { calm } from '../lib/motion.ts'

/** Cât ține deschiderea, în milisecunde. */
export const LASTS = 560
const EASE = 'cubic-bezier(.32, .72, 0, 1)', ID = 'morph'
const px = (n: number) => `${n}px`
/** Cifra modulului e singurul lucru care rămâne pe card: crește sau scade odată cu el. */
const digit = (el: Element) => el.querySelector<HTMLElement>('[data-digit]')

/** Un rând de carduri în care unul e deschis. Chemi `snapshot` înainte de schimbare și funcția primită după ce s-a desenat noul rând: cardul apăsat crește din locul lui, cel deschis se strânge, iar restul alunecă. Pornește de unde se vede acum, deci merge și apăsat repede de două ori. */
export function snapshot(row: HTMLElement) {
  const was = new Map([...row.children].map(li => {
    const el = li.firstElementChild as HTMLElement, { backgroundColor, borderRadius } = getComputedStyle(el), n = digit(el), lit = +getComputedStyle(el, '::before').opacity > .1
    return [li, { el, lit, x: li.getBoundingClientRect().left, w: el.offsetWidth, h: el.offsetHeight, look: { backgroundColor, borderRadius }, n: n && { size: parseFloat(getComputedStyle(n).fontSize), x: n.offsetLeft, y: n.offsetTop } }]
  }))
  return () => {
    if (calm()) return
    row.querySelectorAll('[data-ghost]').forEach(g => g.remove())
    row.getAnimations({ subtree: true }).forEach(a => a.id === ID && a.cancel())
    // întâi măsurăm tot, apoi pornim: altfel fiecare card ar cere încă o așezare a paginii
    const now = [...row.children].map(li => { const el = li.firstElementChild as HTMLElement, { backgroundColor, borderRadius } = getComputedStyle(el), n = digit(el); return { li, el, x: li.getBoundingClientRect().left, w: el.offsetWidth, h: el.offsetHeight, look: { backgroundColor, borderRadius }, n, nx: n?.offsetLeft ?? 0, ny: n?.offsetTop ?? 0, ns: n ? parseFloat(getComputedStyle(n).fontSize) : 1 } })
    const run = (el: Element, frames: Keyframe[], o: KeyframeAnimationOptions = {}) => el.animate(frames, { id: ID, duration: LASTS, easing: EASE, ...o })
    for (const c of now) {
      const o = was.get(c.li); if (!o) continue
      if (Math.abs(o.x - c.x) > .5) run(c.li, [{ transform: `translateX(${o.x - c.x}px)` }, { transform: 'none' }])
      const swapped = o.el !== c.el
      if (!swapped && Math.abs(o.w - c.w) < 1) continue
      const size = run(c.el, [{ width: px(o.w), height: px(o.h), overflow: 'hidden', ...(swapped && o.look) }, { width: px(c.w), height: px(c.h), overflow: 'hidden', ...(swapped && c.look) }])
      if (!swapped) continue
      // conținutul vechi se stinge peste cel nou, care apare puțin mai târziu
      const ghost = o.el.cloneNode(true) as HTMLElement
      // lumina de pe cardul vechi pleacă odată cu el, nu dintr-odată
      ghost.classList.remove('glass', ...(o.lit ? [] : ['lit', 'glow'])); ghost.dataset.ghost = ''; ghost.inert = true; ghost.ariaHidden = 'true'
      for (const e of [ghost, ...ghost.querySelectorAll('[id]')]) e.removeAttribute('id')
      digit(ghost)?.style.setProperty('visibility', 'hidden')
      Object.assign(ghost.style, { position: 'absolute', inset: '0', width: '100%', height: '100%', background: 'none', boxShadow: 'none', transform: 'none', pointerEvents: 'none' })
      c.el.append(ghost); run(ghost, [{ opacity: 1 }, { opacity: 0 }], { duration: 220, easing: 'ease-out', fill: 'forwards' })
      const done = () => ghost.remove(); size.onfinish = done; size.oncancel = done
      c.el.querySelectorAll('[data-late]').forEach(e => { if (!ghost.contains(e)) run(e, [{ opacity: 0 }, { opacity: 1 }], { duration: 320, delay: 130, easing: 'ease-out', fill: 'backwards' }) })
      if (c.n && o.n) { c.n.style.transformOrigin = '0 0'; run(c.n, [{ transform: `translate(${o.n.x - c.nx}px, ${o.n.y - c.ny}px) scale(${o.n.size / c.ns})` }, { transform: 'none' }]) }
    }
  }
}
