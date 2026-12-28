export type RoofType = 'doua-ape' | 'patru-ape' | 'o-apa' | 'terasa'
/** Învelitoarea contează la două și patru ape. La o apă panta mică cere mereu tablă, iar terasa nu are învelitoare. */
export type CoverType = 'tigla' | 'tabla'
export type WallType = 'caramida' | 'bca' | 'lemn'
export type InsulationType = 'eps' | 'vata' | 'fibra'
export type FacadeType = 'alb' | 'lemn' | 'caramida' | 'grafit'
export type HeatingType = 'pompa' | 'gaz' | 'peleti' | 'electric'
export type InteriorStyle = 'scandinav' | 'japandi' | 'cald' | 'grafic'
export type Annex = 'fara' | 'garaj' | 'pergola'

export interface HouseParams {
  seed: number
  /** dimensiuni interioare, în metri */
  width: number
  depth: number
  floors: 1 | 2
  roof: RoofType
  pitch: number
  cover: CoverType
  /** tabla de pe acoperiș continuă pe pereții lungi (vezi metalWalls) */
  coverDown: boolean
  /** peretele de vest e din sticlă până sub acoperiș, la ultimul nivel (vezi glassGable) */
  gableGlass: boolean
  /** coș din piatră și un volum îmbrăcat în piatră (vezi stone.ts) */
  stone: boolean
  /** terasă spre sud, cât toată lungimea casei */
  terrace: boolean
  /** balcon acoperit pe peretele de vest, la etaj (vezi hasBalcony) */
  balcony: boolean
  wall: WallType
  insulation: InsulationType
  insulationCm: number
  glazing: number
  facade: FacadeType
  heating: HeatingType
  floorHeating: boolean
  ventilation: boolean
  annex: Annex
  interior: InteriorStyle
}

export const DEFAULT_PARAMS: HouseParams = {
  seed: 7, width: 12.4, depth: 9, floors: 2, roof: 'doua-ape', pitch: 36, cover: 'tigla', coverDown: false, gableGlass: false, stone: false, terrace: false, balcony: false, wall: 'caramida', insulation: 'vata',
  insulationCm: 15, glazing: 0.65, facade: 'alb', heating: 'pompa', floorHeating: true, ventilation: true, annex: 'pergola', interior: 'japandi',
}

/** Casa-model din lecțiile despre plan: 10,80 × 8,80 m la exterior. Cifrele ei sunt scrise în lecții, nu le schimba. */
export const MODEL_HOUSE: HouseParams = { ...DEFAULT_PARAMS, width: 10, depth: 8 }

/** Casa are acoperiș negru din tablă fălțuită. */
export const metalRoof = (p: HouseParams) => p.cover === 'tabla' && (p.roof === 'doua-ape' || p.roof === 'patru-ape')
/** Tabla coboară și pe pereții lungi, cei de sub streșini. */
export const metalWalls = (p: HouseParams) => metalRoof(p) && p.coverDown && p.roof === 'doua-ape'

/** Doar acoperișul în două ape are fronton. */
export const glassGable = (p: HouseParams) => p.gableGlass && p.roof === 'doua-ape'

/** Balconul are nevoie de etaj. */
export const hasBalcony = (p: HouseParams) => p.balcony && p.floors === 2

export type HouseStyle = 'clasic' | 'nordic'
export const STYLES: Record<HouseStyle, string> = { clasic: 'Clasic', nordic: 'Nordic de munte' }

/** Ce face o casă nordică. Stilul nu se salvează: se citește din opțiuni, deci casele salvate înainte rămân cum erau. */
const NORDIC = { roof: 'doua-ape', cover: 'tabla', gableGlass: true, stone: true, terrace: true, facade: 'lemn' } as const
const PLAIN = { cover: 'tigla', coverDown: false, gableGlass: false, stone: false, terrace: false, balcony: false } as const
const has = (p: HouseParams, part: Partial<HouseParams>) => (Object.keys(part) as (keyof HouseParams)[]).every(k => p[k] === part[k])

/** Stilul unei case sau null, dacă are doar o parte din elementele nordice. */
export const styleOf = (p: HouseParams): HouseStyle | null => (has(p, NORDIC) ? 'nordic' : has(p, PLAIN) ? 'clasic' : null)

/** Ce se schimbă la alegerea unui stil. Mărimea, zidul, izolația și încălzirea rămân ale omului. */
export const STYLE_SET: Record<HouseStyle, Partial<HouseParams>> = {
  clasic: PLAIN,
  // tabla nu coboară pe pereți: ar ascunde lemnul și ar lua streșinile adânci
  nordic: { ...NORDIC, coverDown: false, balcony: true, pitch: 38, interior: 'scandinav' },
}

export const LIMITS = {
  width: (floors: 1 | 2): [number, number] => (floors === 1 ? [11, 18] : [9, 16]),
  depth: [8, 11] as [number, number],
  pitch: (r: RoofType): [number, number] => (r === 'o-apa' ? [6, 16] : r === 'terasa' ? [2, 2] : [22, 46]),
}

export const LABELS = {
  roof: { 'doua-ape': 'Două ape', 'patru-ape': 'Patru ape', 'o-apa': 'O apă', terasa: 'Terasă' } as Record<RoofType, string>,
  cover: { tigla: 'Țiglă', tabla: 'Tablă fălțuită' } as Record<CoverType, string>,
  wall: { caramida: 'Cărămidă', bca: 'BCA', lemn: 'Lemn' } as Record<WallType, string>,
  insulation: { eps: 'Polistiren', vata: 'Vată bazaltică', fibra: 'Fibră de lemn' } as Record<InsulationType, string>,
  facade: { alb: 'Tencuială albă', lemn: 'Lemn', caramida: 'Cărămidă', grafit: 'Grafit' } as Record<FacadeType, string>,
  heating: { pompa: 'Pompă de căldură', gaz: 'Centrală pe gaz', peleti: 'Peleți', electric: 'Electric' } as Record<HeatingType, string>,
  annex: { fara: 'Fără', garaj: 'Garaj', pergola: 'Pergolă' } as Record<Annex, string>,
  interior: { scandinav: 'Scandinav', japandi: 'Japandi', cald: 'Modern cald', grafic: 'Grafic' } as Record<InteriorStyle, string>,
}

export function mulberry(seed: number) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const clamp = (v: number, [a, b]: [number, number]) => Math.min(b, Math.max(a, v))
const r1 = (v: number) => Math.round(v * 10) / 10

/** Aduce orice combinație la ceva ce se poate construi. */
export function normalize(p: HouseParams): HouseParams {
  return { ...p, width: r1(clamp(p.width, LIMITS.width(p.floors))), depth: r1(clamp(p.depth, LIMITS.depth)), pitch: Math.round(clamp(p.pitch, LIMITS.pitch(p.roof))) }
}

export function randomHouse(seed: number): HouseParams {
  const r = mulberry(seed)
  const pick = <T,>(a: readonly T[]) => a[Math.floor(r() * a.length)]
  const floors = pick([1, 2, 2] as const)
  const roof = pick(['doua-ape', 'doua-ape', 'doua-ape', 'patru-ape', 'o-apa', 'terasa'] as const)
  const [a, b] = LIMITS.width(floors)
  const house = normalize({
    seed, floors, roof,
    width: a + r() * (b - a), depth: LIMITS.depth[0] + r() * (LIMITS.depth[1] - LIMITS.depth[0]),
    pitch: roof === 'o-apa' ? 8 + r() * 6 : 26 + r() * 18, cover: 'tigla', coverDown: false, gableGlass: false, stone: false, terrace: false, balcony: false,
    wall: pick(['caramida', 'bca', 'lemn'] as const), insulation: pick(['eps', 'vata', 'fibra'] as const),
    insulationCm: pick([10, 15, 20] as const), glazing: r1(0.35 + r() * 0.6), facade: pick(['alb', 'alb', 'lemn', 'caramida', 'grafit'] as const),
    heating: pick(['pompa', 'pompa', 'gaz', 'peleti'] as const), floorHeating: r() > 0.3, ventilation: r() > 0.4,
    annex: pick(['fara', 'garaj', 'pergola', 'pergola'] as const), interior: pick(['scandinav', 'japandi', 'cald', 'grafic'] as const),
  })
  // cam una din patru case e nordică; se trage la sfârșit, ca restul caselor să rămână cum erau
  if (r() >= 0.25) return house
  return normalize({ ...house, ...STYLE_SET.nordic, pitch: 32 + r() * 12, coverDown: r() < 0.25, balcony: floors === 2 && r() < 0.6, interior: pick(['scandinav', 'japandi', 'cald'] as const) })
}
