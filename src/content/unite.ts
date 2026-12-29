import type { Module, ModuleId } from './types.ts'

/**
 * Cele 14 capitole din `modules/` se văd în aplicație ca 10 module: al doilea capitol din pereche intră în primul.
 * Capitolul rămâne pe lecții și în dicționar, fiindcă un cuvânt poate însemna altceva la apă decât la curent.
 */
const PAIRS: { ids: [ModuleId, ModuleId]; title: string; summary: string }[] = [
  { ids: ['structura', 'pereti'], title: 'Pereți și structură', summary: 'Ce ține casa în picioare, din ce faci pereții și ce nu ai voie să tai niciodată.' },
  { ids: ['ferestre', 'izolatii'], title: 'Ferestre și izolație', summary: 'Pe unde ies căldura și aerul cald, cum le oprești și cum ții afară apa și zgomotul.' },
  { ids: ['electric', 'sanitare'], title: 'Curent și apă', summary: 'Cum ajung curentul și apa în casă, ce te apără de ele și cum planifici prizele și țevile înainte de tencuială.' },
  { ids: ['finisaje', 'interior'], title: 'Finisaje și interior', summary: 'Ce pui pe pereți și pe jos, în ce ordine intră meseriile și cum alegi lumina, culorile și mobila.' },
]
export const moduleIdOf = (id: ModuleId): ModuleId => PAIRS.find(p => p.ids[1] === id)?.ids[0] ?? id
export const unite = (chapters: Module[]): Module[] => chapters.filter(c => moduleIdOf(c.id) === c.id).map(c => {
  const p = PAIRS.find(p => p.ids[0] === c.id), b = p && chapters.find(x => x.id === p.ids[1])
  return p && b ? { ...c, title: p.title, summary: p.summary, lessons: [...c.lessons, ...b.lessons], glossary: [...c.glossary, ...b.glossary] } : c
})
