import type { Lesson, Module, ModuleId, Step } from './types.ts'

/**
 * Lecțiile gratuite: lecții noi, făcute din pașii celor existente, care rămân neschimbate.
 * Un pas se ia după lecție și număr (de la 1); dacă tipul lui nu e cel așteptat, se oprește aici, nu pe ecran.
 */
const from = (m: Module) => {
  const L = (id: string) => { const l = m.lessons.find(l => l.id === id); if (!l) throw new Error(`lipsește lecția ${id}`); return l }
  return {
    S: <T extends Step['type']>(id: string, n: number, type: T) => { const s = L(id).steps[n - 1]; if (s?.type !== type) throw new Error(`${id}#${n} nu e ${type}`); return s as Extract<Step, { type: T }> },
    src: (id: string, ...titles: string[]) => titles.map(t => { const s = L(id).sources.find(s => s.title.startsWith(t)); if (!s) throw new Error(`${id}: lipsește sursa ${t}`); return s }),
  }
}

function teren(m: Module): Lesson {
  const { S, src } = from(m)
  const B = 'teren-buget-pe-etape', A = 'teren-alegere-si-geotehnic', C = 'teren-acte-in-ordine'
  const loturi = S(A, 10, 'scenario')
  const buget = S(B, 1, 'estimate'), acte = S(A, 9, 'match'), facts = S(A, 3, 'facts'), vecin = S(C, 4, 'choice')
  return {
    id: 'teren-gratuit', title: 'Ce faci înainte să construiești?', minutes: 11, hook: 'Cum împarți banii pe etape?',
    goal: 'La final știi ce verifici înainte să cumperi un teren, ce acte îți trebuie ca să construiești și cam câți bani pregătești în total.',
    steps: [
      { ...buget, question: 'O casă de 120 mp, gata să intri cu mobila. Câți bani crezi că pregătești, cu tot cu o rezervă, fără teren?', min: 300, max: 2000, tolerance: 150, why: 'Am socotit 6.500 lei/mp, o estimare pentru 2026, dintr-un interval de 5.300-8.000 lei. ' + buget.why },
      { type: 'text', title: 'Trei verificări, de la ieftin la scump', pic: 'verificari', body: [
        'Începi cu verificarea cea mai ieftină. **Extrasul de carte funciară** arată proprietarul, suprafața și sarcinile, de exemplu o ipotecă. **Certificatul de urbanism** vine de la primărie și spune ce se poate construi. **Studiul geotehnic** spune ce ține pământul și cât de adânc fundezi. Dacă o verificare pică, nu mai plătești pentru următoarea.',
        '**Planul topografic**, făcut de un topograf, arată limitele exacte. **Intravilan** înseamnă că terenul e în limita localității, nu că poți construi orice. **Antecontractul** e promisiunea scrisă de a cumpăra mai târziu, în anumite condiții.',
      ] },
      { ...acte, icons: ['banca', 'etaj', 'sapa', 'limita'], why: acte.why.replace('umplutură de 3 m,', 'umplutură de 3\u00a0m, adică pământ adus,') },
      { ...facts, pic: 'limite', title: 'Cât loc are casa', rows: facts.rows.filter(r => r.label !== 'CUT') },
      { ...S(A, 4, 'estimate'), pic: 'pot' },
      { ...loturi, pic: 'loturi', situation: loturi.situation.replace('front de 11 m', '11 m la stradă').replace('front de 20 m', '20 m la stradă'), options: loturi.options.map(o => ({ ...o, outcome: o.outcome.replace('Un front de 20 m lasă', 'Cei 20 m la stradă lasă') })) },
      { type: 'text', title: 'Drumul actelor', body: ['Fiecare act îl pregătește pe următorul. Regulile sunt din Legea 169/2026, valabilă din 25 august 2026.'], figure: { kind: 'sequence', steps: [
        { title: 'Certificat de urbanism', icon: 'act', detail: 'Cel mult 15 zile lucrătoare.' },
        { title: 'Studii de teren', icon: 'teren', detail: 'Topografic și geotehnic.' },
        { title: 'PAC și avize', icon: 'proiect', detail: 'Proiectul pentru autorizare și acordurile cerute de la instituții.' },
        { title: 'Autorizație de construire', icon: 'stampila', detail: 'Cel mult 30 de zile de la dosarul complet.' },
        { title: 'Proiect tehnic și anunț de începere', icon: 'anunt', detail: 'Fără proiect tehnic nu ai voie să începi.' },
        { title: 'Execuție cu diriginte', icon: 'santier', detail: 'Specialistul autorizat care verifică lucrarea pentru tine.' },
        { title: 'Recepție și intabulare', icon: 'cheie', detail: 'Casa e verificată, apoi înscrisă în cartea funciară.' },
      ] } },
      { ...vecin, pic: 'fundatie', options: vecin.options.map(o => ({ ...o, why: o.why.replace('procedura de notificare.', 'procedura de notificare, o cale mai simplă pentru unele case de la sat.') })) },
      { ...S(C, 7, 'order'), icons: ['act', 'teren', 'proiect', 'stampila', 'anunt', 'gata'] },
      { ...S(A, 1, 'scenario'), pic: 'oferta' },
    ],
    remember: [
      'Verifici terenul înainte să plătești: carte funciară, certificat de urbanism, studiu geotehnic.',
      'Certificatul de urbanism informează. Autorizația îți dă voie să construiești.',
      'La buget pui deoparte și o rezervă de 10-20%.',
    ],
    sources: [...src(A, 'Kehaiyan', 'Codul civil, art. 612', 'Codul civil, art. 615'), ...src(C, 'Legea 169', 'Hauze', 'SmartAC'), ...src(B, 'Facetotibanii', 'Sigromid', 'Financiarul', 'Brig', 'Materiale.online')],
  }
}

function proiect(m: Module): Lesson {
  const { S, src } = from(m)
  const P = 'proiect-citesti-un-plan', U = 'proiect-usi-ferestre-scara', O = 'proiect-spatii-si-soare', baie = S(P, 7, 'scenario')
  return {
    id: 'proiect-gratuit', title: 'Cum citești planul unei case?', minutes: 11, hook: 'Desenează-ți planul și află ce ai greșit',
    goal: 'La final știi să citești un plan simplu, să așezi camerele după soare și să prinzi o ușă pusă prost înainte să construiești.',
    steps: [
      { ...S(U, 1, 'choice'), pic: 'arc' },
      { type: 'text', title: 'Planul e casa tăiată cu un cuțit', pic: 'taietura', body: [
        'Imaginează-ți că tai casa orizontal, pe la mijlocul ferestrelor, dai jos partea de sus și privești de deasupra. Acesta e **planul**. Pereții tăiați se desenează gros.',
        '**Ușa** e un gol în perete, cu foaia desenată deschisă. **Fereastra** e un gol închis cu linii subțiri. Un gol fără nimic e o trecere. La **scară**, fiecare linie e marginea unei trepte, iar săgeata arată încotro urci.',
      ] },
      { ...S(U, 9, 'match'), icons: ['sim-usa', 'sim-fereastra', 'sim-trecere', 'sim-scara'] },
      { type: 'text', title: 'Cât de mare e, de fapt', pic: 'masuri', body: [
        '**Scara desenului** spune de câte ori e micșorată casa. La 1:50, 1 cm pe hârtie înseamnă 50 cm în realitate.',
        '**Secțiunea** e alt desen: taie casa de sus în jos și arată înălțimile. Săgeata cu N arată **nordul**. Un proiect se citește de la mare la mic, cu detaliile la urmă.',
      ] },
      { ...S(P, 1, 'estimate'), pic: 'perete' },
      (c => ({ ...c, question: c.question.replace('Casa-model are', 'O casă are'), pic: 'pereti' as const }))(S('proiect-pereti-in-plan', 4, 'choice')),
      { type: 'facts', title: 'Soarele alege locul camerelor', pic: 'soare', rows: [
        { label: 'Sud', value: 'Soare iarna, umbră vara', note: 'Iarna soarele stă jos și intră adânc în casă. Vara stă sus, iar streașina umbrește fereastra.' },
        { label: 'Est', value: 'Lumină dimineața, răcoare seara' },
        { label: 'Vest', value: 'Căldură după-amiaza', note: 'Vara soarele stă jos și încălzește camera. Ai nevoie de umbrire afară, de exemplu jaluzele.' },
        { label: 'Nord', value: 'Lumină rece', note: 'Iarna nu bate soarele direct. Aici pui spațiile unde stai puțin.' },
      ] },
      { ...S(O, 3, 'match'), icons: ['living', 'pat', 'camara', 'apus'] },
      { ...S(P, 8, 'order'), icons: ['nord', 'usa', 'rigla', 'inaltime', 'materiale'] },
      { ...baie, pic: 'baie', options: baie.options.map(o => ({ ...o, outcome: o.outcome.replace('cu buiandrug și țevi lângă ea', 'cu buiandrug, adică grinda mică de deasupra ei, și țevi lângă ea') })) },
    ],
    remember: ['La 1:50, un centimetru pe hârtie înseamnă jumătate de metru în casă.', 'Arcul ușii arată locul care trebuie să rămână liber.', 'Livingul spre sud, dormitoarele spre est, spațiile tehnice spre nord, umbrire afară la vest.'],
    sources: [...src(P, 'OAR', 'Planex', 'Proiect de rezistență'), ...src(O, 'Atecton', 'Radu Negoiță')],
  }
}

function fundatie(m: Module): Lesson {
  const { S, src } = from(m)
  const C = 'fundatie-de-ce-sta-casa', T = 'fundatie-talpi-radier-piloti'
  return {
    id: 'fundatie-gratuit', title: 'Pe ce stă casa ta?', minutes: 9, hook: 'Cum recunoști un beton bun?',
    goal: 'La final știi ce face o fundație, de ce coboară sub pământul care îngheață și ce fundație se potrivește terenului tău.',
    steps: [
      // glisorul pornește de la mijloc: cu 400 la capăt, răspunsul ar fi bun fără să miști nimic
      { ...S(C, 1, 'estimate'), max: 800, pic: 'greutate' },
      { type: 'text', title: 'Fundația e o talpă de zăpadă', pic: 'talpa', body: [
        'Pe zăpadă, bocancul se afundă, dar racheta de zăpadă nu. Greutatea ta e aceeași, doar că se împarte pe mai mult loc. Fundația face la fel: ia greutatea din pereți și o împarte pe destul pământ. De aceea **talpa** e mai lată decât zidul.',
        'Pământul se strânge puțin sub orice casă, iar casa coboară câțiva milimetri. Asta se numește **tasare**. Important e să coboare la fel peste tot.',
      ] },
      { ...S(C, 3, 'choice'), pic: 'fisura' },
      { type: 'text', title: 'De ce sapi mai jos decât îngheață pământul', pic: 'inghet', body: [
        'Apa din pământ își mărește volumul când îngheață. O talpă pusă prea sus e ridicată iarna și lăsată primăvara, inegal, an de an.',
        'Așa că talpa coboară sub **adâncimea de îngheț**, până în pământ curat, neatins de săpături. În România, gerul ajunge cam la 70-\u2060110\u00a0cm, după zonă. Cota exactă o dau geotehnicianul, adică specialistul în pământuri, și inginerul de structură.',
      ] },
      { type: 'facts', title: 'Patru feluri de fundație', pic: 'fundatii', rows: [
        { label: 'Tălpi continue', value: 'Fâșii de beton sub pereți', note: 'Pentru teren bun, aproape de suprafață. Pe talpă urcă elevația, peretele de fundație, legat sus cu o centură de beton armat.' },
        { label: 'Radier', value: 'O placă sub toată casa', note: 'Pentru pământ slab, dar la fel peste tot.' },
        { label: 'Piloți', value: 'Coloane până la stratul tare', note: 'Când terenul bun e prea jos ca să sapi până la el.' },
        { label: 'Fundații izolate', value: 'Câte un bloc sub fiecare stâlp', note: 'Pentru construcții ușoare, pe stâlpi.' },
      ] },
      { ...S(T, 6, 'match'), icons: ['tare', 'moale', 'straturi', 'pergola'] },
      { ...S(T, 9, 'order'), icons: ['limita', 'sapa', 'lupa', 'armatura', 'beton'] },
      { ...S(C, 9, 'scenario'), pic: 'colt' },
    ],
    remember: ['Fundația împarte greutatea casei pe destul pământ, iar terenul decide felul ei.', 'Talpa coboară sub adâncimea de îngheț și stă pe pământ natural, nu pe umplutură.', 'Tasarea inegală crapă casa, nu tasarea în sine.'],
    sources: [...src(C, 'Studiu despre', 'Metodic', 'Assessment', 'Ce află'), ...src(T, 'Tipuri de sol', 'Îndrumar de proiectare: fundații pe piloți', 'Îndrumar de proiectare: radiere')],
  }
}

const FREE: Partial<Record<ModuleId, (m: Module) => Lesson>> = { teren, proiect, fundatie }
/** Pune lecția gratuită prima în modulul ei. */
export const withFree = (m: Module): Module => { const make = FREE[m.id]; return make ? { ...m, lessons: [make(m), ...m.lessons] } : m }
