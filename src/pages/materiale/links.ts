import { COMPARISONS, moduleOf } from '../../content/index.ts'
import type { Material } from '../../content/types.ts'
import { FREE } from '../../lib/drum.ts'
import { MODULE_OF } from './parts.tsx'
import { fold } from './text.ts'

/** Cum i se spune materialului în lecții, unde numele din fișă e prea lung ca să apară întocmai. */
const SPOKEN: Record<string, string> = {
  eps: '\\beps\\b(?! grafitat)', 'vata-bazaltica': 'vat[ae] (minerala )?bazaltic', 'pur-spuma': '\\bpur\\b|\\bpir\\b|poliuretan', 'bariera-vapori': 'barier[ae] de vapori', 'fibra-lemn': 'fibr[ae] de lemn',
  'caramida-goluri': 'caramid[ai](?! plin)', 'caramida-plina': 'caramid[ai] plin', 'bloc-beton': 'boltar', 'otel-beton': 'otel[- ]beton|armatur', 'lemn-structural': 'lemn structural|structura (de|din) lemn|grinzi (de|din) lemn|\\bkvh\\b', clt: '\\bclt\\b', 'structura-metalica-usoara': 'structur[ai] metalic|profile metalice', osb: '\\bosb\\b', bca: '\\bbca\\b',
  'tigla-ceramica': 'tigl[ae] ceramic', 'tigla-metalica': 'tigl[ae] metalic', 'tabla-faltuita': 'faltuit', 'sindrila-bituminoasa': 'sindril', 'membrana-epdm': '\\bepdm\\b', 'membrana-bituminoasa': 'membran[ae] bituminoas',
  'cablu-cupru': 'cablu|conductor', 'tub-protectie': '\\btub(uri)?\\b', 'siguranta-automata': 'sigurant[ae] automat|\\bmcb\\b', 'diferential-rcd': 'diferential|\\brcd\\b', 'tablou-electric': '\\btablou', 'panouri-fotovoltaice': 'fotovoltaic', 'baterie-stocare': 'baterie de|stocare',
  'teava-ppr': '\\bppr\\b', 'teava-pex': '\\bpex\\b', 'teava-multistrat': 'multistrat', 'teava-cupru': 'tevi (de|din) cupru|teava (de|din) cupru', 'teava-inox': '\\binox\\b', 'teava-pvc-scurgere': 'scurgere', 'rezervor-incastrat': 'rezervor', 'boiler-termodinamic': 'termodinamic',
  'centrala-gaz-condensatie': 'condensatie|condensare|central[ae] pe gaz', 'pompa-caldura-aer-apa': 'pomp[ae] de caldura', 'pompa-caldura-sol-apa': 'sol-apa', 'centrala-peleti': 'peleti', 'semineu-lemne': 'semineu', 'aer-conditionat-inverter': 'aer conditionat|inverter', 'incalzire-pardoseala': 'incalzire(a)? (in|prin) pardoseala', 'radiator-otel': 'radiato', 'radiator-aluminiu': 'radiato', 'ventilatie-recuperare': 'recuperare',
  'tencuiala-ciment-var': 'ciment-var', 'tencuiala-ipsos': 'tencuial[ae] (pe baza )?(de|pe) ipsos|\\bipsos', 'tencuiala-var': 'tencuial[ae] de var', 'tencuiala-lut': '\\blut\\b', glet: '\\bglet', 'vopsea-lavabila': 'lavabil', 'vopsea-silicatica': 'silicatic', 'gips-carton': 'gips-carton', 'gresie-portelanata': 'gresie|gresia', 'parchet-masiv': 'parchet (din )?(masiv|stejar)|parchet', 'parchet-laminat': 'laminat', 'parchet-triplustratificat': 'triplustratificat', 'spc-lvt': '\\bspc\\b|\\blvt\\b', 'sapa-ciment': '\\bsap[ae]\\b',
  'pal-melaminat': '\\bpal\\b', 'mdf-vopsit': '\\bmdf\\b', 'furnir-lemn-masiv': 'furnir', 'blat-hpl': '\\bhpl\\b|\\bblat', 'blat-cuart-compozit': 'cuart|\\bblat', 'piatra-sinterizata': 'sinterizat|\\bblat',
  'tamplarie-pvc': '\\bpvc\\b', 'tamplarie-lemn': 'ferestr[ae] (de|din) lemn|lemn stratificat', 'tamplarie-aluminiu': 'aluminiu', 'tamplarie-lemn-aluminiu': 'lemn-aluminiu', 'geam-tripan': 'tripan',
}
const MOBILIER = /^(pal|mdf|furnir|blat|piatra-sint)/
let corpus: { l: (typeof FREE)[number]; title: string; text: string }[] | undefined
/** Lecțiile gratuite în care materialul chiar apare; dacă nu e nicăieri, cea din modulul potrivit. */
export function lessonsFor(m: Material) {
  corpus ??= FREE.map(l => ({ l, title: fold(l.title), text: fold(JSON.stringify([l.goal, l.steps, l.remember])) }))
  const re = new RegExp(SPOKEN[m.id] ?? fold(m.name.split(' (')[0]).replace(/[^a-z0-9 -]/g, '.'), 'g'), home = MOBILIER.test(m.id) ? 'interior' : MODULE_OF[m.category], near = (l: (typeof FREE)[number]) => l.module === moduleOf(home)
  const seen = corpus.map(c => ({ l: c.l, n: (c.title.match(re)?.length ?? 0) * 8 + (c.text.match(re)?.length ?? 0) })).filter(x => x.n), strong = seen.filter(x => x.n > 1 && (x.n > 3 || near(x.l)))
  const at = (x: (typeof seen)[number]) => x.n + (near(x.l) ? 2 : 0), found = (strong.length ? strong : seen).sort((a, b) => at(b) - at(a)).slice(0, strong.length ? 3 : 1)
  return found.length ? { found: true, lessons: found.map(x => x.l) } : { found: false, lessons: FREE.filter(near) }
}
export const comparisonsFor = (id: string) => COMPARISONS.filter(c => c.options.some(o => o.materialId === id))
