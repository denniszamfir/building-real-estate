import { DEFAULT_PARAMS, LABELS, normalize, type HouseParams } from '../engine/params.ts'

export interface Card { box: number; due: number }
/** Ce se ține minte în browser și ce intră în fișierul de progres. */
export interface Saved { params: HouseParams; done: Record<string, number>; cards: Record<string, Card>; at: Record<string, number> }
export type Read = { ok: true; saved: Saved } | { ok: false; why: string }

const APP = 'prispa', VERSION = 1
/** Un an întreg de progres are câteva zeci de KB; ce trece de atât nu e fișierul nostru. */
export const MAX_BYTES = 1_000_000
const NOT_OURS = 'Fișierul ăsta nu e un progres salvat din Prispa. Caută unul care începe cu „prispa-progres”.'
const BROKEN = 'Fișierul e stricat sau incomplet, așa că nu l-am încărcat. Salvează-l din nou pe calculatorul de pe care vii.'
const NEWER = 'Fișierul vine dintr-o versiune mai nouă a aplicației. Reîncarcă pagina și încearcă din nou.'

export const fileName = (d = new Date()) => `prispa-progres-${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}.json`
export const write = ({ params, done, cards, at }: Saved) => JSON.stringify({ app: APP, version: VERSION, params, done, cards, at }, null, 1)

type Obj = Record<string, unknown>
const isObj = (v: unknown): v is Obj => typeof v === 'object' && v !== null && !Array.isArray(v)
const isNum = (v: unknown, a = 0, b = Infinity): v is number => typeof v === 'number' && Number.isFinite(v) && v >= a && v <= b
const isInt = (v: unknown, a = 0, b = Infinity): v is number => isNum(v, a, b) && Number.isInteger(v)
const every = (v: unknown, ok: (x: unknown) => boolean): v is Obj => isObj(v) && Object.values(v).every(ok)

function house(raw: unknown): HouseParams | null {
  if (!isObj(raw)) return null
  // fișierele mai vechi nu știu de învelitoare, de frontonul din sticlă, de piatră, de terasă și de balcon
  const p: Obj = { cover: DEFAULT_PARAMS.cover, coverDown: DEFAULT_PARAMS.coverDown, gableGlass: DEFAULT_PARAMS.gableGlass, stone: DEFAULT_PARAMS.stone, terrace: DEFAULT_PARAMS.terrace, balcony: DEFAULT_PARAMS.balcony, ...raw }
  const named = Object.entries(LABELS).every(([k, l]) => typeof p[k] === 'string' && Object.hasOwn(l, p[k]))
  if (!named || !isInt(p.seed) || (p.floors !== 1 && p.floors !== 2) || ![p.width, p.depth, p.pitch].every(v => isNum(v)) || !isNum(p.insulationCm, 5, 30) || !isNum(p.glazing, 0.2, 1) || typeof p.floorHeating !== 'boolean' || typeof p.ventilation !== 'boolean' || typeof p.coverDown !== 'boolean' || typeof p.gableGlass !== 'boolean' || typeof p.stone !== 'boolean' || typeof p.terrace !== 'boolean' || typeof p.balcony !== 'boolean') return null
  const { seed, width, depth, floors, roof, pitch, cover, coverDown, gableGlass, stone, terrace, balcony, wall, insulation, insulationCm, glazing, facade, heating, floorHeating, ventilation, annex, interior } = p as unknown as HouseParams
  return normalize({ seed, width, depth, floors, roof, pitch, cover, coverDown, gableGlass, stone, terrace, balcony, wall, insulation, insulationCm, glazing, facade, heating, floorHeating, ventilation, annex, interior })
}

/** Citește un fișier de progres. Ori e bun cu totul, ori nu se încarcă nimic din el. */
export function read(text: string): Read {
  let f: unknown
  try { f = JSON.parse(text.replace(/^\uFEFF/, '')) } catch { return { ok: false, why: text.includes(`"app": "${APP}"`) ? BROKEN : NOT_OURS } }
  if (!isObj(f) || f.app !== APP) return { ok: false, why: NOT_OURS }
  if (isInt(f.version) && f.version > VERSION) return { ok: false, why: NEWER }
  const params = house(f.params)
  if (f.version !== VERSION || !params || !every(f.done, v => isNum(v)) || !every(f.at, v => isInt(v)) || !every(f.cards, c => isObj(c) && isInt(c.box, 0, 4) && isNum(c.due))) return { ok: false, why: BROKEN }
  return { ok: true, saved: { params, done: f.done as Saved['done'], cards: f.cards as unknown as Saved['cards'], at: f.at as Saved['at'] } }
}
