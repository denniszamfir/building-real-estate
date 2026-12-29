import { CHAPTERS } from '../content/index.ts'
import type { Figure, ModuleId, Step } from '../content/types.ts'
import { fold, words } from '../pages/materiale/text.ts'

/** `modules` sunt capitolele, nu modulele unite: „coloană” are alt sens la apă decât la curent. */
export interface Sense { def: string; modules: ModuleId[] }
export interface Term { key: string; term: string; senses: Sense[]; modules: ModuleId[] }

/** „Lucrare ascunsă” și „Lucrări ascunse” sunt același termen; „Lambda (λ)” la fel cu „Lambda”. */
const keyOf = (t: string) => { const w = words(t.replace(/\(.*?\)/g, '')); return w.length > 1 ? w.map(x => x.slice(0, 5)).join(' ') : w.join('') || fold(t) }
const FILLER = new Set('care este sunt prin pentru dintre unde fara dupa sau din intre catre atunci cand unui unei'.split(' '))
const stems = (s: string) => new Set(words(s).filter(w => w.length > 3 && !FILLER.has(w)).map(w => w.slice(0, 5)))
/** Două definiții fără nimic în comun înseamnă două sensuri (coloana de scurgere, coloana electrică). */
const sameSense = (a: string, b: string) => { const x = stems(a), y = stems(b); let n = 0; x.forEach(w => y.has(w) && n++); return n > 0 }
export const TERMS: Term[] = (() => {
  const by = new Map<string, Term>()
  for (const m of CHAPTERS) for (const g of m.glossary) {
    const k = keyOf(g.term), t = by.get(k)
    if (!t) { by.set(k, { key: k, term: g.term, senses: [{ def: g.def, modules: [m.id] }], modules: [m.id] }); continue }
    if (!t.modules.includes(m.id)) t.modules.push(m.id)
    if (g.term.length < t.term.length) t.term = g.term
    const s = t.senses.find(s => sameSense(s.def, g.def))
    s ? s.modules.push(m.id) : t.senses.push({ def: g.def, modules: [m.id] })
  }
  return [...by.values()].sort((a, b) => a.term.localeCompare(b.term, 'ro'))
})()

/* ---------- termenii dintr-un text de lecție ---------- */

/** Terminațiile cu care un termen apare în propoziții: „fundației”, „pereților”, „centurile”. */
const ENDINGS = new Set(['', 'a', 'e', 'i', 'u', 'l', 'ul', 'ului', 'ule', 'le', 'lui', 'ii', 'iul', 'iului', 'lor', 'ilor', 'elor', 'uri', 'urile', 'urilor', 'ea', 'ei', 'ele', 'ia', 'iei', 'ie', 'iile', 'iilor', 'ile'])
/** Cuvinte care în altă parte înseamnă altceva („front lat la stradă”, „priză” în perete, scară „în U”): se explică doar în capitolele lor și în cele scrise aici. */
const LOCAL: Record<string, ModuleId[]> = {
  Cadru: [], Cant: [], Colțar: [], Coloană: [], Corp: [], Cotă: [], Decupaj: [], Distanțier: [], Distribuitor: [], Fațadă: [], Front: [], Pană: [], Parapet: [], Pilot: [], Plan: [], Priză: [], Racord: [], Rost: [], Secțiune: [],
  U: ['acoperis', 'ferestre', 'incalzire', 'renovare'], R: ['incalzire'],
}
/** Seamănă cu un termen, dar nu e: „radieră”, „cotul” țevii, „corp de iluminat”. */
const NOT = /^(radier[ăe]|cot(ul|uri|urile)?(?!\p{L})|corp\p{L}* de ilum)/iu
const plain = (s: string) => s.toLocaleLowerCase('ro').replace(/ă/g, 'a')
const TOKEN = /[\p{L}\p{N}]+/gu
interface Piece { text: string; exact: boolean }
const pieces = (term: string): Piece[] => (term.replace(/\(.*?\)/g, '').match(TOKEN) ?? []).map(w => {
  const exact = w.length < 3 || w.slice(1) !== w.slice(1).toLocaleLowerCase('ro')
  return exact ? { text: w, exact } : { text: plain(w).replace(/(ie|ea|[aeiu])$/, '').replace(/^(.{1,2})$/, plain(w)), exact }
})
/** La plural, ultima consoană se poate schimba: „servitute” și „servituți”, „grindă” și „grinzi”. */
const SOFT: Record<string, string> = { t: 'ț', d: 'z', s: 'ș' }
const same = (p: Piece, w: string) => {
  if (p.exact) return w === p.text
  const x = plain(w), n = p.text.length, last = p.text[n - 1], end = x.slice(n)
  return x.startsWith(p.text.slice(0, -1)) && (x[n - 1] === last || (x[n - 1] === SOFT[last] && end.startsWith('i'))) && ENDINGS.has(end)
}

/** Fiecare formă din glosare duce la termenul din dicționar; formele lungi se caută primele. */
const FORMS = CHAPTERS.flatMap(m => m.glossary.map(g => ({ key: keyOf(g.term), parts: pieces(g.term) }))).filter((f, i, all) => f.parts.length && all.findIndex(o => JSON.stringify(o) === JSON.stringify(f)) === i).sort((a, b) => b.parts.length - a.parts.length)
const BY_KEY = new Map(TERMS.map(t => [t.key, t]))
const here = (key: string, m: ModuleId) => { const t = BY_KEY.get(key)!, also = LOCAL[t.term]; return !also || also.includes(m) || t.modules.includes(m) }

interface Hit { start: number; end: number; key: string }
/** Unde apar termenii într-un text. `m` e capitolul lecției. */
export function find(text: string, m: ModuleId): Hit[] {
  const w = [...text.matchAll(TOKEN)].map(x => ({ t: x[0], start: x.index, end: x.index + x[0].length })), out: Hit[] = []
  for (let i = 0; i < w.length; i++) {
    const f = FORMS.find(f => here(f.key, m) && f.parts.every((p, k) => w[i + k] && same(p, w[i + k].t) && (!k || /^[\s/-]+$/.test(text.slice(w[i + k - 1].end, w[i + k].start)))))
    if (f && !NOT.test(text.slice(w[i].start))) { out.push({ start: w[i].start, end: w[i + f.parts.length - 1].end, key: f.key }); i += f.parts.length - 1 }
  }
  return out
}
export interface Explained { term: string; def: string }
/** Termenul și definiția potrivită capitolului: „coloană” înseamnă altceva la apă decât la curent. */
const explain = (key: string, m: ModuleId): Explained => { const t = BY_KEY.get(key)!; return { term: t.term, def: (t.senses.find(s => s.modules.includes(m)) ?? t.senses[0]).def } }

/** Ce termeni se explică într-un pas de lecție și unde. */
export interface Marks { inline: Map<string, (Hit & Explained)[]>; chips: Explained[] }
/**
 * Fiecare termen se explică o dată pe pas, la prima apariție. `before` și `after` sunt texte obișnuite, unde termenul se subliniază;
 * `buttons` sunt răspunsuri pe care le apeși, deci termenii lor stau separat, sub exercițiu.
 */
export function marks(m: ModuleId, { before = [], buttons = [], after = [] }: Texts): Marks {
  const seen = new Set<string>(), inline: Marks['inline'] = new Map()
  const fresh = (t: string) => find(t, m).filter(h => !seen.has(h.key) && seen.add(h.key)).map(h => ({ ...h, ...explain(h.key, m) }))
  const put = (t: string) => { const h = fresh(t); if (h.length) inline.set(t, [...(inline.get(t) ?? []), ...h].sort((a, b) => a.start - b.start)) }
  before.forEach(put)
  const chips = buttons.flatMap(fresh).map(({ term, def }) => ({ term, def }))
  after.forEach(put)
  return { inline, chips }
}

export interface Texts { before?: string[]; buttons?: string[]; after?: string[] }
const figure = (f?: Figure): string[] => !f ? [] : f.kind === 'layers' ? [f.from, f.to, ...f.layers.flatMap(l => [l.name, l.note ?? ''])] : f.kind === 'bars' ? [f.title, ...f.rows.map(r => r.label)] : f.kind === 'sequence' ? f.steps.flatMap(s => [s.title, s.detail]) : [f.title]
/** Textele unui pas, în ordinea citirii. Titlul vine la urmă: un termen se explică în text, iar în titlu doar dacă nu mai apare. */
export function textsOf(s: Step): Texts {
  switch (s.type) {
    case 'text': return { before: [...s.body, ...figure(s.figure), s.title] }
    case 'facts': return { before: [...s.rows.flatMap(r => [r.label, r.value, r.note ?? '']), s.title] }
    case 'house': return { before: [...s.body, s.title] }
    case 'lab': return { before: [s.mission, s.title] }
    case 'choice': return { before: [s.question], buttons: s.options.map(o => o.text) }
    case 'scenario': return { before: [s.situation, s.question], buttons: s.options.map(o => o.text) }
    case 'order': return { before: [s.question], buttons: s.items, after: [s.why] }
    case 'match': return { before: [s.question], buttons: s.pairs.flatMap(p => [p.left, p.right]), after: [s.why] }
    case 'estimate': return { before: [s.question], after: [s.why] }
  }
}
