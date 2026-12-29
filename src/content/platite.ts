import type { Lesson, Module, ModuleId } from './types.ts'

/** Un fișier din `platite/`: lecțiile plătite ale unui modul. Primește toate capitolele, ca să poată lua pași din ele cu `from`. */
export type Paid = (mods: Module[]) => Lesson[]
/** Numele fișierului e id-ul modulului; de acolo vin modulul și capitolul lecției. */
export const paidLessons = (files: [string, Paid][], mods: Module[]): (Lesson & { chapter: ModuleId })[] =>
  files.flatMap(([file, make]) => make(mods).map(l => ({ ...l, paid: true as const, chapter: file.replace(/^.*\/|\.ts$/g, '') as ModuleId })))
