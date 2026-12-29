/** Formatul conținutului. Tot textul vizibil este în română, cu diacritice. */

export type ModuleId =
  | 'teren' | 'proiect' | 'fundatie' | 'structura' | 'pereti' | 'acoperis' | 'ferestre'
  | 'izolatii' | 'electric' | 'sanitare' | 'incalzire' | 'finisaje' | 'interior' | 'renovare'

/** Texturi desenate procedural în secțiuni și în biblioteca de materiale. */
export const TEXTURES = [
  'brick', 'hollowbrick', 'bca', 'concrete', 'reinforced', 'wood', 'clt', 'osb', 'eps', 'xps', 'mineralwool',
  'pur', 'cellulose', 'plaster', 'gypsum', 'tile', 'rooftile', 'soil', 'gravel', 'sand', 'membrane', 'metal',
  'copper', 'glass', 'pvc', 'air', 'screed', 'parquet', 'paint', 'stone', 'water', 'textile',
] as const
export type Texture = (typeof TEXTURES)[number]

/** Straturile pe care casa 3D le poate evidenția. */
export const HOUSE_LAYERS = [
  'teren', 'fundatie', 'structura', 'pereti', 'plansee', 'acoperis', 'ferestre', 'izolatie',
  'electric', 'sanitare', 'incalzire', 'ventilatie', 'finisaje', 'mobilier',
] as const
export type HouseLayer = (typeof HOUSE_LAYERS)[number]

/** Laboratoarele interactive la care o lecție poate trimite. */
export const LABS = [
  'perete',    // pui straturi într-un perete, vezi U, cost și unde apare condensul
  'incalzire', // compari cost de instalare și cost pe an pentru sistemele de încălzire
  'electric',  // împarți consumatori pe circuite, alegi cablu și siguranță
  'scurgere',  // panta țevii de scurgere: prea mică, bună, prea mare
  'beton',     // calculezi volumul de beton, saci, apă și raportul apă/ciment
  'camera',    // așezi mobila într-o cameră și verifici distanțele de trecere
  'plan',      // desenezi pe caroiaj planul unei case mici și afli ce ai greșit
] as const
export type LabId = (typeof LABS)[number]

/** Straturile unui plan, în ordinea în care se desenează. */
export const PLAN_LAYERS = ['foaie', 'amprenta', 'pereti', 'goluri', 'scara', 'cote', 'nume', 'mobila'] as const
export type PlanLayer = (typeof PLAN_LAYERS)[number]

export type Figure =
  /** Secțiune prin straturi, în ordine: de la exterior spre interior sau de sus în jos. */
  | { kind: 'layers'; direction: 'horizontal' | 'vertical'; from: string; to: string
      layers: { name: string; mm: number; texture: Texture; note?: string }[] }
  /** Bare comparative; `best` spune dacă valoarea mică sau mare e mai bună. */
  | { kind: 'bars'; title: string; unit: string; best: 'low' | 'high' | 'none'; rows: { label: string; value: number }[] }
  /** Pași în ordine reală (nu listă de idei). */
  | { kind: 'sequence'; steps: { title: string; detail: string; icon?: string }[] }
  /** Planul casei-model, desenat până la un strat; ultimul strat e evidențiat. */
  | { kind: 'plan'; title: string; upTo: PlanLayer }

/** Desenele pașilor, din `src/ui/desene/`. */
export type PicId = 'verificari' | 'limite' | 'pot' | 'loturi' | 'fundatie' | 'oferta' | 'taietura' | 'masuri' | 'perete' | 'pereti' | 'soare' | 'arc' | 'baie'
  | 'greutate' | 'talpa' | 'fisura' | 'inghet' | 'fundatii' | 'colt'
  | 'autobuz' | 'forte' | 'rama' | 'armatura' | 'portant' | 'zid'
  | 'ploaie' | 'acoperis' | 'doua' | 'margini' | 'pata' | 'silicon'
  | 'laturi' | 'umbrire' | 'geam' | 'tripan' | 'izolatie'
  | 'fierbator' | 'curent' | 'protectii' | 'masina' | 'scurgere' | 'chiuveta' | 'siguranta'
  | 'ger' | 'pierderi' | 'podul' | 'tur' | 'aer' | 'dormitor' | 'oferte'
  | 'valuri' | 'tencuiala' | 'ordine' | 'uscare' | 'dus' | 'lumina' | 'prize'
  | 'igrasie' | 'fisuri' | 'azbest' | 'tine' | 'grosime' | 'gaz' | 'reguli' | 'casaveche'

/** Textele acceptă doar **bold**. Fără alt markdown, fără HTML, fără emoji. */
export type Step = StepBase & {
  pic?: PicId           // desenul pasului
  icons?: string[]      // câte o iconiță pentru fiecare rând, în ordinea din conținut
  chapter?: ModuleId    // capitolul din care se explică termenii, dacă nu e cel al lecției
}
type StepBase =
  | { type: 'text'; title: string; body: string[]; figure?: Figure }        // body = 1-3 paragrafe scurte
  | { type: 'facts'; title: string; rows: { label: string; value: string; note?: string }[] }
  | { type: 'house'; title: string; layer: HouseLayer; body: string[] }     // casa 3D cu stratul evidențiat
  | { type: 'lab'; title: string; lab: LabId; mission: string }             // ce are de încercat în laborator
  | { type: 'choice'; question: string; options: { text: string; correct: boolean; why: string }[] }   // 3-4 opțiuni, exact una corectă
  | { type: 'order'; question: string; items: string[]; why: string }       // items în ordinea CORECTĂ, 4-6
  | { type: 'match'; question: string; pairs: { left: string; right: string }[]; why: string } // 3-5 perechi, texte scurte
  | { type: 'estimate'; question: string; min: number; max: number; step: number; unit: string; answer: number; tolerance: number; why: string }
  | { type: 'scenario'; situation: string; question: string
      options: { text: string; result: 'bun' | 'merge' | 'gresit'; outcome: string }[] } // 3 opțiuni, cel puțin una 'bun'

export interface Source { title: string; url: string }

export interface Lesson {
  id: string            // kebab-case, unic, prefixat cu modulul: 'pereti-caramida-sau-bca'
  title: string         // formulat ca întrebare sau acțiune concretă, max 60 caractere
  minutes: number
  goal: string          // „La final știi să ...”
  steps: Step[]         // 8-11 pași; alternează explicație și exercițiu
  remember: string[]    // 3 idei de reținut
  sources: Source[]     // pagini deschise sau găsite efectiv prin căutare
  hook?: string         // doar la lecțiile gratuite: întrebarea la care răspund lecțiile plătite
}

export interface Module {
  id: ModuleId
  title: string
  summary: string       // 1-2 propoziții
  layer: HouseLayer     // stratul din casa 3D care reprezintă modulul
  lessons: Lesson[]
  glossary: { term: string; def: string }[] // 8-16 termeni de șantier
}

export type MaterialCategory =
  | 'zidarie' | 'structura' | 'izolatie' | 'hidroizolatie' | 'acoperis' | 'tamplarie' | 'pereti-finisaj'
  | 'pardoseli' | 'instalatii-electrice' | 'instalatii-sanitare' | 'incalzire'

export interface Material {
  id: string
  name: string
  category: MaterialCategory
  texture: Texture
  summary: string          // o propoziție: ce e și de ce contează
  about: string            // 2-4 propoziții
  pros: string[]           // 3-5
  cons: string[]           // 3-5
  useWhen: string[]        // 2-3
  avoidWhen: string[]      // 2-3
  mistakes: string[]       // 2-3 greșeli de montaj sau de alegere
  specs: { label: string; value: string }[] // 3-6 valori tehnice
  lambda?: number          // W/mK, dacă are sens
  price: { min: number; max: number; unit: string } // lei, orientativ, material fără manoperă dacă nu scrie altfel în unit
  lifespan: string
  /** 1 = slab, 5 = foarte bun. `cost`: 5 = ieftin. */
  scores: { cost: number; durability: number; insulation: number; ease: number; eco: number }
  alternatives: string[]   // id-uri de materiale
  sources: Source[]
}

export interface Comparison {
  id: string
  question: string         // „Cărămidă sau BCA?”
  module: ModuleId
  short: string            // răspunsul scurt, 1-2 propoziții, cu o poziție clară
  criteria: string[]       // 4-6 criterii
  /** criteriile care cântăresc mult în cazul din `short`; de aici pornește punctajul */
  start?: string[]
  options: { name: string; materialId?: string; texture: Texture; scores: number[]; pros: string[]; cons: string[]; pickIf: string }[] // scores 1-5, aceeași ordine ca criteria
}
