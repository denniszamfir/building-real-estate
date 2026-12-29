import { withFree } from './gratuite.ts'
import type { Comparison, Lesson, Material, Module, ModuleId, Step } from './types.ts'

const all = <T,>(g: Record<string, unknown>) => Object.values(g) as T[]
const ORDER: ModuleId[] = ['teren', 'proiect', 'fundatie', 'structura', 'pereti', 'acoperis', 'ferestre', 'izolatii', 'electric', 'sanitare', 'incalzire', 'finisaje', 'interior', 'renovare']

export const MODULES: Module[] = all<Module>(import.meta.glob('./modules/*.ts', { eager: true, import: 'default' })).map(withFree).sort((a, b) => ORDER.indexOf(a.id) - ORDER.indexOf(b.id))
export const MATERIALS: Material[] = all<Material[]>(import.meta.glob('./materials/*.ts', { eager: true, import: 'default' })).flat()
export const COMPARISONS: Comparison[] = all<Comparison[]>(import.meta.glob('./comparisons/*.ts', { eager: true, import: 'default' })).flat().sort((a, b) => ORDER.indexOf(a.module) - ORDER.indexOf(b.module))
export const LESSONS: (Lesson & { module: Module })[] = MODULES.flatMap(m => m.lessons.map(l => ({ ...l, module: m })))
export const lessonById = (id: string) => LESSONS.find(l => l.id === id)
export const materialById = (id: string) => MATERIALS.find(m => m.id === id)
export const isExercise = (s: Step) => ['choice', 'order', 'match', 'estimate', 'scenario'].includes(s.type)

export const CATEGORY_NAMES: Record<Material['category'], string> = {
  zidarie: 'Zidărie', structura: 'Structură', izolatie: 'Izolație', hidroizolatie: 'Hidroizolație', acoperis: 'Acoperiș', tamplarie: 'Ferestre', 'pereti-finisaj': 'Finisaje pentru pereți și mobilier',
  pardoseli: 'Pardoseli', 'instalatii-electrice': 'Electrice', 'instalatii-sanitare': 'Sanitare', incalzire: 'Încălzire',
}
