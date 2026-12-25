import type { Check, Mark } from './calc.ts'

/** Casa din laborator: 9 × 7 m la interior, pe un caroiaj de 50 cm. Toate pozițiile sunt în pătrățele. */
export const W = 18, H = 14, U = 0.5
export const DOOR = 2, WIN = 3, WIN_H = 1.4, LEAF = 0.9, THIN = 0.115
export type Kind = 'living' | 'bucatarie' | 'dormitor' | 'baie' | 'hol' | 'camara'
type P = [number, number]
export type Axis = 'h' | 'v'
/** (x, y) e colțul din stânga sus al golului. `side`: spre ce parte se deschide; `hinge`: la care capăt e balamaua. */
export interface Door { id: string; axis: Axis; x: number; y: number; side: 1 | -1; hinge: 0 | 1 }
export interface Win { id: string; axis: Axis; x: number; y: number }
export interface Sketch { walls: string[]; doors: Door[]; wins: Win[]; names: { x: number; y: number; kind: Kind }[]; cote: string[] }
export interface RoomP { id: string; cells: P[]; kind?: Kind; at: P }

/** Minimele pentru 2 persoane în 2 camere, din anexa 1 la Legea 114/1996. */
export const MIN: Partial<Record<Kind, number>> = { living: 18, dormitor: 12, bucatarie: 5, baie: 4.5 }
export const KINDS: Record<Kind, { name: string; the: string }> = {
  living: { name: 'Living', the: 'Livingul' }, bucatarie: { name: 'Bucătărie', the: 'Bucătăria' }, dormitor: { name: 'Dormitor', the: 'Dormitorul' },
  baie: { name: 'Baie', the: 'Baia' }, hol: { name: 'Hol', the: 'Holul' }, camara: { name: 'Cămară', the: 'Cămara' },
}
const m2 = (v: number) => v.toLocaleString('ro-RO', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v))
const E = (axis: Axis, x: number, y: number) => `${axis}${x},${y}`
const outer = (axis: Axis, x: number, y: number) => axis === 'h' ? (y === 0 || y === H) && x >= 0 && x < W : (x === 0 || x === W) && y >= 0 && y < H
const span = (o: { axis: Axis; x: number; y: number }, n: number) => Array.from({ length: n }, (_, i) => o.axis === 'h' ? E('h', o.x + i, o.y) : E('v', o.x, o.y + i))
const solid = (s: Sketch, set: Set<string>, axis: Axis, x: number, y: number) => set.has(E(axis, x, y)) || outer(axis, x, y)

/** Muchiile de 50 cm dintre două puncte, pe direcția mai lungă. */
function line([x0, y0]: P, [x1, y1]: P): string[] {
  const h = Math.abs(x1 - x0) >= Math.abs(y1 - y0), a = h ? Math.min(x0, x1) : Math.min(y0, y1), n = h ? Math.abs(x1 - x0) : Math.abs(y1 - y0)
  return Array.from({ length: n }, (_, i) => h ? E('h', a + i, y0) : E('v', x0, a + i))
}
const inside = (e: string) => { const [x, y] = e.slice(1).split(',').map(Number); return e[0] === 'h' ? y > 0 && y < H && x >= 0 && x < W : x > 0 && x < W && y >= 0 && y < H }
/** Ce nu mai are perete sub el dispare; cotele se golesc când se mută pereții de jos. */
function tidy(next: Sketch, old: Sketch): Sketch {
  const set = new Set(next.walls), ok = (o: Door | Win, n: number) => span(o, n).every(e => set.has(e) || !inside(e))
  const same = cuts(next).join() === cuts(old).join()
  return { ...next, doors: next.doors.filter(d => ok(d, DOOR)), wins: next.wins.filter(w => ok(w, WIN)), cote: same ? next.cote : [] }
}
export const addWall = (s: Sketch, a: P, b: P): Sketch => tidy({ ...s, walls: [...new Set([...s.walls, ...line(a, b).filter(inside)])] }, s)
export const removeWall = (s: Sketch, a: P, b: P): Sketch => { const cut = new Set(line(a, b)); return tidy({ ...s, walls: s.walls.filter(e => !cut.has(e)) }, s) }

export function rooms(s: Sketch): RoomP[] {
  const set = new Set(s.walls), seen = new Set<string>(), out: RoomP[] = []
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    if (seen.has(`${x},${y}`)) continue
    const cells: P[] = [], q: P[] = [[x, y]]; seen.add(`${x},${y}`)
    while (q.length) {
      const [a, b] = q.pop()!; cells.push([a, b])
      for (const [c, d, wall] of [[a + 1, b, E('v', a + 1, b)], [a - 1, b, E('v', a, b)], [a, b + 1, E('h', a, b + 1)], [a, b - 1, E('h', a, b)]] as [number, number, string][])
        if (c >= 0 && c < W && d >= 0 && d < H && !set.has(wall) && !seen.has(`${c},${d}`)) { seen.add(`${c},${d}`); q.push([c, d]) }
    }
    const mx = cells.reduce((t, c) => t + c[0] + 0.5, 0) / cells.length, my = cells.reduce((t, c) => t + c[1] + 0.5, 0) / cells.length, has = new Set(cells.map(String))
    // eticheta stă în centru, iar la camerele în L pe pătrățelul cel mai apropiat de el
    const near = cells.reduce((p, c) => Math.hypot(c[0] + 0.5 - mx, c[1] + 0.5 - my) < Math.hypot(p[0] + 0.5 - mx, p[1] + 0.5 - my) ? c : p)
    out.push({ id: `${x},${y}`, cells, kind: s.names.find(n => has.has(`${n.x},${n.y}`))?.kind, at: has.has(`${Math.floor(mx)},${Math.floor(my)}`) ? [mx, my] : [near[0] + 0.5, near[1] + 0.5] })
  }
  return out
}
export const roomAt = (rs: RoomP[], x: number, y: number) => rs.find(r => r.cells.some(c => c[0] === clamp(Math.floor(x), 0, W - 1) && c[1] === clamp(Math.floor(y), 0, H - 1)))
export const nameRoom = (s: Sketch, r: RoomP, kind: Kind): Sketch => {
  const has = new Set(r.cells.map(String)), [x, y] = [Math.floor(r.at[0]), Math.floor(r.at[1])], c = has.has(`${x},${y}`) ? [x, y] : r.cells[0]
  return { ...s, names: [...s.names.filter(n => !has.has(`${n.x},${n.y}`)), { x: c[0], y: c[1], kind }] }
}
/** Suprafața utilă: fără jumătatea de perete interior de pe fiecare margine. */
export function area(s: Sketch, r: RoomP) {
  const set = new Set(s.walls); let edges = 0
  for (const [x, y] of r.cells) for (const e of [E('v', x, y), E('v', x + 1, y), E('h', x, y), E('h', x, y + 1)]) if (set.has(e)) edges++
  return r.cells.length * U * U - edges * U * (THIN / 2)
}
/** Unde ating pereții interiori latura de jos. */
export const cuts = (s: Sketch) => s.walls.filter(e => e[0] === 'v' && e.endsWith(`,${H - 1}`)).map(e => +e.slice(1).split(',')[0]).sort((a, b) => a - b)
export const parseM = (t: string) => { const c = t.trim().replace(/\s*m$/i, '').replace(',', '.'); return /^\d+(\.\d+)?$/.test(c) ? +c : NaN }

/** Cel mai apropiat perete de un punct, pe direcția lui; null dacă e prea departe. */
function near(s: Sketch, px: number, py: number, onlyOuter = false): { axis: Axis; x: number; y: number } | null {
  const set = new Set(s.walls), c: { axis: Axis; x: number; y: number; d: number }[] = []
  const hx = clamp(Math.floor(px), 0, W - 1), hy = clamp(Math.round(py), 0, H), vx = clamp(Math.round(px), 0, W), vy = clamp(Math.floor(py), 0, H - 1)
  if (onlyOuter ? outer('h', hx, hy) : solid(s, set, 'h', hx, hy)) c.push({ axis: 'h', x: hx, y: hy, d: Math.abs(py - hy) })
  else if (!onlyOuter && px === hx && solid(s, set, 'h', hx - 1, hy)) c.push({ axis: 'h', x: hx - 1, y: hy, d: Math.abs(py - hy) })
  if (onlyOuter ? outer('v', vx, vy) : solid(s, set, 'v', vx, vy)) c.push({ axis: 'v', x: vx, y: vy, d: Math.abs(px - vx) })
  else if (!onlyOuter && py === vy && solid(s, set, 'v', vx, vy - 1)) c.push({ axis: 'v', x: vx, y: vy - 1, d: Math.abs(px - vx) })
  const b = c.sort((a, b) => a.d - b.d)[0]
  return b && b.d <= 0.8 ? b : null
}
const taken = (s: Sketch) => new Set([...s.doors.flatMap(d => span(d, DOOR)), ...s.wins.flatMap(w => span(w, WIN))])
function fit(s: Sketch, px: number, py: number, n: number, onlyOuter: boolean) {
  const e = near(s, px, py, onlyOuter); if (!e) return null
  const set = new Set(s.walls), used = taken(s), max = e.axis === 'h' ? W : H, along = e.axis === 'h' ? px : py, want = clamp(Math.round(along - n / 2), 0, max - n)
  // dacă locul exact nu merge, se încearcă cu un pătrățel mai încolo
  for (const a of [want, want - 1, want + 1]) {
    const o = e.axis === 'h' ? { axis: e.axis, x: a, y: e.y } : { axis: e.axis, x: e.x, y: a }
    if (a >= 0 && a <= max - n && span(o, n).every(k => (set.has(k) || !inside(k)) && !used.has(k))) return o
  }
  return null
}
export function doorAt(s: Sketch, px: number, py: number): Sketch | null {
  const o = fit(s, px, py, DOOR, false); if (!o) return null
  return { ...s, doors: [...s.doors, { ...o, id: `u${o.axis}${o.x},${o.y}`, side: (o.axis === 'h' ? o.y === H : o.x === W) ? -1 : 1, hinge: 0 }] }
}
export function windowAt(s: Sketch, px: number, py: number): Sketch | null {
  const o = fit(s, px, py, WIN, true); return o && { ...s, wins: [...s.wins, { ...o, id: `f${o.axis}${o.x},${o.y}` }] }
}
export const isEntry = (d: Door) => outer(d.axis, d.x, d.y)
export const turnDoor = (s: Sketch, id: string): Sketch => ({ ...s, doors: s.doors.map(d => d.id !== id ? d : isEntry(d) ? { ...d, hinge: d.hinge ? 0 : 1 } : d.hinge ? { ...d, hinge: 0, side: d.side === 1 ? -1 : 1 } : { ...d, hinge: 1 }) })
const hit = (o: Door | Win, n: number, px: number, py: number) => o.axis === 'h' ? Math.abs(py - o.y) <= 0.7 && px >= o.x && px <= o.x + n : Math.abs(px - o.x) <= 0.7 && py >= o.y && py <= o.y + n
export const doorHit = (s: Sketch, px: number, py: number) => s.doors.find(d => hit(d, DOOR, px, py))
/** Șterge ce e sub punct: ușa, fereastra sau bucata de perete până la următorul colț. */
export function erase(s: Sketch, px: number, py: number): Sketch | null {
  const d = doorHit(s, px, py); if (d) return { ...s, doors: s.doors.filter(x => x !== d) }
  const w = s.wins.find(w => hit(w, WIN, px, py)); if (w) return { ...s, wins: s.wins.filter(x => x !== w) }
  const e = near(s, px, py), set = new Set(s.walls); if (!e || !set.has(E(e.axis, e.x, e.y))) return null
  const h = e.axis === 'h', cross = (k: number) => h ? set.has(E('v', k, e.y)) || set.has(E('v', k, e.y - 1)) : set.has(E('h', e.x, k)) || set.has(E('h', e.x - 1, k)), at = (k: number) => set.has(h ? E('h', k, e.y) : E('v', e.x, k))
  let a = h ? e.x : e.y, b = a + 1
  while (at(a - 1) && !cross(a)) a--
  while (at(b) && !cross(b)) b++
  return h ? removeWall(s, [a, e.y], [b, e.y]) : removeWall(s, [e.x, a], [e.x, b])
}

/** Locul măturat de ușă, un pătrat de 1 × 1 m. */
export const swing = (d: Door) => d.axis === 'h' ? { x: d.x, y: d.side === 1 ? d.y : d.y - DOOR } : { x: d.side === 1 ? d.x : d.x - DOOR, y: d.y }
/** Camerele de o parte și de alta a ușii; null înseamnă afară. */
const sides = (d: Door, find: (x: number, y: number) => RoomP | undefined): (RoomP | undefined)[] => d.axis === 'h' ? [find(d.x, d.y - 1), find(d.x, d.y)] : [find(d.x - 1, d.y), find(d.x, d.y)]

/** O verificare, cu locul din plan la care se referă. */
export interface Found extends Check { room?: string; door?: string; other?: string }
export function checkPlan(s: Sketch): Found[] {
  const out: Found[] = [], rs = rooms(s), set = new Set(s.walls), byCell = new Map(rs.flatMap(r => r.cells.map(c => [String(c), r] as const)))
  const find = (x: number, y: number) => byCell.get(`${x},${y}`), the = (r: RoomP) => r.kind ? KINDS[r.kind].the : 'O cameră fără nume'
  const add = (id: string, mark: Mark, label: string, why: string, o: Omit<Found, keyof Check> = {}) => out.push({ id, mark, label, why, ...o })
  if (rs.length === 1 && !s.walls.length) { add('gol', 'merge', 'Casa e o singură cameră', 'Trage pereți ca să o împarți: living, bucătărie, dormitor, baie și hol.'); return out }

  // programul
  const miss = (['living', 'bucatarie', 'dormitor', 'baie', 'hol'] as Kind[]).filter(k => !rs.some(r => r.kind === k)), anon = rs.filter(r => !r.kind)
  if (miss.length) add('program', 'merge', `Mai lipsește: ${miss.map(k => KINDS[k].name.toLowerCase()).join(', ')}`, anon.length ? 'Alege „Cameră”, apasă pe o încăpere și dă-i un nume.' : 'Casa asta mică are nevoie de cinci încăperi. Mai trage un perete.')
  else if (anon.length) add('nume', 'merge', 'O încăpere nu are nume', 'Fără nume nu știi ce ferestre și ce mărime îi trebuie.', { room: anon[0].id })
  else add('program', 'bun', 'Toate încăperile au un rol', 'Living, bucătărie, dormitor, baie și hol: atât îi trebuie unei case pentru doi.')
  if (s.walls.some(e => { const [x, y] = e.slice(1).split(',').map(Number); return e[0] === 'h' ? find(x, y - 1) === find(x, y) : find(x - 1, y) === find(x, y) }))
    add('capat', 'merge', 'Un perete se oprește în gol', 'Nu închide nicio cameră. Du-l până la alt perete sau șterge-l.')

  // ușile și drumul prin casă
  const links = s.doors.map(d => ({ d, ab: sides(d, find) })), entry = links.filter(l => isEntry(l.d))
  const walk = (skip: (r: RoomP) => boolean) => { const ok = new Set(entry.flatMap(l => l.ab.filter(r => r))), go = [...ok] as RoomP[]; while (go.length) { const r = go.pop()!; if (skip(r)) continue; for (const l of links) if (l.ab.includes(r)) for (const o of l.ab) if (o && !ok.has(o)) { ok.add(o); go.push(o) } } return ok }
  if (!entry.length) add('intrare', 'gresit', 'Casa nu are intrare', 'Pune o ușă într-un perete exterior. De acolo începe orice drum prin casă.')
  const all = walk(() => false), free = walk(r => r.kind === 'dormitor' || r.kind === 'baie')
  let lost = 0
  for (const r of rs) {
    if (!links.some(l => l.ab.includes(r))) { lost++; add(`u${r.id}`, 'gresit', `${the(r)} nu are ușă`, 'Încăperea e închisă din toate părțile. Pune o ușă spre hol.', { room: r.id }) }
    else if (entry.length && !all.has(r)) { lost++; add(`u${r.id}`, 'gresit', `Nu ajungi de la intrare: ${r.kind ? KINDS[r.kind].name.toLowerCase() : 'o cameră'}`, 'Urmează ușile cu degetul, de la intrare. Undeva drumul se oprește.', { room: r.id }) }
    else if (entry.length && !free.has(r)) { lost++; add(`u${r.id}`, 'merge', `${the(r)}: ajungi doar prin dormitor sau baie`, 'Merge pentru un dressing. Pentru restul casei înseamnă că trezești pe cineva la fiecare drum.', { room: r.id }) }
  }
  if (entry.length && !lost) add('drum', 'bun', 'Ajungi peste tot din hol', 'Niciun drum nu trece prin dormitor sau prin baie.')
  const doorName = (d: Door) => { if (isEntry(d)) return 'ușa de la intrare'; const k = sides(d, find).map(r => r?.kind), pick = (['baie', 'dormitor', 'camara', 'bucatarie', 'living', 'hol'] as Kind[]).find(x => k.includes(x)); return pick ? `ușa de la ${KINDS[pick].name.toLowerCase()}` : 'o ușă' }
  const cap = (t: string) => t[0].toUpperCase() + t.slice(1)
  let clash = 0
  s.doors.forEach((d, i) => {
    const a = swing(d)
    for (const o of s.doors.slice(i + 1)) { const b = swing(o); if (Math.abs(a.x - b.x) < DOOR && Math.abs(a.y - b.y) < DOOR) { clash++; add(`l${d.id}${o.id}`, 'gresit', `${cap(doorName(d))} lovește ${doorName(o)}`, 'Amândouă mătură același loc. Alege una și apasă „Întoarce”, până se deschide în altă parte.', { door: o.id, other: d.id }) } }
    // pereți care intră în locul ușii, din oricare parte a golului
    const m = d.axis === 'h' ? [E('v', d.x + 1, d.y), E('v', d.x + 1, d.y - 1)] : [E('h', d.x, d.y + 1), E('h', d.x - 1, d.y + 1)]
    const box = [[0, 0], [1, 0], [0, 1], [1, 1]].flatMap(([x, y]) => [x ? E('v', a.x + 1, a.y + y) : E('h', a.x + y, a.y + 1)])
    if ([...m, ...box].some(e => set.has(e))) { clash++; add(`p${d.id}`, 'gresit', `${cap(doorName(d))} dă într-un perete`, 'Îi trebuie un metru liber ca să se deschidă. Mut-o sau întoarce-o în partea cealaltă.', { door: d.id }) }
  })
  if (s.doors.length > 1 && !clash) add('usi', 'bun', 'Ușile se deschid fără să se lovească', 'Fiecare ușă are metrul ei liber.')

  // lumina și mărimile
  for (const w of s.wins) if (span(w, WIN).slice(1).some((_, i) => w.axis === 'h' ? set.has(E('v', w.x + i + 1, w.y ? H - 1 : 0)) : set.has(E('h', w.x ? W - 1 : 0, w.y + i + 1)))) { add(`g${w.id}`, 'gresit', 'Un perete se oprește într-o fereastră', 'Peretele trebuie să cadă pe zid, nu pe sticlă. Mută fereastra sau peretele.'); break }
  const wins = (r: RoomP) => s.wins.filter(w => w.axis === 'h' ? find(w.x + 1, w.y ? H - 1 : 0) === r : find(w.x ? W - 1 : 0, w.y + 1) === r).length
  let dark = 0, small = 0
  for (const r of rs) {
    if (!r.kind) continue
    const a = area(s, r), n = wins(r), need = r.kind === 'living' || r.kind === 'dormitor' || r.kind === 'bucatarie', pct = Math.round((n * WIN * U * WIN_H * 100) / a)
    if (need && !n) { dark++; add(`f${r.id}`, 'gresit', `${KINDS[r.kind].the} nu are fereastră`, 'Aici se stă, deci are nevoie de lumină și de aer. Pune o fereastră în peretele exterior.', { room: r.id }) }
    else if (need && pct < 10) { dark++; add(`f${r.id}`, 'merge', `${KINDS[r.kind].the}: fereastra e ${pct}% din pardoseală`, 'Sub 10% camera e întunecată. Reperul bun e 15-20%, deci mai pune o fereastră.', { room: r.id }) }
    else if (r.kind === 'baie' && !n) add(`f${r.id}`, 'merge', 'Baia nu are fereastră', 'Se poate, dar atunci îi trebuie un ventilator care scoate aburul afară.', { room: r.id })
    const min = MIN[r.kind]
    if (min && a < min) { small++; add(`m${r.id}`, 'gresit', `${KINDS[r.kind].the} are ${m2(a)} m²`, `Legea 114/1996 cere minimum ${String(min).replace('.', ',')} m² pentru o locuință de două persoane.`, { room: r.id }) }
    if (r.kind === 'hol') {
      const has = new Set(r.cells.map(String)), run = (x: number, y: number, dx: number, dy: number) => { let k = 1; for (const q of [1, -1]) for (let i = 1; has.has(`${x + dx * i * q},${y + dy * i * q}`); i++) k++; return k }
      const w = Math.min(...r.cells.map(([x, y]) => Math.min(run(x, y, 1, 0), run(x, y, 0, 1)))) * U
      if (w < 1.2) { small++; add(`h${r.id}`, 'gresit', `Holul are doar ${m2(w)} m lățime`, 'Minimul din Legea 114/1996 e 1,20 m. Pe caroiaj înseamnă trei pătrățele, adică 1,50 m.', { room: r.id }) }
    }
  }
  if (!miss.length && !dark) add('lumina', 'bun', 'Camerele au destulă lumină', 'Livingul, dormitorul și bucătăria au ferestre pe măsura lor.')
  if (!miss.length && !small) add('marimi', 'bun', 'Mărimile trec de minimul legal', 'Minimul e doar pragul de jos. Confortabil înseamnă de obicei mai mult.')

  // cotele de jos, scrise de om
  const c = [0, ...cuts(s), W], real = c.slice(1).map((b, i) => (b - c[i]) * U), mine = real.map((_, i) => parseM(s.cote[i] ?? ''))
  if (real.length > 1) {
    const sum = mine.reduce((a, b) => a + b, 0), eq = (a: number, b: number) => Math.abs(a - b) < 0.005
    if (mine.some(Number.isNaN)) add('cote', 'merge', 'Completează cotele de jos', 'Numără pătrățelele dintre pereți. Două pătrățele fac un metru.')
    else if (!eq(sum, W * U)) add('cote', 'gresit', `Cotele dau ${m2(sum)} m, casa are ${m2(W * U)} m`, 'Suma șirului trebuie să dea totalul. Numără din nou, bucată cu bucată.')
    else if (mine.some((v, i) => !eq(v, real[i]))) add('cote', 'gresit', 'Suma iese, dar cotele nu sunt la locul lor', 'Totalul corect nu e de ajuns. Compară fiecare cotă cu pătrățelele de deasupra ei.')
    else add('cote', 'bun', 'Cotele se adună corect', `${mine.map(m2).join(' + ')} = ${m2(W * U)} m.`)
  }
  return out
}

export const EMPTY: Sketch = { walls: [], doors: [], wins: [], names: [], cote: [] }
const D = (axis: Axis, x: number, y: number, side: 1 | -1, hinge: 0 | 1 = 0): Door => ({ id: `u${axis}${x},${y}`, axis, x, y, side, hinge }), F = (axis: Axis, x: number, y: number): Win => ({ id: `f${axis}${x},${y}`, axis, x, y })
export const GOOD: Sketch = {
  ...([[[0, 6], [W, 6]], [[6, 0], [6, 6]], [[12, 0], [12, 6]], [[10, 6], [10, H]]] as [P, P][]).reduce((s, [a, b]) => addWall(s, a, b), EMPTY),
  doors: [D('h', 8, 0, 1), D('v', 6, 3, -1), D('v', 12, 3, 1), D('h', 7, 6, 1), D('h', 10, 6, 1, 1)],
  wins: [F('h', 1, 0), F('h', 14, 0), F('v', 0, 9), F('h', 3, H), F('h', 12, H)],
  names: [{ x: 2, y: 2, kind: 'bucatarie' }, { x: 8, y: 3, kind: 'hol' }, { x: 14, y: 3, kind: 'baie' }, { x: 4, y: 10, kind: 'living' }, { x: 13, y: 10, kind: 'dormitor' }], cote: [],
}
/** Același plan, cu două uși care se lovesc și un dormitor fără fereastră. */
export const FAULTY: Sketch = { ...GOOD, doors: [D('h', 8, 0, 1), D('v', 6, 3, -1), D('v', 12, 3, -1), D('h', 7, 6, 1), D('h', 10, 6, -1, 1)], wins: GOOD.wins.filter(w => w.id !== `fh12,${H}`) }
