import { COMPARISONS, LESSONS, lessonById, materialById, MATERIALS, PAID } from '../content/index.ts'
import { LABS, type LabId } from '../content/types.ts'
import { INFO } from '../labs/info.ts'
import { labOpen } from './plan.ts'
import { pathOf, type Route } from './router.ts'

/** Titlul și descrierea fiecărei pagini. Le folosesc aplicația, când schimbi pagina, și build-ul, care scrie câte un fișier pentru fiecare adresă. */
export interface Meta { title: string; description: string }
const DESPRE: Record<Exclude<Route, { id: string }>['page'], Meta> = {
  start: { title: 'Prispa: înveți cum se construiește o casă', description: 'Generezi o casă 3D, o desfaci strat cu strat și faci lecții scurte cu exerciții, de la teren la mobilă. Gratuit și fără cont.' },
  casa: { title: 'Casa 3D pe care o schimbi cum vrei', description: 'Alegi forma, pereții, izolația și încălzirea, apoi vezi casa pe bucăți, planul cotat și un cost orientativ.' },
  lectii: { title: 'Lecții despre construcția unei case', description: 'Lecții scurte cu exerciții despre teren, proiect, fundație, pereți, acoperiș, izolație, instalații, finisaje și renovare.' },
  materiale: { title: 'Materiale de construcție', description: 'Biblioteca de materiale pentru casă: ce sunt, cât costă orientativ, unde se folosesc și ce greșeli să eviți.' },
  comparatii: { title: 'Comparații între materiale de construcție', description: 'Materiale puse față în față, cu avantaje, dezavantaje și când alegi fiecare variantă.' },
  laborator: { title: 'Laborator', description: 'Încerci pe ecran cum se construiește: pui straturile unui perete și vezi pe loc ce se întâmplă.' },
  dictionar: { title: 'Dicționar de construcții', description: 'Termenii de pe șantier, explicați pe scurt și pe înțelesul unui începător.' },
  preturi: { title: 'Prețuri', description: 'Ce primești gratuit și ce aduce varianta completă.' },
  'date-si-limite': { title: 'Date și limite', description: 'Ce nu poate să înlocuiască Prispa, ce date rămân la tine, de unde sunt imaginile și unde ne scrii.' },
}
const plain = (s: string) => s.replace(/\*\*/g, '')
const page = (title: string, description: string): Meta => ({ title: `${title} | Prispa`, description: plain(description) })

export function metaOf(r: Route): Meta {
  if (!('id' in r)) return r.page === 'start' ? DESPRE.start : page(DESPRE[r.page].title, DESPRE[r.page].description)
  if (r.page === 'lectie') {
    const l = lessonById(r.id)
    // despre o lecție închisă se spune doar ce se vede și în listă: titlul și modulul
    return !l ? metaOf({ page: 'lectii' }) : l.paid ? page(l.title, `Lecție din varianta completă, modulul ${l.module.title}.`) : page(l.title, l.goal)
  }
  if (r.page === 'material') { const m = materialById(r.id); return m ? page(m.name, m.summary) : metaOf({ page: 'materiale' }) }
  if (r.page === 'comparatie') { const c = COMPARISONS.find(c => c.id === r.id); return c ? page(`Comparație: ${c.question}`, c.short) : metaOf({ page: 'comparatii' }) }
  const lab = INFO[r.id as LabId]
  return lab ? page(`Laborator: ${lab.title}`, `${lab.can.join('. ')}.`) : metaOf({ page: 'laborator' })
}

/** Toate adresele. Ce e închis are adresă, dar nu intră în sitemap și nici în Google. */
export const PAGINI: (Meta & { path: string; closed: boolean })[] = [
  ...(Object.keys(DESPRE) as (keyof typeof DESPRE)[]).map(p => ({ r: { page: p } as Route, closed: false })),
  ...LESSONS.map(l => ({ r: { page: 'lectie', id: l.id } as Route, closed: !l.steps.length })),
  ...PAID.map(l => ({ r: { page: 'lectie', id: l.id } as Route, closed: true })),
  ...MATERIALS.map(m => ({ r: { page: 'material', id: m.id } as Route, closed: false })),
  ...COMPARISONS.map(c => ({ r: { page: 'comparatie', id: c.id } as Route, closed: false })),
  ...LABS.map(id => ({ r: { page: 'lab', id } as Route, closed: !labOpen(id, false) })),
].map(({ r, closed }) => ({ ...metaOf(r), path: pathOf(r.page, 'id' in r ? r.id : undefined), closed }))
