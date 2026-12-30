import { withFree } from './gratuite.ts'
import { paidLessons, type Paid } from './platite.ts'
import type { Comparison, Lesson, Material, Module, ModuleId, Step } from './types.ts'
import { moduleIdOf, unite } from './unite.ts'

const all = <T,>(g: Record<string, unknown>) => Object.values(g) as T[]
const ORDER: ModuleId[] = ['teren', 'proiect', 'fundatie', 'structura', 'pereti', 'acoperis', 'ferestre', 'izolatii', 'electric', 'sanitare', 'incalzire', 'finisaje', 'interior', 'renovare']

/** Fișierele din `modules/`, câte unul de temă; în aplicație se văd ca module, unite. */
export const CHAPTERS: Module[] = withFree(all<Module>(import.meta.glob('./modules/*.ts', { eager: true, import: 'default' }))).sort((a, b) => ORDER.indexOf(a.id) - ORDER.indexOf(b.id))
export const MODULES: Module[] = unite(CHAPTERS)
export const moduleOf = (id: ModuleId): Module => MODULES.find(m => m.id === moduleIdOf(id))!
export const MATERIALS: Material[] = all<Material[]>(import.meta.glob('./materials/*.ts', { eager: true, import: 'default' })).flat()
export const COMPARISONS: Comparison[] = all<Comparison[]>(import.meta.glob('./comparisons/*.ts', { eager: true, import: 'default' })).flat().sort((a, b) => ORDER.indexOf(a.module) - ORDER.indexOf(b.module))
type Placed = Lesson & { module: Module; chapter: ModuleId }
export const LESSONS: Placed[] = CHAPTERS.flatMap(c => c.lessons.map(l => ({ ...l, module: moduleOf(c.id), chapter: c.id })))
/** Lecțiile plătite nu sunt în `LESSONS`: apar în liste închise și nu se numără la progres. Se deschid doar cu link direct sau de la `#lectii-verificare`. */
export const PAID: Placed[] = paidLessons(Object.entries(import.meta.glob<Paid>('./platite/*.ts', { eager: true, import: 'default' })), CHAPTERS).map(l => ({ ...l, module: moduleOf(l.chapter) }))
export const lessonById = (id: string) => LESSONS.find(l => l.id === id) ?? PAID.find(l => l.id === id)
export const materialById = (id: string) => MATERIALS.find(m => m.id === id)
export const isExercise = (s: Step) => ['choice', 'order', 'match', 'estimate', 'scenario'].includes(s.type)

export const CATEGORY_NAMES: Record<Material['category'], string> = {
  zidarie: 'Zidărie', structura: 'Structură', izolatie: 'Izolație', hidroizolatie: 'Hidroizolație', acoperis: 'Acoperiș', tamplarie: 'Ferestre', 'pereti-finisaj': 'Finisaje pentru pereți și mobilier',
  pardoseli: 'Pardoseli', 'instalatii-electrice': 'Electrice', 'instalatii-sanitare': 'Sanitare', incalzire: 'Încălzire',
}
