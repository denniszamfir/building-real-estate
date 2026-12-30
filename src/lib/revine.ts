import { count } from '../pages/materiale/text.ts'

const DAY = 864e5, midnight = (t: number) => new Date(t).setHours(0, 0, 0, 0)
/** Peste câte zile vine termenul. Rotunjit, fiindcă la schimbarea orei o zi are 23 sau 25 de ore. */
export const daysTo = (due: number, now = Date.now()) => Math.max(0, Math.round((due - midnight(now)) / DAY))
/** „mâine”, „peste 3 zile”, „peste 35 de zile” */
export const inDays = (n: number) => n === 0 ? 'azi' : n === 1 ? 'mâine' : `peste ${count(n, 'zi', 'zile')}`
/** Ziua din calendar de peste `n` zile. */
export const dayIn = (n: number, now = Date.now()) => { const d = new Date(now); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() + n); return d }
export const longDay = (d: Date) => d.toLocaleDateString('ro-RO', { weekday: 'long', day: 'numeric', month: 'long' })
/** Fișele strânse pe zile, de la cea mai apropiată. */
export function byDay<T extends { due: number }>(cards: T[], now = Date.now()) {
  const days = new Map<number, T[]>()
  for (const c of cards) { const n = daysTo(c.due, now); days.set(n, [...(days.get(n) ?? []), c]) }
  return [...days].sort((a, b) => a[0] - b[0]).map(([n, cards]) => ({ n, cards }))
}
