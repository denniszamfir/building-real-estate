import { from } from '../gratuite.ts'
import type { Paid } from '../platite.ts'

/** Lecțiile plătite din modulul 5, Acoperișul. */
const lectii: Paid = mods => {
  const { S, src } = from(mods)
  const I = 'acoperis-ce-invelitoare', A = 'acoperis-unde-intra-apa', P = 'acoperis-sarpanta-sau-terasa', V = 'acoperis-straturi-ventilate'
  const flex = S(I, 8, 'choice'), alegere = S(I, 9, 'scenario'), preturi = S(I, 7, 'facts')
  const coama = S(P, 3, 'estimate'), scump = S(P, 7, 'choice'), pod = S(V, 8, 'choice'), vata = S(V, 6, 'estimate'), grade = S(P, 4, 'facts')
  return [
    {
      id: 'acoperis-tigla-tabla-sindrila', title: 'Țiglă, tablă sau șindrilă?', minutes: 11,
      goal: 'La final știi să alegi învelitoarea după pantă, greutate și buget, să compari două oferte și să ai grijă de acoperiș după ce e gata.',
      steps: [
        { ...S(I, 1, 'estimate'), pic: 'acoperis-greutate', question: 'Pe un acoperiș de 150 mp pui țiglă ceramică în loc de țiglă metalică. Cu câte tone apasă în plus pe șarpantă, scheletul lui din lemn?' },
        { type: 'text', title: 'Patru învelitori', pic: 'acoperis-invelitori', body: [
          '**Țigla ceramică** e argilă arsă. E grea, face liniște la ploaie și se schimbă bucată cu bucată. Țigla de beton seamănă cu ea, dar se decolorează și prinde mai repede mușchi la umbră.',
          '**Țigla metalică** e tablă presată în formă de țiglă. E ușoară și ieftină, dar șuruburile îi străpung foaia, iar garniturile lor îmbătrânesc. **Tabla fălțuită** are foi lungi, cu marginile ridicate și îndoite una peste alta. Îmbinarea se numește **falț**. Prinderile stau ascunse, deci are mai puține găuri.',
          '**Șindrila bituminoasă** vine în foi subțiri, bătute pe un strat continuu de plăci, numit **astereală**. Urmează ușor forme rotunde și e silențioasă, dar suferă la soare puternic.',
        ] },
        { type: 'facts', title: 'Greutate, pantă și viață', pic: 'acoperis-panta', rows: [
          { label: 'Țiglă ceramică', value: '35-50 kg/mp, de la 10-25°', note: 'Panta minimă depinde de model. Comod e de la 30°. Ține cam 50-100 de ani.' },
          { label: 'Țiglă de beton', value: 'circa 43 kg/mp, de la 15-22°', note: 'Depinde de model și de folia de dedesubt. Ține cam 40-60 de ani.' },
          { label: 'Țiglă metalică', value: '4-7 kg/mp, de la 8-14°', note: 'Verifică fișa profilului ales. Ține cam 25-50 de ani.' },
          { label: 'Tablă fălțuită', value: 'circa 4 kg/mp, bună la pante mici', note: 'Limita exactă o dă producătorul. Din oțel, ține cam 40-60 de ani.' },
          { label: 'Șindrilă bituminoasă', value: 'circa 10 kg/mp, în general de la 15°', note: 'Ține cam 20-35 de ani. Toate duratele sunt estimări.' },
        ] },
        { ...S(I, 5, 'match'), icons: ['calendar', 'grinda', 'nivel', 'pergola'] },
        { ...preturi, pic: 'acoperis-sistem', rows: [...preturi.rows.map(r => ({ ...r, note: r.note?.replace('Fără plăcile suport și stratul de sub ea, care costă', 'Fără astereală și stratul bituminos de peste ea, care costă') })),
          { label: 'Ce mai intră în ofertă', value: 'Folie, șipci, tinichigerie, opritori', note: 'Șipcile sunt riglele care țin învelitoarea. Tinichigeria e tabla de la margini. Opritorii țin zăpada să nu alunece toată odată.' }] },
        { ...S(I, 6, 'choice'), pic: 'acoperis-oferte' },
        { ...flex, pic: 'acoperis-flex', question: 'Montatorul taie țigla metalică direct pe acoperiș, cu flexul, adică un polizor cu disc. De ce îl oprești?', options: flex.options.map(o => o.correct ? { ...o, why: 'Zincul e stratul care apără oțelul de rugină. ' + o.why } : o) },
        { ...S(A, 7, 'choice'), pic: 'acoperis-jgheab', question: 'Jgheabul duce apa spre burlan, țeava care o coboară lângă zid. Pe 10 m, la 2-5 mm pe metru, cu cât e mai jos capătul cu burlanul?' },
        { ...S(A, 8, 'order'), icons: ['lupa', 'casa', 'santier', 'dolie', 'tabla'], question: 'Orice învelitoare ai ales, o verifici în fiecare toamnă. Care e ordinea bună?', items: [
          'Te uiți din curte, cu binoclul sau telefonul',
          'Intri în pod și cauți urme de apă',
          'Chemi acoperișarul și îi arăți pozele',
          'El scoate frunzele din jgheaburi și dintre fețele acoperișului',
          'Verifică tabla de la coș și de la ferestre',
        ], why: 'Primele două le faci fără să urci. Pe acoperiș lucrează doar cineva cu ham și echipament: o frunză nu merită o cădere. Tabla se verifică la urmă, când nu mai e acoperită de frunze.' },
        { ...alegere, pic: 'acoperis-alegere', situation: alegere.situation.replace('Casă nouă, două ape la 35°,', 'Casă nouă, cu acoperiș cu două fețe, la 35°, într-o') },
      ],
      remember: [
        'Panta și greutatea aleg învelitoarea înaintea culorii.',
        'La o pantă bună, țigla ceramică e investiția lungă, iar cea metalică e varianta de buget. Tabla fălțuită merge la pante mici, iar șindrila la forme rotunde.',
        'Compari sisteme montate, cu aceeași listă de lucrări, nu prețul foii.',
      ],
      sources: [...src(I, 'Țiglă ceramică Tondach', 'Acoperiș din tablă', 'Cât costă', 'Fișă de produs Bramac', 'Ghid de montaj șindrile', 'Ghid de montaj țiglă'), ...src(A, 'Ghid de montaj sistem pluvial')],
    },
    {
      id: 'acoperis-pante-terasa-mansarda', title: 'Pante, terasă sau mansardă?', minutes: 11,
      goal: 'La final știi ce formă de acoperiș i se potrivește casei tale, ce înseamnă o pantă în grade și unde stă izolația la pod, mansardă și terasă.',
      steps: [
        { ...coama, pic: 'acoperis-coama', question: 'Casa are 8 m lățime și un acoperiș cu două fețe egale, la 35°. Cu cât e linia de sus, numită coamă, mai sus decât pereții?', why: 'Jumătate din lățime e 4 m. La 35° urci 0,70 m la fiecare metru, deci 4 x 0,70 = 2,8 m. La 45° ar fi 4 m: mai mult loc sub acoperiș, dar și mai mult lemn, mai multă țiglă și o casă mai înaltă.' },
        { type: 'text', title: 'Patru forme', pic: 'acoperis-forme', body: [
          'Fețele înclinate se numesc **ape**. La **două ape** rămâne la fiecare capăt un perete triunghiular, numit **fronton**. La **patru ape** toate laturile au pantă, deci nu mai e fronton. La **o apă** toată ploaia curge într-o parte.',
          '**Terasa** pare dreaptă, dar are și ea o pantă de cel puțin **1,5-2%**, spre scurgeri. Țigla doar grăbește apa la vale. Terasa trebuie să fie etanșă ca o cadă, cu o **membrană** lipită sau sudată la fiecare îmbinare.',
          'Două ape e forma cea mai simplă și mai ieftină. Unde se întâlnesc două acoperișuri apare o **dolie**, un șanț în care se adună apa din două părți.',
        ] },
        { ...S(P, 5, 'match'), icons: ['casa', 'tigla', 'ploaie', 'folie'], why: 'Cu aceste nume înțelegi proiectul și oferta. Cu cât forma e mai simplă, cu atât sunt mai puține îmbinări pe unde poate intra apa.' },
        { ...grade, pic: 'acoperis-grade', rows: grade.rows.map(r => r.label === '58%' ? { ...r, note: 'Urci 58 cm la fiecare metru. Pantă comodă pentru țiglă.' } : r) },
        { ...scump, pic: 'acoperis-lucarne', options: scump.options.map(o => ({ ...o, text: o.text.replace('O streașină de 60 cm', 'O streașină care iese 60 cm peste pereți').replace('Trei lucarne decorative', 'Trei lucarne decorative, adică ferestre ieșite din acoperiș,'), why: o.why.replace('înălțime la mansardă', 'înălțime sub acoperiș') })) },
        { type: 'text', title: 'Pod, mansardă sau terasă', pic: 'acoperis-spatii', body: [
          '**Podul** e spațiul neîncălzit de sub acoperiș. **Mansarda** e un pod în care se locuiește, cu ferestre și căldură.',
          'Izolația închide partea caldă a casei. La mansardă urcă odată cu acoperișul, printre **căpriori**, grinzile lui înclinate. Spre cameră are o **barieră de vapori**, o folie lipită care ține aerul umed din casă departe de vată.',
          'La terasă, izolația stă pe placa de beton, sub membrană. Apa are două scurgeri sau o scurgere și un **preaplin**, o ieșire de rezervă prin marginea ridicată. Dacă o frunză înfundă singura gură, terasa devine bazin.',
        ] },
        { ...pod, pic: 'acoperis-pod', options: pod.options.map(o => ({ ...o, text: o.text.replace('Pe planșeul peste ultimul nivel', 'Pe planșeu, placa de peste ultimul nivel') })) },
        { ...vata, pic: 'acoperis-vata', max: 80, why: vata.why.replace('0,13-0,15, după cât lemn', '0,13-0,15. U arată câtă căldură scapă, iar mai mic e mai bine. Cifra exactă depinde de cât lemn') },
        { ...S(V, 9, 'scenario'), pic: 'acoperis-pete' },
        { ...S(P, 9, 'scenario'), pic: 'acoperis-zapada' },
      ],
      remember: [
        'Acoperișul în două ape, fără lucarne, e cel mai ieftin și are cele mai puține locuri slabe.',
        'La pod nelocuit izolezi placa. La mansardă izolezi panta, iar bariera de vapori trebuie lipită peste tot.',
        'Terasa are și ea pantă, minimum 1,5-2%, două căi de scurgere și o echipă specializată.',
      ],
      sources: [...src(P, 'Panta minimă', 'Proiectarea izolației', 'Hidroizolația terasei', 'Montarea acoperișului'), ...src(V, 'De ce să izolați', 'Fișă tehnică membrană')],
    },
  ]
}
export default lectii
