import type { Comparison } from '../types.ts'

export default [
  {
    id: 'parter-sau-etaj',
    question: 'Casă pe parter sau cu etaj?',
    module: 'proiect',
    short: 'Până la 110-120 mp utili, pe un teren destul de lat, parterul e mai simplu și mai comod pentru toată viața. Pe lot mic sau peste 130 mp, etajul câștigă la cost și la curte rămasă liberă.',
    criteria: ['Cost pe mp util', 'Curte rămasă', 'Confort la orice vârstă', 'Simplitate de execuție', 'Separare zi și noapte', 'Căldură pierdută'],
    options: [
      {
        name: 'Parter', texture: 'soil', scores: [3, 2, 5, 5, 3, 3],
        pros: ['Fără scară, bun pentru copii mici și bătrânețe', 'Fiecare cameră poate ieși în curte', 'Structură și schele mai simple'],
        cons: ['Fundație și acoperiș mari pentru aceeași suprafață', 'Ocupă mult din lot și din POT', 'Hol mai lung între zi și noapte'],
        pickIf: 'Ai cel puțin 500-600 mp de teren, vrei sub 120 mp utili și plănuiești să rămâi acolo.',
      },
      {
        name: 'Parter și etaj', texture: 'reinforced', scores: [4, 5, 2, 3, 5, 4],
        pros: ['Aceeași suprafață cu fundație și acoperiș mai mici', 'Dormitoare liniștite, separate', 'Formă compactă, mai puține pierderi de căldură'],
        cons: ['Scara și golul ei iau din suprafață', 'Planșeu, armare și schele în plus', 'Dormitor și baie sus, greu de folosit cu un picior în ghips'],
        pickIf: 'Lotul e îngust sau ai nevoie de peste 130 mp utili. Pune totuși o cameră și un duș la parter.',
      },
    ],
  },
  {
    id: 'proiect-tip-sau-la-comanda',
    question: 'Proiect tip sau proiect la comandă?',
    module: 'proiect',
    short: 'Proiectul la comandă, dacă lotul are pantă, front îngust sau orientare dificilă. Proiectul tip e bun pe un teren simplu, doar dacă pui în buget adaptarea la teren, la zona seismică și la regulamentul local.',
    criteria: ['Preț de pornire', 'Potrivire cu terenul', 'Potrivire cu familia', 'Viteză', 'Risc de costuri ascunse'],
    options: [
      {
        name: 'Proiect tip adaptat', texture: 'wood', scores: [4, 2, 2, 5, 2],
        pros: ['Vezi casa înainte să plătești', 'Planșe disponibile repede', 'Cost inițial mic: estimare, 400-2.000 euro la catalog, fără adaptare'],
        cons: ['Fundația și structura trebuie recalculate pentru terenul tău', 'Oglindirea sau mutarea ferestrelor costă', 'Poate să nu respecte POT, retragerile sau înălțimea locală'],
        pickIf: 'Terenul e plat și lat, îți place planul aproape fără schimbări și ai un arhitect local care îl adaptează și semnează.',
      },
      {
        name: 'Proiect la comandă', texture: 'paint', scores: [2, 5, 5, 3, 4],
        pros: ['Planul pornește de la lot, soare și viața ta', 'Structura e calculată direct pentru zona ta', 'Un om răspunde de coordonare'],
        cons: ['De obicei 50-190 lei/mp, plus câteva luni de discuții', 'Cere decizii și timp din partea ta', 'Rezultatul depinde mult de arhitect'],
        pickIf: 'Lotul are o particularitate sau construiești o singură dată. La o casă de sute de mii de lei, diferența de proiect e mică.',
      },
    ],
  },
  {
    id: 'sketchup-autocad-sau-revit',
    question: 'SketchUp, AutoCAD sau Revit pentru început?',
    module: 'proiect',
    short: 'Începe cu SketchUp gratuit: în câteva seri vezi casa în 3D. Adaugă noțiuni de AutoCAD ca să citești fișierele proiectanților. Revit merită doar dacă vrei să lucrezi în domeniu.',
    criteria: ['Ușor de învățat', 'Preț', 'Simți spațiul în 3D', 'Desen 2D exact', 'Cantități și informații', 'Util ca meserie'],
    options: [
      {
        name: 'SketchUp', texture: 'wood', scores: [5, 5, 5, 2, 2, 3],
        pros: ['Primul model util în câteva ore', 'Variantă gratuită în browser', 'Umbre și plimbare prin model'],
        cons: ['Versiunea gratuită are limite la import, extensii și descărcări', 'Fără grupuri, modelul se lipește și devine haos', 'Planșele tehnice cer o versiune plătită'],
        pickIf: 'Vrei să îți înțelegi casa și să vorbești mai bine cu arhitectul.',
      },
      {
        name: 'AutoCAD', texture: 'metal', scores: [3, 3, 1, 5, 2, 4],
        pros: ['Standardul fișierelor DWG', 'Precizie, layere și cote clare', 'Varianta LT ajunge pentru desen 2D'],
        cons: ['Planul, secțiunea și fațada se corectează separat', 'Spațiul e greu de simțit în 2D', 'Abonament: LT circa 540 USD pe an, varianta completă circa 2.095'],
        pickIf: 'Primești fișiere DWG și vrei să măsori, să verifici sau să desenezi exact.',
      },
      {
        name: 'Revit', texture: 'glass', scores: [1, 1, 4, 5, 5, 5],
        pros: ['Muți un perete și se actualizează toate desenele', 'Scoate tabele de cantități din model', 'Foarte cerut în birourile de proiectare'],
        cons: ['Învățare de luni, nu de seri', 'Circa 3.005 USD pe an la preț de listă', 'Rulează pe Windows și cere un calculator bun'],
        pickIf: 'Vrei o meserie în arhitectură sau inginerie, ideal cu licență educațională. ArchiCAD e alternativa bună, tot BIM.',
      },
    ],
  },
  {
    id: 'blat-hpl-cuart-sau-sinterizata',
    question: 'Blat HPL, cuarț sau piatră sinterizată?',
    module: 'interior',
    short: 'Pentru prima bucătărie, HPL bun și banii rămași în feronerie. Dacă blatul e pe 20 de ani și gătești zilnic, cuarțul e echilibrul bun. Sinterizata se justifică la soare, la exterior sau la buget generos.',
    start: ['Preț', 'Ușor de montat'], criteria: ['Preț', 'Rezistență la căldură', 'Rezistență la apă', 'Rezistență la ciobire', 'Ușor de montat', 'Durată de viață'],
    options: [
      {
        name: 'Laminat HPL 38 mm', materialId: 'blat-hpl', texture: 'clt', scores: [5, 2, 2, 4, 5, 2],
        pros: ['Circa 100-300 lei/ml', 'Orice tâmplar îl montează', 'Ușor de schimbat'],
        cons: ['Apa intră la îmbinări și decupaje', 'Oala fierbinte lasă urmă', 'Nu suportă bine chiuveta sub blat'],
        pickIf: 'Bugetul e strâns sau vrei să schimbi bucătăria peste 10 ani.',
      },
      {
        name: 'Cuarț compozit', materialId: 'blat-cuart-compozit', texture: 'stone', scores: [3, 3, 5, 4, 3, 4],
        pros: ['Aproape fără absorbție de lichide', 'Chiuvetă sub blat', 'Circa 500-2.300 lei/ml'],
        cons: ['Rășina se teme de șoc termic', 'Nu merge afară', 'Greu și tăiat doar umed, în atelier'],
        pickIf: 'Gătești zilnic și ai obiceiul de a folosi suport pentru oale.',
      },
      {
        name: 'Piatră sinterizată', materialId: 'piatra-sinterizata', texture: 'tile', scores: [1, 5, 5, 2, 2, 5],
        pros: ['Cea mai bună la căldură', 'Rezistă la soare', 'Plăci mari, cu puține rosturi'],
        cons: ['Circa 1.300-3.600 lei/ml, fără manoperă', 'Muchii sensibile la lovituri', 'Montatori pricepuți mai greu de găsit'],
        pickIf: 'Ai bucătărie afară, blat în plin soare sau vrei aceeași placă pe blat și perete.',
      },
    ],
  },
] satisfies Comparison[]
