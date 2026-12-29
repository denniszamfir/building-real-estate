import { readdirSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'
import { withFree } from '../src/content/gratuite.ts'
import { paidLessons, type Paid } from '../src/content/platite.ts'
import { moduleIdOf, unite } from '../src/content/unite.ts'
import { HOUSE_LAYERS, LABS, PLAN_LAYERS, TEXTURES, type Comparison, type Lesson, type Material, type Module, type Step, type Figure } from '../src/content/types.ts'

const errors: string[] = []
const load = async (dir: string) => {
  const out: [string, any][] = []
  for (const f of readdirSync(resolve(dir)).filter(f => f.endsWith('.ts') && f !== 'index.ts'))
    out.push([f, (await import(pathToFileURL(resolve(dir, f)).href)).default])
  return out
}
const err = (w: string, m: string) => errors.push(`${w}: ${m}`)
const text = (w: string, o: unknown) => {
  const s = JSON.stringify(o)
  if (/[\u{1F300}-\u{1FAFF}]/u.test(s)) err(w, 'emoji')
  if (/[şţŞŢ]/.test(s)) err(w, 'folosește ș/ț cu virgulă, nu cu sedilă')
  if (/<\/?[a-z]+>/i.test(s)) err(w, 'HTML în text')
}
const fig = (w: string, f?: Figure) => {
  if (!f) return
  if (f.kind === 'layers') for (const l of f.layers) { if (!TEXTURES.includes(l.texture)) err(w, `textură ${l.texture}`); if (!(l.mm > 0)) err(w, 'mm') }
  if (f.kind === 'plan' && !PLAN_LAYERS.includes(f.upTo)) err(w, `strat de plan ${f.upTo}`)
}
const step = (w: string, s: Step) => {
  if (s.type === 'text') fig(w, s.figure)
  if (s.type === 'house' && !HOUSE_LAYERS.includes(s.layer)) err(w, `strat ${s.layer}`)
  if (s.type === 'lab' && !LABS.includes(s.lab)) err(w, `lab ${s.lab}`)
  if (s.type === 'choice' && (s.options.filter(o => o.correct).length !== 1 || s.options.length < 3)) err(w, 'choice: 3-4 opțiuni, una corectă')
  if (s.type === 'order' && (s.items.length < 4 || s.items.length > 6)) err(w, 'order: 4-6')
  if (s.type === 'match' && (s.pairs.length < 3 || s.pairs.length > 5)) err(w, 'match: 3-5')
  if (s.type === 'estimate' && (s.answer < s.min || s.answer > s.max || s.tolerance <= 0 || Math.abs((s.answer - s.min) / s.step - Math.round((s.answer - s.min) / s.step)) > 1e-6)) err(w, 'estimate: interval sau pas')
  if (s.type === 'scenario' && !s.options.some(o => o.result === 'bun')) err(w, 'scenario fără răspuns bun')
}
const mods = await load('src/content/modules'), mats = await load('src/content/materials'), comps = await load('src/content/comparisons')
const lessonIds = new Set<string>()
let lessons = 0, steps = 0, paid = 0
const chapters = withFree((mods as [string, Module][]).map(([, m]) => m))
const check = (f: string, id: string, list: Lesson[]) => {
  for (const l of list) {
    // lecțiile gratuite și cele plătite sunt scurte și au aceleași reguli
    const short = l.hook || l.paid
    if (l.paid) paid++; else { lessons++; steps += l.steps.length }
    if (lessonIds.has(l.id)) err(f, `id dublu ${l.id}`); lessonIds.add(l.id)
    if (!l.id.startsWith(id + '-')) err(f, `id fără prefix ${l.id}`)
    if (short ? ![5, 8, 10].includes(l.steps.length) : l.steps.length < 7 || l.steps.length > 12) err(f, `${l.id}: ${l.steps.length} pași`)
    if (short && !['choice', 'match', 'order', 'estimate', 'scenario'].includes(l.steps[0].type)) err(f, `${l.id}: nu începe cu o ghicire`)
    if (short && l.steps.at(-1)!.type !== 'scenario') err(f, `${l.id}: nu se termină cu o decizie`)
    if (short) l.steps.forEach((s, i) => { if ((s.type === 'text' && !s.figure || s.type === 'facts') && !s.pic) err(f, `${l.id} #${i + 1}: ecran doar cu text`) })
    if (l.remember.length !== 3) err(f, `${l.id}: remember`)
    if (!l.sources.length) err(f, `${l.id}: fără surse`)
    if (l.steps.filter(s => !['text', 'facts', 'house'].includes(s.type)).length < 4) err(f, `${l.id}: prea puține exerciții`)
    if (l.paid && l.hook) err(f, `${l.id}: hook-ul e doar la lecțiile gratuite`)
    l.steps.forEach((s, i) => step(`${f} ${l.id} #${i + 1}`, s))
  }
}
for (const m of chapters) { text(`${m.id}.ts`, m); check(`${m.id}.ts`, m.id, m.lessons) }
for (const file of (await load('src/content/platite')) as [string, Paid][]) {
  const f = `platite/${file[0]}`, id = file[0].slice(0, -3), list = paidLessons([file], chapters)
  if (!chapters.some(m => m.id === id && moduleIdOf(m.id) === id)) err(f, 'fișierul nu are numele unui modul')
  text(f, list); check(f, id, list)
}
const all = (mats as [string, Material[]][]).flatMap(([, m]) => m), ids = new Set(all.map(m => m.id))
if (ids.size !== all.length) err('materials', 'id dublu')
for (const m of all) {
  text(m.id, m)
  if (!TEXTURES.includes(m.texture)) err(m.id, `textură ${m.texture}`)
  for (const a of m.alternatives) if (!ids.has(a)) err(m.id, `alternativă inexistentă ${a}`)
  for (const v of Object.values(m.scores)) if (v < 1 || v > 5) err(m.id, 'scor')
  if (m.price.min > m.price.max) err(m.id, 'preț')
}
const cs = (comps as [string, Comparison[]][]).flatMap(([, c]) => c)
for (const c of cs) {
  text(c.id, c)
  for (const o of c.options) {
    for (const k of c.start ?? []) if (!c.criteria.includes(k)) err(c.id, `start: criteriu necunoscut „${k}”`)
    if (o.scores.length !== c.criteria.length) err(c.id, `${o.name}: scoruri ≠ criterii`)
    if (o.materialId && !ids.has(o.materialId)) err(c.id, `material inexistent ${o.materialId}`)
    if (!TEXTURES.includes(o.texture)) err(c.id, `textură ${o.texture}`)
  }
}
console.log(`${unite(chapters).length} module, ${lessons} lecții, ${steps} pași, ${paid} lecții plătite, ${all.length} materiale, ${cs.length} comparații`)
if (errors.length) { console.error(errors.join('\n')); process.exit(1) }
