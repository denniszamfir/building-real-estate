import type { Comparison } from '../types.ts'

export default [
  {
    id: 'pvc-lemn-aluminiu', question: 'PVC, lemn sau aluminiu?', module: 'ferestre',
    short: 'Pentru ferestre obișnuite, PVC bun cu tripan. Aluminiul merită la glisante mari, iar lemnul la case vechi sau dacă îți place să îl îngrijești.',
    start: ['Preț', 'Izolare'], criteria: ['Preț', 'Izolare', 'Durată de viață', 'Întreținere ușoară', 'Deschideri mari', 'Mediu'],
    options: [
      { name: 'PVC', materialId: 'tamplarie-pvc', texture: 'pvc', scores: [5, 5, 3, 5, 2, 2], pros: ['Cel mai mic preț pentru același Uw', 'Nu se vopsește'], cons: ['Se dilată la soare', 'Rame mai late'], pickIf: 'Ai ferestre obișnuite și vrei izolare bună fără să depășești bugetul.' },
      { name: 'Lemn stratificat', materialId: 'tamplarie-lemn', texture: 'wood', scores: [2, 5, 4, 2, 3, 5], pros: ['Cald, reparabil', 'Potrivit la case vechi'], cons: ['Refinisare la câțiva ani', 'Preț mare'], pickIf: 'Restaurezi sau îți dorești lemn și accepți întreținerea.' },
      { name: 'Aluminiu', materialId: 'tamplarie-aluminiu', texture: 'metal', scores: [2, 3, 5, 5, 5, 3], pros: ['Rigid, rame subțiri', 'Culori stabile'], cons: ['Izolarea bună se plătește', 'Fără barieră termică face condens'], pickIf: 'Ai panouri mari sau culori închise în plin soare.' },
    ],
  },
  {
    id: 'dublu-sau-tripan', question: 'Geam dublu sau tripan?', module: 'ferestre',
    short: 'La casă nouă, tripan cu distanțier cald. La renovarea unui apartament, un dublu low-e bun, montat etanș, rămâne o alegere corectă.',
    start: ['Izolare', 'Confort lângă geam'], criteria: ['Preț', 'Izolare', 'Confort lângă geam', 'Căldură de la soare', 'Greutate mică'],
    options: [
      { name: 'Dublu, low-e și argon', texture: 'glass', scores: [5, 3, 3, 5, 5], pros: ['Mai ieftin și mai ușor', 'Intră mai mult soare iarna'], cons: ['Uw iese de regulă peste 1,11', 'Mai rece la atingere'], pickIf: 'Schimbi ferestre la bloc, cu profil subțire sau buget limitat.' },
      { name: 'Tripan, low-e și argon', materialId: 'geam-tripan', texture: 'glass', scores: [3, 5, 5, 4, 2], pros: ['Pierde cam jumătate prin geam', 'Fața interioară rămâne caldă'], cons: ['Greu pentru feronerie', 'Nu garantează liniște'], pickIf: 'Construiești nou sau faci o renovare energetică serioasă.' },
    ],
  },
  {
    id: 'eps-sau-vata', question: 'EPS sau vată bazaltică pe fațadă?', module: 'izolatii',
    short: 'La o casă fără fotovoltaice, departe de vecini, EPS de 15 cm cu fâșii de vată. Cu panouri fotovoltaice, normativul de incendiu cere fațadă incombustibilă, deci vată. La fel lângă vecin, la garaj sau pe lemn.',
    start: ['Preț', 'Montaj ușor'], criteria: ['Preț', 'Izolare', 'Rezistență la foc', 'Izolare fonică', 'Trecerea vaporilor', 'Montaj ușor'],
    options: [
      { name: 'EPS', materialId: 'eps', texture: 'eps', scores: [5, 4, 1, 1, 2, 5], pros: ['Cam jumătate din prețul vatei', 'Ușor și cunoscut de echipe'], cons: ['Arde, clasa E', 'Nu ajută la zgomot'], pickIf: 'Ai casă din zidărie, fără fotovoltaice, distanță față de vecini și buget normal.' },
      { name: 'EPS grafitat', materialId: 'eps-grafitat', texture: 'eps', scores: [4, 5, 1, 1, 2, 3], pros: ['Mai subțire la aceeași izolare', 'Încă accesibil'], cons: ['Se deformează la soare în montaj', 'Arde ca EPS-ul alb'], pickIf: 'Nu ai loc de 15-20 cm la streașină sau balcon și nu pui fotovoltaice.' },
      { name: 'Vată bazaltică', materialId: 'vata-bazaltica', texture: 'mineralwool', scores: [2, 4, 5, 4, 5, 3], pros: ['Nu arde, clasa A1', 'Amortizează zgomotul'], cons: ['Mai scumpă și mai grea', 'Trebuie ferită de ploaie'], pickIf: 'Casa are sau va avea fotovoltaice, e aproape de alta ori are structură din lemn.' },
    ],
  },
  {
    id: 'tencuiala-ipsos-sau-ciment', question: 'Tencuială pe ipsos sau pe ciment-var?', module: 'finisaje',
    short: 'Ipsos în living și dormitoare, ciment-var în băi, garaj și subsol. În aceeași casă pot exista amândouă.',
    criteria: ['Preț', 'Rezistență la umezeală', 'Rezistență la lovituri', 'Suprafață netedă', 'Viteză'],
    options: [
      { name: 'Ipsos', materialId: 'tencuiala-ipsos', texture: 'gypsum', scores: [4, 1, 2, 5, 5], pros: ['Netedă dintr-o trecere', 'Cere mai puțin glet'], cons: ['Se înmoaie la apă', 'Doar la interior'], pickIf: 'Tencuiești camere uscate și vrei pereți netezi repede.' },
      { name: 'Ciment-var', materialId: 'tencuiala-ciment-var', texture: 'plaster', scores: [4, 5, 5, 2, 2], pros: ['Suportă umezeala', 'Tare la lovituri'], cons: ['Aspră, cere glet sau tinci', 'Se usucă mai încet'], pickIf: 'Tencuiești băi, garaj, spații reci sau exterior.' },
    ],
  },
  {
    id: 'triplu-laminat-spc', question: 'Triplustratificat, laminat sau SPC?', module: 'finisaje',
    short: 'Triplustratificat unde vrei lemn pentru mulți ani, SPC unde apare apă, laminat când bugetul e mic și camera uscată.',
    criteria: ['Preț', 'Rezistență la apă', 'Rezistență la zgâriat', 'Se poate recondiționa', 'Merge cu încălzirea', 'Mediu'],
    options: [
      { name: 'Triplustratificat', materialId: 'parchet-triplustratificat', texture: 'parquet', scores: [2, 2, 2, 4, 3, 4], pros: ['Lemn adevărat', 'Se poate șlefui'], cons: ['Se marchează ușor', 'Cel mai scump din cele trei'], pickIf: 'Îți dorești lemn în living și dormitoare și stai mult în casă.' },
      { name: 'Laminat', materialId: 'parchet-laminat', texture: 'parquet', scores: [5, 2, 4, 1, 3, 3], pros: ['Ieftin, ușor de montat', 'Suprafață dură'], cons: ['Se umflă la apă', 'Nu se recondiționează'], pickIf: 'Ai buget mic, camere uscate și vrei să montezi singur.' },
      { name: 'SPC', materialId: 'spc-lvt', texture: 'pvc', scores: [4, 5, 4, 1, 5, 1], pros: ['Placa nu se teme de apă', 'Subțire, transmite bine căldura'], cons: ['Plastic, greu de reciclat', 'Cere suport foarte plan'], pickIf: 'Ai bucătărie deschisă, copii mici, câine sau apartament de închiriat.' },
    ],
  },
  {
    id: 'lavabila-silicatica-var', question: 'Lavabilă, silicatică sau var?', module: 'finisaje',
    short: 'Lavabilă clasa 1 sau 2 în casa obișnuită. Silicatică sau var pe tencuieli minerale, mai ales la case vechi.',
    criteria: ['Preț', 'Se spală', 'Trecerea vaporilor', 'Ușor de aplicat', 'Culori'],
    options: [
      { name: 'Lavabilă', materialId: 'vopsea-lavabila', texture: 'paint', scores: [4, 5, 2, 5, 5], pros: ['Se șterge și se retușează ușor', 'Orice nuanță'], cons: ['Se poate coji după multe straturi', 'Mai închisă la vapori'], pickIf: 'Ai glet sau gips-carton și pereți atinși zilnic.' },
      { name: 'Silicatică', materialId: 'vopsea-silicatica', texture: 'paint', scores: [3, 3, 5, 3, 3], pros: ['Se leagă de suportul mineral', 'Neprietenoasă cu mucegaiul'], cons: ['Nu merge direct peste lavabilă veche', 'Caustică la aplicare'], pickIf: 'Ai tencuială minerală și vrei vopsea deschisă la vapori, care ține mult.' },
      { name: 'Var', texture: 'plaster', scores: [5, 1, 5, 2, 2], pros: ['Foarte ieftin', 'Bun pe tencuială de var'], cons: ['Se ia pe haine dacă e simplu', 'Cere multe mâini subțiri'], pickIf: 'Restaurezi o casă veche sau vopsești o pivniță.' },
    ],
  },
  {
    id: 'singur-sau-angajezi', question: 'Faci singur sau angajezi?', module: 'renovare',
    short: 'Fă singur demontările simple, vopsitul și pardoseala cu click. Angajează pentru structură, electric, gaz, acoperiș și hidroizolații.',
    criteria: ['Cost', 'Timp', 'Calitate previzibilă', 'Garanție', 'Cât înveți'],
    options: [
      { name: 'Faci singur', texture: 'paint', scores: [5, 1, 2, 1, 5], pros: ['Economisești manopera', 'Înveți cum e făcută casa ta'], cons: ['Durează de câteva ori mai mult', 'Greșelile le plătești tu'], pickIf: 'Lucrarea e reversibilă, iar o greșeală strică doar aspectul.' },
      { name: 'Meseriași pe lucrări', texture: 'screed', scores: [3, 3, 3, 3, 4], pros: ['Alegi omul potrivit pe fiecare meserie', 'Poți cumpăra materialele'], cons: ['Tu coordonezi și verifici', 'Pauze între echipe'], pickIf: 'Ai timp să fii des pe șantier și o listă clară de lucrări.' },
      { name: 'Firmă, la cheie', texture: 'brick', scores: [1, 5, 4, 5, 1], pros: ['Un singur contract și un singur responsabil', 'Echipe sincronizate'], cons: ['Cel mai mare preț', 'Depinzi de o singură firmă'], pickIf: 'Lucrarea e mare, are proiect și nu poți sta pe șantier.' },
    ],
  },
] satisfies Comparison[]
