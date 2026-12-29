import { from } from '../gratuite.ts'
import type { Paid } from '../platite.ts'
import type { Lesson } from '../types.ts'

/** Lecțiile plătite din modulul 2, Proiectul. */
const lectii: Paid = mods => {
  const { S, src } = from(mods)
  const F = 'proiect-foaia-si-scara', Z = 'proiect-pereti-in-plan', U = 'proiect-usi-ferestre-scara', C = 'proiect-cotele', A = 'proiect-prima-casa', O = 'proiect-spatii-si-soare', V = 'proiect-verifici-planul', M = 'proiect-schita-la-3d'
  const trasare = S(C, 6, 'scenario'), program = S(A, 3, 'facts'), forme = S(O, 7, 'choice'), etape = S(A, 9, 'order'), loc = S(A, 7, 'scenario'), verificari = S(V, 4, 'facts'), concret = S(M, 8, 'text'), idei = S(M, 9, 'order'), constructor = S(M, 10, 'scenario')

  const desenezi: Lesson = {
    id: 'proiect-desenezi-la-scara', title: 'Desenezi planul la scară', minutes: 12,
    goal: 'La final știi să alegi scara și foaia, să desenezi pereții și golurile la mărimea lor și să prinzi o măsură greșită.',
    steps: [
      { ...S(F, 1, 'choice'), pic: 'proiect-casa-si-foaia' },
      { ...S(F, 4, 'facts'), pic: 'proiect-scari' },
      { ...S(F, 3, 'estimate'), question: 'O casă are 10,80 m lungime la exterior. Câți centimetri ocupă pe hârtie, la scara 1:50?', pic: 'proiect-pe-foaie' },
      { ...S(F, 5, 'choice'), question: 'La 1:50, casa ocupă 21,6\u00a0×\u00a017,6\u00a0cm. Jos și în stânga mai vrei cam 3\u00a0cm pentru măsuri. Ce foaie alegi?', pic: 'proiect-ce-foaie' },
      { type: 'text', title: 'Pereții sunt fâșii, nu linii', body: [
        'Planul taie casa pe la un metru de podea. Ce e tăiat se desenează gros, deci pereții se văd primii. Aici sunt portocalii, ca să îi găsești ușor. Pe o planșă sunt negri. Fâșia galbenă din jur e **izolația**.',
        'Un **perete portant** ține greutatea de deasupra. Un **perete despărțitor** doar împarte spațiul și e mai subțire: aici are 11,5 cm. Grosimea e un indiciu. Dovada e planul de structură.',
      ], figure: { kind: 'plan', title: 'Casa de 10 × 8 m, fără uși și ferestre', upTo: 'pereti' } },
      { ...S(Z, 7, 'order'), icons: ['limita', 'caramizi', 'straturi', 'tare', 'randuri'] },
      { ...S(U, 4, 'estimate'), max: 140, question: 'Foaia ușii, adică partea care se mișcă, are 80 cm. În jurul ei mai intră rama fixă și spuma de montaj. Cât de lat lași golul în zid?', why: 'Rama fixă și spuma de montaj cer cam 8-10 cm în plus. Dacă lași exact 80, ușa nu mai intră sau trebuie tăiat zidul.', pic: 'proiect-gol-usa' },
      { type: 'text', title: 'Cotele merg în șiruri', body: [
        '**Cotele** sunt măsurile scrise pe plan, de obicei în metri. Un **șir de cote** e o linie împărțită în bucăți. Aproape de casă stau bucățile, mai în afară stă totalul.',
        'Citește jos: 6,00 e livingul, 4,00 e bucătăria, până la mijlocul peretelui dintre ele. Dedesubt, 10,80 e casa întreagă, cu pereții exteriori.',
        'Hârtia se poate micșora la tipărire, iar atunci rigla minte. De aceea pe șantier se lucrează după cifra scrisă.',
      ], figure: { kind: 'plan', title: 'Două șiruri jos, două în stânga', upTo: 'cote' } },
      { ...S(C, 5, 'estimate'), pic: 'proiect-sir' },
      { ...trasare, situation: 'Mâine se trasează casa, adică se marchează pe teren cu țăruși și sfoară. În seara asta observi că un șir de cote dă cu 20 cm mai mult decât totalul.', pic: 'proiect-trasare' },
    ],
    remember: ['Întâi scara, apoi foaia. La 1:50, un metru are 2 cm pe hârtie.', 'Pereții au grosime, iar golul din zid e cu circa 10 cm mai lat decât foaia ușii.', 'Bucățile unui șir de cote trebuie să dea exact totalul.'],
    sources: [...src(F, 'Ordinul Arhitecților', 'UTCN', 'UPT', 'illustrarch'), ...src(Z, 'Hornbach: cărămidă'), ...src(U, 'Hornbach, catalog', 'Hornbach: golul', 'EPFL'), ...src(C, 'UPT')],
  }

  const proiectezi: Lesson = {
    id: 'proiect-iti-proiectezi-casa', title: 'Îți proiectezi prima casă', minutes: 14,
    goal: 'La final știi să treci de la viața ta de zi cu zi la un plan care încape în buget, cu o scară pe care se urcă ușor.',
    steps: [
      { ...S(A, 1, 'choice'), pic: 'proiect-lot' },
      { type: 'text', title: 'Întâi bule, apoi pereți', pic: 'proiect-bule', body: [
        'Desenezi fiecare cameră ca o **bulă**, mai mare sau mai mică după importanță. Linia groasă unește ce se folosește împreună. Linia subțire unește ce trebuie doar să fie aproape. Încă nu există pereți.',
        'Apoi desparți **zona de zi** de **zona de noapte**. Un musafir ajunge la baie fără să treacă pe lângă dormitoare. Cumpărăturile ajung la frigider fără să treacă prin living.',
      ] },
      { ...program, title: 'Programul unei familii de 4', pic: 'proiect-program', rows: [...program.rows.slice(0, 2), { label: 'Trei dormitoare', value: '15 + 11 + 11 mp', note: 'Unul mare și două egale.' }, ...program.rows.slice(4, 6).map(({ label, value }) => ({ label, value })), { ...program.rows[6], note: 'Suprafața pe care calci, fără pereți.' }] },
      { ...S(A, 4, 'estimate'), pic: 'proiect-util' },
      { ...forme, question: 'Ai de ales între trei planuri, fiecare de 110 mp utili. Care e cel mai bun?', pic: 'proiect-forme' },
      { type: 'text', title: 'Scara urmează pasul omului', pic: 'proiect-treapta', body: [
        'Notezi cu h înălțimea treptei și cu l adâncimea pe care calci. La o scară comodă, **2h + l** face **62-64 cm**. La scările principale, normativul NP 063 recomandă trepte de 16,6-17,5 cm înălțime.',
        'Toate treptele trebuie să fie egale. Pe una mai înaltă cu 2 cm te împiedici, fiindcă piciorul a învățat ritmul. Dacă scara nu încape în linie dreaptă, o întorci pe un **podest**, adică o platformă plată între două rampe.',
      ] },
      { ...S(A, 6, 'estimate'), max: 30, pic: 'proiect-inaltimi' },
      { ...loc, pic: 'proiect-scara-loc', options: loc.options.map(o => ({ ...o, text: o.text.replace('golul în planșeu', 'golul din podeaua etajului') })) },
      { ...etape, items: etape.items.map(x => x.replace('Bule de funcțiuni', 'Bulele camerelor').replace('structuristul', 'inginerul de structură')), icons: ['calendar', 'loc', 'soare', 'rigla', 'inaltime', 'santier'] },
      { ...S(A, 11, 'scenario'), pic: 'proiect-buget' },
    ],
    remember: ['Începi cu o zi din viața ta, apoi bule, soare, plan la scară și verificare. Fațada vine la urmă.', 'La scară, 2h + l face 62-64 cm, iar treptele sunt egale.', 'Prețul se socotește la metri construiți, nu la cei utili.'],
    sources: [...src(A, 'NP 057-02', 'Kapal', 'NP 063-2002', 'Mansarda Casei', 'Destijl', 'Planex'), ...src(O, 'AICPS')],
  }

  const verifici: Lesson = {
    id: 'proiect-verifici-si-alegi-programul', title: 'Verifici planul și alegi programul', minutes: 20,
    goal: 'La final știi să găsești greșelile din planul tău și să alegi programul în care îl faci 3D.',
    steps: [
      { ...S(V, 1, 'choice'), pic: 'proiect-nemobilat' },
      { ...verificari, title: 'Patru verificări, cu cifre', pic: 'proiect-verificari', rows: verificari.rows.filter(r => !r.label.startsWith('Camera de zi')) },
      { ...S(V, 3, 'estimate'), question: 'O baie are 1,80 m lățime pe plan. Vasul de toaletă iese cam 65 cm din perete. Câți centimetri rămân liberi în fața lui?', pic: 'proiect-fata-wc' },
      { ...S(V, 5, 'match'), icons: ['pat', 'usa', 'rost', 'calcul'] },
      S(V, 7, 'lab'),
      { type: 'text', title: 'Trei programe, trei feluri de a gândi', pic: 'proiect-programe', body: [
        '**AutoCAD** e o planșetă digitală: linii exacte în 2D, pe **layere**, adică folii transparente suprapuse. **SketchUp** e plastilină: tragi de o suprafață și devine volum.',
        '**Revit** și **ArchiCAD** sunt BIM, adică model cu informații. Programul știe că peretele are cărămidă, izolație și o înălțime. Îl muți o dată și se schimbă în toate desenele.',
      ] },
      { ...S(M, 3, 'match'), icons: ['sus', 'straturi', 'caramizi'] },
      { ...concret, body: [
        'Pentru casa ta, începe cu **SketchUp** în varianta gratuită. După câteva seri vezi volume și umbre, exact ce îți trebuie ca să discuți cu arhitectul.',
        'Fiecare obiect terminat îl faci **grup**. Altfel se lipește de restul, iar când muți masa se întinde și peretele.',
        'Treci la **Revit** sau **ArchiCAD** doar dacă vrei să lucrezi în domeniu.',
      ] },
      { ...idei, items: idei.items.map((x, i) => (i ? x : 'Schiță de mână cu camerele')), icons: ['proiect', 'rigla', 'tare', 'usa', 'living', 'soare'] },
      { ...constructor, pic: 'proiect-model', options: constructor.options.map(o => ({ ...o, text: o.text.replace('structurist', 'inginerul de structură') })) },
    ],
    remember: ['Mobila desenată la mărimea reală arată dacă planul funcționează.', 'Pentru casa ta ajunge SketchUp. Revit și ArchiCAD sunt pentru cine lucrează în domeniu.', 'Planul și modelul tău sunt o temă bună pentru arhitect, nu un proiect de execuție.'],
    sources: [...src(V, 'Legea locuinței', 'Ordinul Arhitecților', 'Legea 50/1991'), ...src(M, 'SketchUp Community', 'SketchUp Help', 'Autodesk', 'AI BIM Tool', 'SketchUp: planuri', 'Prețul Revit')],
  }
  return [desenezi, proiectezi, verifici]
}
export default lectii
