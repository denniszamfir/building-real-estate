import { isExercise, LESSONS, PAID } from '../content/index.ts'
import type { ModuleId } from '../content/types.ts'
import type { Saved } from './progres.ts'

type Done = Saved['done']; type At = Saved['at']; type Placed = (typeof LESSONS)[number]
/** Drumul omului: lecțiile gratuite. Cele vechi nu mai apar în liste, dar se deschid cu link și rămân ale cui le-a făcut. */
export const FREE = LESSONS.filter(l => l.hook)
/** Câte lecții ai făcut și din câte: cele gratuite, plus cele vechi făcute deja. Cele închise nu se numără. */
export function count(done: Done) { const n = LESSONS.filter(l => done[l.id]).length; return { n, total: n + FREE.filter(l => !done[l.id]).length } }
/** Cât ai învățat: exerciții și minute din lecțiile făcute, plus câte exerciții sunt în total pe drumul tău. */
export function learned(done: Done) {
  const ex = (ls: Placed[]) => ls.reduce((a, l) => a + l.steps.filter(isExercise).length, 0), mine = LESSONS.filter(l => done[l.id])
  return { exercises: ex(mine), all: ex([...mine, ...FREE.filter(l => !done[l.id])]), minutes: mine.reduce((a, l) => a + l.minutes, 0) }
}
/** Lecția gratuită începută, apoi prima nefăcută; o lecție veche începută vine abia după ele. */
export const nextLesson = (done: Done, at: At): Placed | undefined => FREE.find(l => at[l.id] && !done[l.id]) ?? FREE.find(l => !done[l.id]) ?? LESSONS.find(l => at[l.id] && !done[l.id])
/** Ce urmează după o lecție: următoarea gratuită nefăcută, apoi cele rămase în urmă. */
export function afterLesson(lesson: Placed, done: Done): Placed | undefined {
  if (lesson.paid) return
  const todo = (l: Placed) => l.id !== lesson.id && !done[l.id]
  return FREE.slice(FREE.findIndex(l => l.id === lesson.id) + 1).find(todo) ?? FREE.find(todo)
}
/** Rândurile unui modul: cea gratuită, cele plătite (închise) și cele vechi, doar dacă le-ai făcut sau le-ai început. */
export function moduleRows(id: ModuleId, done: Done, at: At, paid = PAID) {
  const mine = (l: Placed) => l.module.id === id
  return { free: FREE.filter(mine), closed: paid.filter(mine), old: LESSONS.filter(l => mine(l) && !l.hook && (done[l.id] || at[l.id])) }
}
/** Un modul e terminat când ai făcut toate lecțiile lui, și cele care acum sunt închise. */
export function moduleDone(id: ModuleId, done: Done, paid = PAID) { const { free, closed } = moduleRows(id, done, {}, paid); return [...free, ...closed].every(l => done[l.id]) }
