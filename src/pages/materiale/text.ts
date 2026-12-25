/** Fără diacritice și fără majuscule: „Cărămidă” și „caramida” devin același lucru. */
export const fold = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
export const words = (s: string) => fold(s).split(/[^a-z0-9]+/).filter(Boolean)
/** „a, b și c” */
export const list = (a: string[]) => a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} și ${a.at(-1)}`
export const low = (s: string) => /^[A-ZĂÂÎȘȚ][a-zăâîșț]/.test(s) ? s[0].toLowerCase() + s.slice(1) : s
/** „1 material”, „7 materiale”, „24 de materiale” */
export const count = (n: number, one: string, many: string) => n === 1 ? `1 ${one}` : `${n} ${n === 0 || (n % 100 > 0 && n % 100 < 20) ? '' : 'de '}${many}`
/** Cât de bine se potrivesc cuvintele căutate; 0 = deloc. Toate trebuie să apară. */
export function match(query: string, title: string, rest: string): number {
  const q = words(query), t = fold(title), r = fold(rest)
  let s = 0
  for (const w of q) {
    if (t.startsWith(w)) s += 6
    else if (new RegExp(`(^|[^a-z0-9])${w}`).test(t)) s += 4
    else if (t.includes(w)) s += 3
    else if (r.includes(w)) s += 1
    else return 0
  }
  return s || 1
}
const grams = (s: string) => { const f = ` ${fold(s)} `; return new Set(Array.from({ length: Math.max(0, f.length - 1) }, (_, i) => f.slice(i, i + 2))) }
/** Asemănare de scriere, 0..1, pentru „Poate căutai ...”. */
export function near(query: string, title: string): number {
  const a = grams(query)
  return Math.max(...[title, ...title.split(/[\s,()]+/)].filter(t => t.length > 2).map(t => { const b = grams(t); let n = 0; a.forEach(g => b.has(g) && n++); return (2 * n) / (a.size + b.size || 1) }), 0)
}
