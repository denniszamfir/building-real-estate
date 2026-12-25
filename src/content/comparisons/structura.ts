import type { Comparison } from '../types.ts'

export default [
  {
    id: 'caramida-sau-bca',
    question: 'Cărămidă sau BCA?',
    module: 'pereti',
    short: 'Pentru pereții portanți ai unei case cu etaj în România, cărămida cu goluri. BCA-ul câștigă la compartimentări și la case parter din zone seismice liniștite, dacă proiectul îl acceptă.',
    criteria: ['Rezistență', 'Izolare termică', 'Izolare fonică', 'Viteză de lucru', 'Comportare la apă', 'Preț'],
    options: [
      {
        name: 'Cărămidă cu goluri', materialId: 'caramida-goluri', texture: 'hollowbrick', scores: [5, 3, 4, 3, 4, 3],
        pros: ['Rezistență de 3-4 ori mai mare la compresiune', 'Mai grea, deci mai bună la zgomot', 'Suportă mai bine umezeala de șantier'],
        cons: ['Izolează mai slab', 'Se sparge la șanțuri', 'Zidire mai lentă'],
        pickIf: 'Construiești P+M sau P+1, mai ales în sud și est.',
      },
      {
        name: 'BCA', materialId: 'bca', texture: 'bca', scores: [2, 4, 3, 5, 2, 4],
        pros: ['Se taie ușor și iese drept', 'Izolează de vreo două ori mai bine', 'Încarcă mai puțin planșeul'],
        cons: ['Rezistență mică', 'Suge apă', 'Cere ancore speciale pentru greutăți'],
        pickIf: 'Faci compartimentări sau o casă parter pentru care inginerul a calculat BCA.',
      },
    ],
  },
  {
    id: 'zidarie-lemn-metal',
    question: 'Casă din zidărie, din lemn sau pe metal?',
    module: 'structura',
    short: 'Zidăria confinată e alegerea sigură pentru cei mai mulți, fiindcă găsești echipe și materiale peste tot. Lemnul merită dacă vrei viteză și ai o firmă cu detalii bune, iar metalul numai cu izolație continuă la exterior.',
    start: ['Ușor de găsit echipă', 'Comportare la umezeală'], criteria: ['Ușor de găsit echipă', 'Viteză pe șantier', 'Comportare la umezeală', 'Izolare în grosime mică', 'Stabilitate termică vara', 'Impact asupra mediului'],
    options: [
      {
        name: 'Zidărie confinată', materialId: 'caramida-goluri', texture: 'hollowbrick', scores: [5, 2, 4, 2, 5, 2],
        pros: ['Sistem cunoscut de toate echipele', 'Masă care păstrează temperatura', 'Iartă mai ușor o mică infiltrație'],
        cons: ['Șantier lung, cu multă apă în lucrare', 'Pereți groși după izolare', 'Grea, deci atrage forțe seismice mai mari'],
        pickIf: 'Vrei o casă pentru zeci de ani și ai zidari buni aproape.',
      },
      {
        name: 'Lemn', materialId: 'lemn-structural', texture: 'wood', scores: [3, 5, 2, 5, 2, 5],
        pros: ['Montaj rapid și uscat', 'Izolația stă în grosimea peretelui', 'Ușoară la cutremur'],
        cons: ['Sensibilă la detalii de vapori', 'Se încălzește repede vara', 'Zgomot între etaje, fără măsuri'],
        pickIf: 'Ai proiect complet și o firmă care acceptă test de etanșeitate.',
      },
      {
        name: 'Metal ușor', materialId: 'structura-metalica-usoara', texture: 'metal', scores: [2, 5, 3, 3, 2, 3],
        pros: ['Dimensiuni exacte', 'Nu putrezește', 'Foarte ușoară'],
        cons: ['Punți termice la fiecare profil', 'Puține echipe pentru locuințe', 'Cere protecție la foc'],
        pickIf: 'Mansardezi sau etajezi după expertiză, cu o firmă specializată în locuințe.',
      },
    ],
  },
  {
    id: 'fundatie-continua-sau-radier',
    question: 'Fundație continuă sau radier?',
    module: 'fundatie',
    short: 'Pe teren bun și uscat, fundația continuă. Pe teren slab sau neuniform, ori la o casă foarte bine izolată, radierul. Decizia o ia inginerul, cu studiul geotehnic în față.',
    start: ['Economie de beton', 'Modificări ulterioare la țevi'], criteria: ['Economie de beton', 'Comportare pe teren slab', 'Viteză', 'Izolare sub pardoseală', 'Modificări ulterioare la țevi'],
    options: [
      {
        name: 'Fundație continuă', materialId: 'beton-armat', texture: 'concrete', scores: [4, 2, 2, 3, 4],
        pros: ['Beton doar sub pereți', 'Soluție cunoscută de orice echipă', 'Țevile de sub pardoseală se pot corecta mai ușor'],
        cons: ['Săpături mai adânci', 'Mai multe etape și cofraje', 'Placa parterului se face separat'],
        pickIf: 'Studiul geotehnic arată teren bun, uscat, la mică adâncime.',
      },
      {
        name: 'Radier', materialId: 'beton-armat', texture: 'reinforced', scores: [2, 4, 4, 5, 1],
        pros: ['Împarte greutatea pe toată amprenta', 'Mai puține șanțuri', 'Se poate turna peste izolație continuă'],
        cons: ['Mult beton și armătură', 'Scurgerile trebuie fixate înainte', 'Cere strat suport compactat foarte bine'],
        pickIf: 'Terenul e slab, dar uniform, sau vrei pardoseala izolată fără întreruperi.',
      },
    ],
  },
  {
    id: 'ce-invelitoare-alegi',
    question: 'Țiglă ceramică, metalică sau șindrilă?',
    module: 'acoperis',
    short: 'Pentru o casă nouă cu pantă de peste 30°, țigla ceramică e investiția lungă. Dacă bugetul strânge sau șarpanta e ușoară, țiglă metalică de calitate. Șindrila o păstrezi pentru construcții mici sau forme complicate.',
    criteria: ['Durată de viață', 'Greutate mică', 'Liniște la ploaie', 'Preț de pornire bun', 'Reparații locale'],
    options: [
      {
        name: 'Țiglă ceramică', materialId: 'tigla-ceramica', texture: 'rooftile', scores: [5, 1, 5, 2, 5],
        pros: ['Durează decenii', 'Tăcută', 'Schimbi o singură țiglă'],
        cons: ['35-50 kg/mp', 'Manoperă mai scumpă', 'Nu merge pe orice pantă'],
        pickIf: 'Construiești acum șarpanta și vrei să nu te mai gândești la ea.',
      },
      {
        name: 'Țiglă metalică', materialId: 'tigla-metalica', texture: 'metal', scores: [3, 5, 2, 4, 3],
        pros: ['Ușoară și rapid de montat', 'Preț bun', 'Potrivită la recondiționări'],
        cons: ['Mai zgomotoasă', 'Șuruburi și garnituri de verificat', 'Ruginește la tăieturi'],
        pickIf: 'Ai buget limitat sau o șarpantă care nu suportă greutate.',
      },
      {
        name: 'Șindrilă bituminoasă', materialId: 'sindrila-bituminoasa', texture: 'membrane', scores: [2, 4, 4, 3, 3],
        pros: ['Urmează orice formă', 'Silențioasă', 'Pierderi mici la tăiere'],
        cons: ['Viață mai scurtă', 'Suportul continuu ridică prețul', 'Îmbătrânește la soare'],
        pickIf: 'Acoperi un foișor, un garaj sau un acoperiș cu multe rotunjiri.',
      },
    ],
  },
  {
    id: 'pante-sau-terasa',
    question: 'Acoperiș în pante sau terasă?',
    module: 'acoperis',
    short: 'Pentru o casă obișnuită, două ape simple: mai ieftin, mai ușor de reparat și iartă greșelile. Terasa merită dacă o folosești sau dacă arhitectura o cere, cu firmă specializată și întreținere anuală.',
    criteria: ['Toleranță la greșeli', 'Întreținere ușoară', 'Spațiu folosibil', 'Preț bun', 'Libertate de formă'],
    options: [
      {
        name: 'Două ape', materialId: 'tigla-ceramica', texture: 'rooftile', scores: [4, 4, 3, 4, 3],
        pros: ['Apa pleacă singură', 'Infiltrația se găsește mai ușor', 'Pod sau mansardă dedesubt'],
        cons: ['Mansarda are colțuri joase', 'Casă mai înaltă', 'Doliile și lucarnele aduc riscuri'],
        pickIf: 'Vrei cel mai bun raport între cost, durată și liniște.',
      },
      {
        name: 'Terasă', materialId: 'membrana-epdm', texture: 'membrane', scores: [2, 2, 4, 2, 5],
        pros: ['Poate deveni loc de stat', 'Volume moderne, libere', 'Loc pentru panouri solare orientate cum vrei'],
        cons: ['O îmbinare greșită udă izolația', 'Scurgerile se curăță regulat', 'Depistarea unei găuri e dificilă'],
        pickIf: 'Chiar vei folosi terasa și ai buget pentru o hidroizolație făcută de specialiști.',
      },
    ],
  },
  {
    id: 'planseu-beton-sau-lemn',
    question: 'Planșeu din beton sau din lemn?',
    module: 'structura',
    short: 'La o casă din zidărie cu etaj, betonul: leagă pereții la cutremur și oprește vocile. Lemnul e firesc la casele din lemn, la mansarde și la clădiri vechi care nu suportă greutate.',
    start: ['Leagă pereții la cutremur', 'Izolare fonică'], criteria: ['Leagă pereții la cutremur', 'Greutate mică', 'Izolare fonică', 'Viteză', 'Impact asupra mediului'],
    options: [
      {
        name: 'Placă din beton armat', materialId: 'beton-armat', texture: 'reinforced', scores: [5, 1, 4, 2, 1],
        pros: ['Leagă rigid toți pereții', 'Rezistă la foc', 'Fără vibrații la mers'],
        cons: ['Circa 375 kg/mp la 15 cm', 'Cofraj, popi și săptămâni de întărire', 'Zgomotul de pași cere șapă flotantă'],
        pickIf: 'Ai pereți din zidărie și cineva va locui la etaj.',
      },
      {
        name: 'Grinzi din lemn', materialId: 'lemn-structural', texture: 'wood', scores: [3, 5, 2, 5, 5],
        pros: ['Montaj rapid, uscat', 'Ușor pentru pereți vechi', 'Loc pentru izolație și instalații între grinzi'],
        cons: ['Vibrează și transmite pași', 'Cere placă rigidă și ancoraje serioase', 'Sensibil la umezeală la capete'],
        pickIf: 'Casa e din lemn sau lucrezi la o clădire veche, după expertiză.',
      },
    ],
  },
] satisfies Comparison[]
