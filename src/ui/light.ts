import type { MouseEvent, PointerEvent } from 'react'
import { calm } from '../lib/motion.ts'
import './light.css'

const at = (e: MouseEvent<HTMLElement>) => { const r = e.currentTarget.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top, r } }
/** Lumina de sub cursor: CSS o desenează la --mx, --my. */
export const track = (e: PointerEvent<HTMLElement>) => { const { x, y } = at(e), s = e.currentTarget.style; s.setProperty('--mx', `${x}px`); s.setProperty('--my', `${y}px`) }
/** Ca `track`, plus o înclinare mică spre cursor, de cel mult `deg` grade între margini. */
export const tilt = (e: PointerEvent<HTMLElement>, deg = 7) => {
  track(e); if (calm()) return
  const { x, y, r } = at(e), s = e.currentTarget.style
  s.setProperty('--ry', `${(x / r.width - .5) * deg}deg`); s.setProperty('--rx', `${(.5 - y / r.height) * deg}deg`)
}
export const untilt = (e: PointerEvent<HTMLElement> | MouseEvent<HTMLElement>) => { const s = e.currentTarget.style; s.setProperty('--rx', '0deg'); s.setProperty('--ry', '0deg') }
/** Culoarea se întinde din punctul apăsat. De la tastatură (detail 0) pornește din locul ales în CSS. */
export const press = (e: MouseEvent<HTMLElement>) => {
  const s = e.currentTarget.style
  if (!e.detail) { s.removeProperty('--cx'); s.removeProperty('--cy'); return }
  const { x, y } = at(e); s.setProperty('--cx', `${x}px`); s.setProperty('--cy', `${y}px`)
  // locul se așază înainte să pornească întinderea, altfel cercul ar aluneca spre el
  void e.currentTarget.offsetWidth
}

let mouse: [number, number] | null = null
/** Cardul urmărește mouse-ul pe tot ecranul, cu o mică întârziere. Ținta vine din locul de pe ecran, nu de pe card, deci marginea lui nu e un prag. `flat`: se mișcă doar lumina, pornind din locul dat (parte din lățime și înălțime). Cardurile cu text mic nu se înclină: literele s-ar redesena la fiecare cadru și ar clipi. */
export function follow(el: HTMLElement, flat?: [number, number]) {
  let raf = 0, last = 0, x = 0, y = 0, light: [number, number] | null = null
  const step = (t: number) => {
    raf = 0
    const k = 1 - Math.exp(-Math.min(50, last ? t - last : 16) / 130), still = !mouse || !!flat || calm(), tx = still ? 0 : (.5 - mouse![1] / innerHeight) * 7, ty = still ? 0 : (mouse![0] / innerWidth - .5) * 9
    last = t; x += (tx - x) * k; y += (ty - y) * k
    if (!flat) { el.style.setProperty('--rx', `${x.toFixed(3)}deg`); el.style.setProperty('--ry', `${y.toFixed(3)}deg`) }
    el.classList.toggle('is-live', !!mouse)
    let far = 0
    if (mouse) {
      const r = el.getBoundingClientRect(), mx = mouse[0] - r.left, my = mouse[1] - r.top, q = calm() ? 1 : Math.min(1, k * 2)
      if (flat) light ??= [flat[0] * r.width, flat[1] * r.height]
      light = light ? [light[0] + (mx - light[0]) * q, light[1] + (my - light[1]) * q] : [mx, my]; far = Math.hypot(mx - light[0], my - light[1])
      el.style.setProperty('--mx', `${light[0].toFixed(1)}px`); el.style.setProperty('--my', `${light[1].toFixed(1)}px`)
    }
    if (Math.abs(tx - x) + Math.abs(ty - y) > .004 || far > .5) raf = requestAnimationFrame(step); else last = 0
  }
  const wake = () => { raf ||= requestAnimationFrame(step) }, move = (e: globalThis.PointerEvent) => { mouse = [e.clientX, e.clientY]; wake() }, leave = () => { mouse = null; wake() }, page = document.documentElement
  addEventListener('pointermove', move); page.addEventListener('pointerleave', leave)
  return () => { cancelAnimationFrame(raf); removeEventListener('pointermove', move); page.removeEventListener('pointerleave', leave); mouse = null }
}
