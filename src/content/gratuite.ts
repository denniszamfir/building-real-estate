import type { Lesson, Module, ModuleId, Step } from './types.ts'

/**
 * Lecțiile gratuite: lecții noi, făcute din pașii celor existente, care rămân neschimbate.
 * `from` ia pași și surse din lecțiile existente, și pentru lecțiile plătite din `platite/`.
 * Un pas se ia după lecție și număr (de la 1); dacă tipul lui nu e cel așteptat, se oprește aici, nu pe ecran.
 */
export const from = (mods: Module[]) => {
  const L = (id: string) => { const l = mods.flatMap(m => m.lessons).find(l => l.id === id); if (!l) throw new Error(`lipsește lecția ${id}`); return l }
  return {
    S: <T extends Step['type']>(id: string, n: number, type: T) => { const s = L(id).steps[n - 1]; if (s?.type !== type) throw new Error(`${id}#${n} nu e ${type}`); return s as Extract<Step, { type: T }> },
    src: (id: string, ...titles: string[]) => titles.map(t => { const s = L(id).sources.find(s => s.title.startsWith(t)); if (!s) throw new Error(`${id}: lipsește sursa ${t}`); return s }),
  }
}

function teren(mods: Module[]): Lesson {
  const { S, src } = from(mods)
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

function proiect(mods: Module[]): Lesson {
  const { S, src } = from(mods)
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
        '**Secțiunea** e alt desen: taie casa de sus în jos și arată înălțimile. Acolo verifici că treptele scării sunt egale: pe una mai înaltă cu 2 cm te împiedici. Săgeata cu N arată **nordul**. Un proiect se citește de la mare la mic, cu detaliile la urmă.',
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
    sources: [...src(P, 'OAR', 'Planex', 'Proiect de rezistență'), ...src('proiect-prima-casa', 'NP 063-2002'), ...src(O, 'Atecton', 'Radu Negoiță')],
  }
}

function fundatie(mods: Module[]): Lesson {
  const { S, src } = from(mods)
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
        'Așa că talpa coboară sub **adâncimea de îngheț**, până în pământ curat, neatins de săpături. În România, gerul ajunge cam la 70-\u2060110\u00a0cm, după zonă. Cota exactă o dau geotehnicianul, adică specialistul în pământuri, și inginerul de structură. Tubul de drenaj, care duce apa departe de casă, stă lângă talpă, niciodată mai jos decât ea.',
      ] },
      { type: 'facts', title: 'Patru feluri de fundație', pic: 'fundatii', rows: [
        { label: 'Tălpi continue', value: 'Fâșii de beton sub pereți', note: 'Pentru teren bun, aproape de suprafață. Pe talpă urcă elevația, peretele de fundație, legat sus cu o centură de beton armat.' },
        { label: 'Radier', value: 'O placă sub toată casa', note: 'Pentru pământ slab, dar la fel peste tot.' },
        { label: 'Piloți', value: 'Coloane până la stratul tare', note: 'Când terenul bun e prea jos ca să sapi până la el.' },
        { label: 'Fundații izolate', value: 'Câte un bloc sub fiecare stâlp', note: 'Pentru construcții ușoare, pe stâlpi.' },
      ] },
      { ...S(T, 6, 'match'), icons: ['tare', 'moale', 'straturi', 'pergola'] },
      { ...S(T, 9, 'order'), icons: ['limita', 'sapa', 'lupa', 'armatura', 'beton'], why: 'Terenul se verifică înainte de beton, cât se mai vede. **Popii**, stâlpii provizorii de sub o placă, stau până confirmă inginerul că betonul e întărit. Altfel, placa poate ceda.' },
      { ...S(C, 9, 'scenario'), pic: 'colt' },
    ],
    remember: ['Fundația împarte greutatea casei pe destul pământ, iar terenul decide felul ei.', 'Talpa coboară sub adâncimea de îngheț și stă pe pământ natural, nu pe umplutură.', 'Tasarea inegală crapă casa, nu tasarea în sine.'],
    sources: [...src(C, 'Studiu despre', 'Metodic', 'Assessment', 'Ce află'), ...src(T, 'Tipuri de sol', 'Îndrumar de proiectare: fundații pe piloți', 'Îndrumar de proiectare: radiere'), ...src('fundatie-apa-si-soclu', 'Tipuri de drenaj')],
  }
}

function structura(mods: Module[]): Lesson {
  const { S, src } = from(mods)
  const F = 'structura-cutremur-si-forte', N = 'structura-ce-nu-tai', Z = 'pereti-cum-se-zideste', E = 'teren-echipa', fier = S(E, 1, 'scenario')
  return {
    id: 'structura-gratuit', title: 'Ce ține casa în picioare?', minutes: 11, hook: 'Cărămidă, BCA sau lemn?',
    goal: 'La final știi ce piese țin casa la cutremur, cum recunoști un zid portant și de ce nu îl tai fără inginer.',
    steps: [
      { ...S(F, 1, 'choice'), pic: 'autobuz' },
      { type: 'text', title: 'Două drumuri ale forței', pic: 'forte', body: [
        '**Pe verticală**, greutatea coboară zi de zi: acoperiș, pereți, fundație. **Pe orizontală**, cutremurul împinge din lateral, rar, dar brutal. Cu cât casa e mai grea, cu atât e împinsă mai tare.',
        'Două clădiri lipite s-ar lovi între ele. De aceea se lasă un spațiu liber, numit **rost seismic**.',
      ] },
      { type: 'facts', title: 'Zidul îmbrăcat în beton', pic: 'rama', rows: [
        { label: 'Stâlpișori', value: 'Beton pe verticală', note: 'La colțuri, la intersecții și lângă golurile mari. Se toarnă după zid, lipiți de el.' },
        { label: 'Centuri', value: 'Beton pe orizontală', note: 'Leagă pereții de jur împrejur, la fiecare nivel. Zidul prins așa se numește zidărie confinată.' },
        { label: 'Planșeu', value: 'Placa dintre niveluri', note: 'Leagă pereții ca un capac și împarte împingerea între ei.' },
        { label: 'Buiandrug', value: 'Grinda de peste ușă sau fereastră', note: 'Duce greutatea de deasupra pe marginile golului.' },
      ] },
      { ...S(F, 8, 'match'), icons: ['stalp', 'centura', 'straturi', 'rost'] },
      { ...S(Z, 5, 'order'), icons: ['apa', 'tare', 'caramizi', 'usa', 'stalp', 'centura'] },
      { ...fier, pic: 'armatura', situation: fier.situation + ' Dirigintele de șantier verifică lucrarea pentru tine, iar inginerul structurist a calculat armătura.' },
      { type: 'text', title: 'Semnele unui zid portant', pic: 'portant', body: [
        'Un zid **portant** duce greutatea casei. Bănuiește-l dacă are 20-25 cm sau mai mult, dacă e în același loc la toate nivelurile sau dacă planșeul se sprijină pe el.',
        'Niciun semn nu e dovadă: și un zid subțire poate susține ceva. Răspunsul sigur vine din **planul de structură** și de la inginer. Un gol nou are o ordine: expertiză, proiect de întărire, autorizație, sprijinirea planșeului și abia apoi tăiatul.',
      ] },
      { ...S(N, 3, 'match'), icons: ['stalp', 'centura', 'usa', 'grinda'], why: 'Toate lucrează încordate și nu se vede. Casa poate sta ani întregi, până la primul cutremur mare. Un șanț orizontal adânc subțiază zidul portant, deci cablurile merg pe verticală. O gaură în placă, lângă un stâlp, poate tăia armătura: locul ei îl aprobă inginerul.' },
      { ...S(N, 8, 'choice'), pic: 'fisura' },
      { ...S(N, 1, 'scenario'), pic: 'zid' },
    ],
    remember: ['Cutremurul împinge din lateral, iar o casă mai grea e împinsă mai tare.', 'Stâlpișorii și centurile formează o ramă. Nu se sare peste niciunul.', 'Grosimea zidului e un indiciu, planul de structură e dovada.'],
    sources: [...src(F, 'Codul de proiectare', 'Seismic Design Guide'), ...src(Z, 'Caiet de sarcini', 'Catalog Porotherm'), ...src(E, 'Legea 169', 'Verificatori.ro: dirigintele'), ...src(N, 'Lucrări la locuință', 'Ce pereți')],
  }
}

function acoperis(mods: Module[]): Lesson {
  const { S, src } = from(mods)
  const A = 'acoperis-unde-intra-apa', P = 'acoperis-sarpanta-sau-terasa', V = 'acoperis-straturi-ventilate', pata = S(A, 5, 'choice')
  return {
    id: 'acoperis-gratuit', title: 'Cum te apără acoperișul de apă?', minutes: 11, hook: 'Țiglă, tablă sau șindrilă?',
    goal: 'La final știi din ce e făcut un acoperiș, pe unde intră apa și ce verifici înainte de ultima plată.',
    steps: [
      { ...S(A, 1, 'estimate'), pic: 'ploaie' },
      { type: 'text', title: 'Acoperișul, bucată cu bucată', pic: 'acoperis', body: [
        'Linia de sus se numește **coamă**, marginea de jos **streașină**, iar șanțul dintre două fețe **dolie**. Dedesubt e scheletul din lemn, **șarpanta**. Grinzile ei înclinate sunt **căpriorii**.',
        'O **terasă** e un acoperiș aproape drept. Are și ea o pantă mică, de cel puțin 1,5-2%, ca apa să ajungă la scurgeri.',
      ] },
      { ...S(P, 1, 'choice'), pic: 'doua' },
      { ...S(V, 2, 'text'), body: [
        'Peste căpriori vine o folie care oprește apa, dar lasă vaporii să iasă. **Contrașipcile** se bat în lungul căpriorilor și fac loc aerului. Peste ele vin **șipcile**, care țin țigla. Aerul intră pe la streașină și iese pe la coamă.',
        'Spre cameră stă **bariera de vapori**. Ține umezeala din casă departe de vată, dacă nu are găuri. Vata se așază lejer, fără să o îndeși.',
      ] },
      { ...S(V, 4, 'order'), icons: ['folie', 'stalp', 'randuri', 'dolie', 'tigla', 'vant'] },
      { ...S(V, 7, 'match'), icons: ['bec', 'randuri', 'vant', 'straturi'] },
      { ...S(A, 2, 'text'), pic: 'margini', body: [
        'În mijlocul unei fețe de acoperiș, apa curge peste țigle identice. Rareori apar probleme acolo. Ele apar unde acoperișul **se întrerupe**: la coș, la perete, la fereastra de mansardă, în dolie.',
        'Acolo lucrează **tinichigeria**, adică tabla îndoită care face legătura. Tabla dintre acoperiș și zid se numește **șorț** sau racord. Marginea ei intră într-un șliț din zid sau sub un profil.',
        'Coșul are și reguli de foc. Lemnul stă la distanța din fișa coșului, de exemplu cel puțin 5 cm la unul ceramic. La mai puțin de 1,50 m de coamă, coșul o depășește cu cel puțin 50 cm, iar dacă învelitoarea arde, cu 1 m. Mai departe, urcă cel puțin 1 m peste învelitoare.',
      ] },
      { ...S(A, 3, 'match'), icons: ['dolie', 'sus', 'jos', 'tabla'] },
      { ...pata, pic: 'pata', options: pata.options.map(o => (o.correct ? { ...o, why: o.why + ' Nu urca tu să te uiți: pe acoperiș lucrează doar cineva cu ham și echipament.' } : o)) },
      { ...S(A, 9, 'scenario'), pic: 'silicon' },
    ],
    remember: ['Apa intră la întreruperi: coș, dolie, perete, fereastră. Rareori în mijloc.', 'Pata de pe tavan e mai jos decât gaura din acoperiș.', 'Tabla de la coș intră în zidărie sau sub profil. Siliconul singur nu e o soluție.'],
    sources: [...src(A, 'Ghid de montaj', 'Ghid de instalare', 'Ordinul 170/2023', 'Motive pentru'), ...src(P, 'Panta minimă', 'Proiectarea izolației'), ...src(V, 'Fișă tehnică membrană', 'Importanța foliei', 'Țiglă ceramică')],
  }
}

function ferestre(mods: Module[]): Lesson {
  const { S, src } = from(mods)
  const U = 'ferestre-cata-si-umbrire', G = 'ferestre-ce-geam', M = 'ferestre-montaj', C = 'izolatii-cum-pleaca-caldura', V = 'izolatii-vapori-condens', P = 'pereti-sistem-de-straturi'
  const mare = S(C, 2, 'text'), rece = S(V, 2, 'text')
  return {
    id: 'ferestre-gratuit', title: 'Pe unde pierde casa căldura?', minutes: 11, hook: 'Ce izolație pui și unde?',
    goal: 'La final știi pe unde iese căldura iarna, pe unde intră vara și de unde vine umezeala de pe pereți.',
    steps: [
      { ...S(U, 1, 'choice'), pic: 'laturi' },
      { type: 'text', title: 'Umbrirea bună stă afară', pic: 'umbrire', body: [
        'Vara, la prânz, soarele e sus. Pe **sud**, o copertină scurtă îl oprește. Pe **est** și pe **vest** vine jos, așa că ai nevoie de ceva vertical: rulou sau jaluzele.',
        'O jaluzea pusă în casă oprește lumina, dar căldura a trecut deja prin geam. Față de geamul neumbrit, cu umbrire afară intră cam 30% din căldură, iar cu umbrire înăuntru cam 60%.',
      ] },
      { ...S(U, 5, 'match'), icons: ['soare', 'pat', 'living', 'baie'] },
      { ...S(C, 1, 'estimate'), pic: 'geam' },
      { ...mare, body: mare.body.map(t => t.replace('Mai jos e un calcul', 'Alături e un calcul')) },
      { ...rece, body: [
        'Aerul cald ține mai mulți vapori decât cel rece. Când atinge o suprafață rece, lasă apă pe ea. Asta e **condensul**.',
        'Mucegaiul nu așteaptă picături. La 20 °C și umiditate de 50% în cameră, îi ajunge un perete mai rece de 12,6 °C. Un zid izolat rămâne cald, deci uscat.',
      ] },
      { ...S(G, 7, 'choice'), pic: 'tripan' },
      { ...S(V, 7, 'match'), icons: ['condens', 'ploaie', 'apa', 'teava'] },
      { ...S(M, 5, 'order'), icons: ['rigla', 'nivel', 'surub', 'spuma', 'straturi', 'pensula'], why: 'Izolația acoperă tocul, altfel rămâne o dungă rece. Polistirenul arde: cere și fâșii de vată bazaltică de 60 cm. Cu fotovoltaice, toată fațada se face din material care nu arde.' },
      { ...S(P, 10, 'scenario'), pic: 'izolatie' },
    ],
    remember: ['Suprafețele mari pierd cel mai mult: întâi pereții și podul, apoi ferestrele.', 'Umbrirea de afară oprește căldura înainte de geam.', 'Condensul apare unde aerul umed atinge o suprafață rece.'],
    sources: [...src(U, 'AIVC', 'Penn State'), ...src(C, 'Isover', 'CPE Proiect', 'Fișa tehnică'), ...src(V, 'Rockwool', 'Schöck', 'Velux'), ...src(M, 'Hornbach'), ...src(P, 'Fișă tehnică Porotherm'), ...src('izolatii-ce-material', 'Rockwool: securitatea', 'Normativul P118')],
  }
}

function electric(mods: Module[]): Lesson {
  const { S, src } = from(mods)
  const D = 'electric-de-la-stalp-la-priza', C = 'electric-circuite-si-protectii', A = 'sanitare-scurgere-si-panta', rol = S(C, 6, 'choice')
  return {
    id: 'electric-gratuit', title: 'Cum ajung curentul și apa în casă?', minutes: 11, hook: 'Câte prize și ce țevi îți trebuie?',
    goal: 'La final știi pe unde vine curentul, ce te apără de el și cum pleacă apa folosită fără să miroasă.',
    steps: [
      { ...S(D, 1, 'estimate'), pic: 'fierbator', max: 30 },
      { type: 'text', title: 'Drumul curentului prin casă', pic: 'curent', body: [
        'Rețeaua din stradă e a distribuitorului. Un cablu vine din ea până la **contor**, de obicei la gard. De la contor încolo, instalația e a ta și tu răspunzi de ea.',
        'În casă, curentul ajunge la **tabloul electric**. De acolo se împarte pe **circuite**, adică pe cabluri separate. Un defect la mașina de spălat nu stinge toată casa.',
      ] },
      { type: 'facts', title: 'Trei paznici, trei treburi', pic: 'protectii', rows: [
        { label: 'Siguranța', value: 'Apără cablul', note: 'Oprește circuitul când trece prea mult curent. Cablul mai gros duce mai mult, deci siguranța se alege după cablu.' },
        { label: 'Diferențialul', value: 'Te apără pe tine', note: 'Oprește curentul când lipsesc 30 de miliamperi, care pot trece prin corpul tău. Apasă butonul T de câteva ori pe an: dacă nu cade, chemi electricianul.' },
        { label: 'Împământarea', value: 'Duce defectul în pământ', note: 'Firul verde-galben leagă carcasa aparatului de un metal îngropat.' },
        { label: 'Cine lucrează la tablou', value: 'Electricianul autorizat', note: 'El face și verifică tabloul și circuitele. Nu lucrezi singur la ele.' },
      ] },
      { ...S(D, 6, 'order'), icons: ['retea', 'contor', 'general', 'scut', 'siguranta', 'priza'] },
      { ...S(C, 3, 'match'), icons: ['bec', 'priza', 'masina', 'plita'], why: 'Sunt valori de pornire, nu proiect. Pe trasee lungi sau prin izolație firul se răcește mai greu, iar electricianul alege un cablu mai gros sau o siguranță mai mică. În baie, prizele și mașina de spălat stau la peste 60 cm de cadă sau de cădiță, iar la dușul fără cădiță, și mai departe.' },
      { ...rol, pic: 'masina', options: rol.options.map(o => (o.correct ? { ...o, why: o.why + ' O casă din 1985 poate să nu aibă nici împământare, nici diferențial: refaci instalația înainte de tencuieli.' } : o)), question: 'Carcasa mașinii de spălat e sub tensiune dintr-un defect. Ce rol are firul verde-galben al împământării?' },
      { type: 'text', title: 'Apa pleacă singură, în pantă', chapter: 'sanitare', pic: 'scurgere', body: [
        'Scurgerea merge fără pompă. Țeava coboară ușor, cam 3,5 cm pe metru la lavoar și 2 cm la WC. Cu cât curge mai mult prin ea, cu atât e mai groasă. Toate ajung în **coloană**, țeava verticală a casei.',
        '**Sifonul** e cotul de sub chiuvetă. Păstrează câțiva centimetri de apă, iar dopul acela oprește mirosul. Coloana urcă peste acoperiș ca să tragă aer. Altfel, apa care coboară ar suge aerul prin sifoane.',
      ] },
      { ...S(A, 4, 'match'), chapter: 'sanitare', icons: ['apa', 'dus', 'wc', 'teava'] },
      { ...S(A, 6, 'choice'), chapter: 'sanitare', pic: 'chiuveta' },
      { ...S(C, 1, 'scenario'), pic: 'siguranta' },
    ],
    remember: ['Siguranța apără cablul. Diferențialul de 30 mA te apără pe tine.', 'Nu pui niciodată o siguranță mai mare pe același cablu.', 'Sifonul ține mirosul afară, iar aerul din coloană ține apa în sifon.'],
    sources: [...src(D, 'Branșament', 'Schema instalației'), ...src(C, 'Normativul I7-2011', 'Types of RCDs', 'Ce secțiune', 'Ce aparate'), ...src('electric-plan-pe-camere', 'Bathroom electrical', 'Volumele din baie'), ...src(A, 'Normativul I9', 'Cum se face')],
  }
}

function incalzire(mods: Module[]): Lesson {
  const { S, src } = from(mods)
  const N = 'incalzire-necesar-de-caldura', D = 'incalzire-distributie', V = 'incalzire-ventilatie-si-racire'
  return {
    id: 'incalzire-gratuit', title: 'De câtă căldură are nevoie casa?', minutes: 11, hook: 'Gaz sau pompă: cât plătești pe an?',
    goal: 'La final știi de ce izolația vine înaintea centralei, cum ajunge căldura în camere și cât aer proaspăt îți trebuie.',
    steps: [
      { ...S(N, 1, 'estimate'), pic: 'ger' },
      { type: 'text', title: 'Casa e o găleată cu găuri', pic: 'pierderi', body: [
        'Căldura iese prin pereți, acoperiș, ferestre și podea. Încălzirea toarnă la loc exact cât se pierde. La ger, o casă neizolată din anii 80 pierde cam 120 W pe metru pătrat. Una nouă, cam 35.',
        'Ai două unități. **kW** e puterea: cât de tare încălzești acum. **kWh** e energia: cât ai consumat în timp. Pe factură plătești kWh.',
      ] },
      { ...S(N, 3, 'match'), icons: ['foc', 'contor', 'condens', 'calendar'] },
      { ...S(N, 5, 'choice'), pic: 'podul' },
      { type: 'text', title: 'Cum ajunge căldura în cameră', pic: 'tur', body: [
        'Apa pleacă fierbinte de la sursă, **pe tur**, și se întoarce mai rece, **pe retur**. Cu cât suprafața caldă e mai mare, cu atât apa poate fi mai rece, iar tu consumi mai puțin.',
        '**Distribuția** e drumul căldurii prin casă. Pardoseala merge cu apă la 35 °C, dar se încălzește greu. Radiatoarele mari cer cam 50 °C. **Ventiloconvectorul** e un radiator cu ventilator: încălzește repede, dar se aude puțin.',
        'Apa de la robinet are altă regulă. În boiler stă la **60 °C**, ca să nu crească bacteria **Legionella**, care îmbolnăvește plămânii. Apa atât de caldă arde pielea într-o secundă, așa că un **ventil de amestec** o răcește înainte de duș.',
      ] },
      { ...S(D, 5, 'match'), icons: ['randuri', 'baie', 'pat', 'birou'] },
      { type: 'text', title: 'Casa are nevoie și de aer', pic: 'aer', body: [
        'O casă bine închisă ține căldura, dar ține și aerul folosit. Fiecare om are nevoie de cam **30 m³ de aer proaspăt pe oră**. Cu mai puțin, te trezești cu capul greu.',
        'Umiditatea stă bine între 40 și 60%. Peste 60% mult timp apare mucegaiul. O **ventilație** cu tuburi schimbă aerul singură, fără să deschizi fereastra.',
        'Unde arde gaz sau lemn poate apărea **monoxid de carbon**, un gaz fără miros care omoară. Pune un detector lângă dormitor. Lângă aparatul pe gaz, dacă ai geam termopan, norma cere și un **detector de gaze** care închide singur robinetul.',
      ] },
      { ...S(V, 3, 'estimate'), pic: 'dormitor', max: 2000 },
      { ...S(N, 7, 'order'), icons: ['casa', 'straturi', 'calcul', 'randuri', 'foc'], why: S(N, 7, 'order').why.replace('dimensionează pe ghicite', 'alege mărimea pe ghicite') },
      { ...S(N, 9, 'scenario'), pic: 'oferte' },
    ],
    remember: ['Întâi micșorezi pierderile, apoi alegi sursa de căldură.', 'O casă nouă cere cam 30-50 W pe metru pătrat. Una veche, neizolată, poate trece de 100.', 'Nu semna o ofertă fără calculul făcut pe camere.'],
    sources: [...src(N, 'Calculează necesarul', 'Cum dimensionezi', 'Casa nZEB'), ...src(D, 'Centrala pe gaz', 'Temperatura ideală', 'Uponor Classic'), ...src(V, 'Passipedia', 'Ventilație cu recuperare'), ...src('incalzire-surse-de-caldura', 'Când e obligatoriu'), ...src('sanitare-apa-calda-si-ape-uzate', 'Normativul I9', 'Hot and cold')],
  }
}

function finisaje(mods: Module[]): Lesson {
  const { S, src } = from(mods)
  const G = 'finisaje-glet-si-vopsea', T = 'finisaje-ce-tencuiala', P = 'finisaje-sapa-si-pardoseala', B = 'finisaje-baie-si-ordine', L = 'interior-lumina', M = 'interior-prize-mobila-buget'
  const sapa = S(P, 1, 'estimate'), becuri = S(L, 7, 'match')
  return {
    id: 'finisaje-gratuit', title: 'În ce ordine se termină casa?', minutes: 11, hook: 'Ce pardoseală pui în fiecare cameră?',
    goal: 'La final știi ce strat vine după care, de ce aștepți să se usuce și cum pregătești lumina și prizele.',
    steps: [
      { ...S(G, 7, 'choice'), pic: 'valuri' },
      { type: 'text', title: 'Straturile de pe perete', pic: 'tencuiala', body: [
        '**Tencuiala** e stratul gros, de obicei 10-20 mm, care face peretele drept. **Gletul** e pasta fină care îl netezește. Între ele vine **amorsa**, un lichid subțire care leagă praful și ajută stratul următor să țină.',
        'Tencuiala se alege după loc. **Ipsosul** iese neted, dar nu suportă apa. **Ciment-varul** rezistă la umezeală și lovituri. **Varul** lasă vaporii să iasă din zidurile vechi. **Lutul** ia și dă umezeală aerului.',
      ] },
      { ...S(T, 4, 'match'), icons: ['living', 'garaj', 'caramizi', 'pat'] },
      { ...S(G, 1, 'order'), question: 'În ce ordine vin straturile pe perete?', icons: ['tare', 'apa', 'straturi', 'slefuire', 'amorsa', 'pensula'] },
      { type: 'text', title: 'De la ud la uscat', pic: 'ordine', body: [
        'Tencuiala și șapa aduc sute de litri de apă în casă. **Șapa** e mortarul turnat pe jos, peste izolație și țevi. Una de 6 cm, pe 100 mp, are la turnare cam o mie de litri.',
        'Parchetul, ușile și mobila intră abia după ce apa a ieșit. În baie, sub gresie se dă întâi **hidroizolația**, o peliculă care nu lasă apa să treacă. Lucrările murdare vin înaintea celor fine.',
      ] },
      { ...sapa, pic: 'uscare', max: 30 },
      { ...S(B, 1, 'choice'), pic: 'dus' },
      { type: 'text', title: 'Trei feluri de lumină', pic: 'lumina', body: [
        '**Lumina generală** te ajută să mergi fără să te împiedici. **Lumina de lucru** cade exact unde citești sau gătești. **Lumina de accent** scoate în evidență un raft sau un perete. Pune fiecare fel pe alt întrerupător.',
        'Pe cutia becului, **K** arată culoarea: 2.700 K e caldă, 4.000 K e neutră. **CRI** arată cât de corect se văd culorile. Maximul e 100.',
      ] },
      { ...becuri, icons: ['baie', 'veioza', 'santier', 'plita'], why: becuri.why + ' La blat, prizele stau departe de chiuvetă și de plită.' },
      { ...S(M, 1, 'scenario'), pic: 'prize' },
    ],
    remember: ['Mergi de la ud la uscat și de la murdar la curat.', 'Șapa e gata când o spune măsurătoarea, nu calendarul.', 'Planul de mobilă vine înaintea prizelor și a țevilor.'],
    sources: [...src(G, 'Dedeman', 'Brig'), ...src(T, 'Fișă tehnică Knauf', 'OAR', 'Baumit', 'Homebuilding'), ...src(P, 'Adeplast', 'Ceresit CN 68', 'Quick-Step'), ...src(B, 'Ceresit CL 51', 'Ceresit: hidroizolații', 'Mapei'), ...src(L, 'Frida Ramstedt', 'Waveform'), ...src(M, 'Inestoria: înălțimea', 'Simcointl')],
  }
}

function renovare(mods: Module[]): Lesson {
  const { S, src } = from(mods)
  const A = 'izolatii-apa-si-zgomot', D = 'renovare-diagnostic', V = 'renovare-ce-ai-voie', O = 'renovare-ordinea-corecta'
  return {
    id: 'renovare-gratuit', title: 'Ce verifici înainte să renovezi?', minutes: 11, hook: 'Cum alegi meșterii și bugetul?',
    goal: 'La final știi să citești semnele unei case vechi, ce nu atingi fără specialist și cu ce începi.',
    steps: [
      { ...S(A, 1, 'choice'), pic: 'igrasie' },
      { type: 'text', title: 'Citește fisurile', pic: 'fisuri', body: [
        'Fisurile fine, ca un fir de păr, sunt de obicei doar în tencuială. Cele care merită atenție sunt **diagonale**, în **trepte** pe rosturile zidului, se văd pe ambele fețe sau cresc.',
        'Uită-te și la uși care se freacă sau ferestre strâmbe. Peste 5 mm lățime, sau oricât de mică pe beton, chemi un **inginer structurist**, cel care calculează ce ține casa în picioare.',
      ] },
      { ...S(D, 5, 'match'), icons: ['apa', 'ploaie', 'siguranta', 'randuri', 'etaj'] },
      { ...S(D, 6, 'choice'), pic: 'azbest', question: 'Pe acoperișul magaziei sunt plăci întregi de azbociment, adică ciment cu fibre de azbest. Ce faci?' },
      { type: 'text', title: 'Un perete ține greutate și ține cutremur', pic: 'tine', body: [
        'Un **perete portant**, sau structural, duce greutatea planșeelor. Mai are o treabă: ține clădirea să nu se încline la cutremur. De aceea contează și un gol de ușă tăiat în el.',
        'Un perete care doar desparte poate fi și el cu surprize: țevi, cabluri sau un planșeu care s-a lăsat pe el în timp. Nu tai nimic fără **planul de structură** și fără inginer.',
        'Întreabă și de **bulina roșie**. Ea arată clasa RsI: clădirea se poate prăbuși la un cutremur puternic. Lipsa bulinei nu e o garanție, poate clădirea nu a fost expertizată. Cauți adresa în lista primăriei și clasa de risc în cartea funciară.',
      ] },
      { ...S(V, 1, 'choice'), pic: 'grosime' },
      { ...S(V, 7, 'choice'), pic: 'gaz' },
      { type: 'text', title: 'Trei reguli care îți apără banii', pic: 'reguli', body: [
        '**De la structură spre suprafață**: nu pui faianță pe un perete care se mișcă. **De sus în jos**: acoperișul vine înaintea tavanului. **De la murdar la curat**: spargi pentru țevi înainte de parchet.',
        'Dacă o lucrare te obligă să strici una deja plătită, ordinea e greșită.',
      ] },
      { ...S(O, 1, 'order'), question: 'Ordonează renovarea unei case vechi.', icons: ['proiect', 'santier', 'tigla', 'usa', 'teava', 'pensula'], why: 'Întâi structura și apa, care strică tot ce pui după ele. Apoi instalațiile, înaintea tencuielii. Circuitele le face un electrician autorizat **ANRE**, autoritatea pentru energie.' },
      { ...S(O, 8, 'scenario'), pic: 'casaveche' },
    ],
    remember: ['Fisurile diagonale, în trepte sau care cresc cer un inginer structurist.', 'Plăcile de azbociment nu se taie, nu se găuresc și nu se spală cu jet.', 'Întâi oprești apa și asiguri structura, apoi restul.'],
    sources: [...src(A, 'Hornbach: membrană'), ...src(D, 'EVZ', 'Newsweek', 'Inspecția Muncii', 'Orașul Nürnberg', 'Legea 212/2022'), { title: 'Guvernul României: clădirile cu bulină roșie, clasa I de risc seismic', url: 'https://www.gov.ro/ro/guvernul/sedinte-guvern/programul-de-actiuni-pentru-2015-privind-consolidarea-cladirilor-cu-bulina-ro-ie-aprobat-de-guvern1427969046' }, ...src(V, 'Legea 169/2026', 'DeFapt', 'Condoflow'), ...src(O, 'EVZ', 'Playtech')],
  }
}

const FREE: Partial<Record<ModuleId, (mods: Module[]) => Lesson>> = { teren, proiect, fundatie, structura, acoperis, ferestre, electric, incalzire, finisaje, renovare }
/** Pune lecția gratuită prima în modulul ei. Pașii pot veni din orice modul. */
export const withFree = (mods: Module[]): Module[] => mods.map(m => { const make = FREE[m.id]; return make ? { ...m, lessons: [make(mods), ...m.lessons] } : m })
