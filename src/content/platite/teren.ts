import { from } from '../gratuite.ts'
import type { Paid } from '../platite.ts'

const B = 'teren-buget-pe-etape', C = 'teren-acte-in-ordine', E = 'teren-echipa', A = 'teren-alegere-si-geotehnic'

/** Lecțiile plătite din modulul 1, Teren, acte și bani. */
const lectii: Paid = mods => {
  const { S, src } = from(mods)
  const zile = S(C, 1, 'estimate'), sat = S(C, 6, 'scenario'), apa = S(A, 7, 'choice'), garantie = S(E, 8, 'text'), mana = S(E, 10, 'scenario')
  return [{
    id: 'teren-bani-pe-etape', title: 'Cum împarți banii pe etape?', minutes: 11,
    goal: 'La final știi cum se împart banii de la acte la mutare, cum compari două oferte și când plătești fiecare etapă.',
    steps: [
      { ...S(B, 3, 'choice'), pic: 'teren-oferte' },
      { type: 'text', title: 'La roșu, la gri, la cheie', pic: 'teren-etape', body: [
        '**La roșu** ai structura: fundație, pereți, planșee (plăcile dintre niveluri) și acoperiș. Ia cam jumătate din bani. **La gri** se adaugă de obicei ferestrele, instalațiile din pereți, tencuielile și șapa, stratul drept de sub pardoseală. **La cheie** poți intra cu mobila.',
        'Pe desen vezi cât ia fiecare parte dintr-o casă la cheie, orientativ. Prețurile sunt estimări pentru 2026, cu manoperă și TVA. Racordurile, gardul, aleile și mobila de bucătărie rar intră în ele, așa că le treci separat.',
      ] },
      { ...S(B, 5, 'order'), icons: ['beton', 'caramizi', 'tigla', 'usa', 'teava', 'straturi'] },
      { type: 'text', title: 'Primii bani pleacă pe acte', body: [
        'Proiectul, avizele, taxele și dirigintele iau cam 3-8% din buget, ca estimare. Proiectul și avizele se plătesc devreme, adesea înainte de credit. **Avizele** sunt acordurile cerute de la instituții.',
        'La sat, unele case merg pe **notificare**, o cale mai simplă, fără autorizație. Casa trebuie să fie doar pe parter și să aibă cel mult 150 mp.',
      ], figure: { kind: 'sequence', steps: [
        { title: 'Certificat de urbanism', icon: 'act', detail: 'Afli regulile terenului și ce avize îți trebuie.' },
        { title: 'Studii de teren', icon: 'teren', detail: 'Topografic și geotehnic. Cel geotehnic costă de obicei 800-2.500 lei.' },
        { title: 'PAC și avize', icon: 'proiect', detail: 'Proiectul pe care îl aprobă primăria.' },
        { title: 'Autorizație de construire', icon: 'stampila', detail: 'De aici ai drept să construiești.' },
        { title: 'Proiect tehnic', icon: 'rigla', detail: 'Toate detaliile pentru șantier. Pe el ceri oferta constructorului.' },
        { title: 'Recepție', icon: 'gata', detail: 'O comisie verifică lucrarea terminată.' },
      ] } },
      { ...zile, pic: 'teren-zile', question: 'Ai pregătit banii de fundație și ai depus dosarul complet pentru autorizație. În cel mult câte zile calendaristice trebuie să primești răspunsul, în procedura normală?' },
      { ...S(C, 9, 'match'), icons: ['act', 'proiect', 'stampila', 'rigla', 'gata'] },
      { ...sat, pic: 'teren-mansarda' },
      { type: 'text', title: 'Plătești în urma lucrării, nu înaintea ei', body: [
        'Leagă fiecare **tranșă**, adică fiecare parte din plată, de ceva ce se vede: fundație turnată, planșeu gata, acoperiș închis. Un avans mic pentru materiale e normal. Cu un avans cât jumătate de casă nu mai ai cum să ceri nimic.',
        '**Dirigintele de șantier**, specialistul care verifică pentru tine, confirmă cantitățile înainte de fiecare plată. Păstrează o sumă mică până se repară defectele de la recepție și scrie asta în contract.',
      ], figure: { kind: 'sequence', steps: [
        { title: 'Etapa e gata', icon: 'santier', detail: 'Constructorul anunță și prezintă cantitățile.' },
        { title: 'Dirigintele verifică', icon: 'lupa', detail: 'Compară cu proiectul și face poze.' },
        { title: 'Se corectează defectele', icon: 'tabla', detail: 'Înainte de plată, nu „la final”.' },
        { title: 'Plătești tranșa', icon: 'banca', detail: 'Pe factură, fără suma păstrată prin contract.' },
      ] } },
      { ...S(B, 9, 'choice'), pic: 'teren-impartire' },
      { ...S(B, 8, 'scenario'), pic: 'teren-iarna' },
    ],
    remember: [
      'Compari liste de lucrări, nu cuvintele „la roșu” sau „la gri”.',
      'Plătești doar etape terminate și verificate. Un avans mic e normal, unul mare nu.',
      'Când banii nu ajung, întâi închizi casa. Tai din suprafață și finisaje, niciodată din structură.',
    ],
    sources: [...src(B, 'Facetotibanii', 'Sigromid', 'Financiarul', 'Brig', 'Materiale.online', 'TVR Info'), ...src(C, 'Legea 169', 'Hauze', 'Academia'), ...src(A, 'Brig')],
  }, {
    id: 'teren-cine-raspunde', title: 'Cine răspunde de casa ta?', minutes: 9,
    goal: 'La final știi ce face fiecare om din echipă, pe cine întrebi când apare o problemă și cât timp răspunde fiecare pentru lucrare.',
    steps: [
      { ...apa, pic: 'teren-apa', question: 'Casa din plan are subsol, iar studiul geotehnic arată apă subterană la 1,2 m. Ce se schimbă cel mai mult în proiect?',
        options: apa.options.map(o => ({ ...o, why: o.why.replace('cere cuvă etanșă, scumpă și greu de reparat.', 'cere o cuvă etanșă, adică o cutie de beton prin care apa nu trece. E scumpă și greu de reparat. Hidroizolația oprește apa, iar drenajul o duce departe de casă.') })) },
      { type: 'text', title: 'Fiecare răspunde de partea lui', pic: 'teren-roluri', body: [
        '**Arhitectul** transformă viața ta în plan: camere, lumină, volum, acte. De obicei el coordonează proiectul. **Geotehnicianul** cercetează pământul și recomandă cum fundezi.',
        '**Inginerul structurist** calculează ce ține casa în picioare. **Inginerii de instalații** calculează curentul, apa, canalizarea și căldura. Dacă sari peste ei, țevile apar unde trebuia o grindă, iar centrala e aleasă din ochi.',
      ] },
      { type: 'text', title: 'Doi oameni care par la fel, dar nu sunt', pic: 'teren-diriginte', body: [
        '**Dirigintele de șantier** lucrează pentru tine și e autorizat de Inspectoratul de Stat în Construcții. Verifică materialele, proiectul și tot ce se acoperă, cum e armătura. La casele cu autorizație e obligatoriu. Costă de obicei 1-3% din valoarea lucrărilor.',
        '**Responsabilul tehnic cu execuția** (RTE) lucrează pentru constructor și răspunde de calitate din partea lui. Aceeași persoană nu poate avea ambele roluri, fiindcă s-ar controla singură.',
      ] },
      { ...S(E, 3, 'match'), icons: ['caramizi', 'soare', 'foc', 'straturi'] },
      { ...S(E, 5, 'choice'), pic: 'teren-inclus' },
      { ...S(E, 9, 'order'), icons: ['proiect', 'teren', 'calcul', 'lupa', 'santier'] },
      { ...garantie, body: [
        '**Recepția** e vizita de la final, în care o comisie verifică lucrarea. De la procesul-verbal semnat atunci curge garanția. Pentru o casă cu parter sau cu un etaj, legea cere minimum **1 an**. Poți negocia mai mult în contract, și merită.',
        '**Viciile ascunse** sunt defecte care nu se puteau vedea la recepție. Pentru ele răspunderea merge la 10 ani, iar pentru structură, pe toată viața casei. De aceea păstrezi **cartea tehnică**: proiect, certificate de materiale, procese-verbale, poze.',
      ] },
      { ...mana, pic: 'teren-mana-ta', options: mana.options.map(o => ({ ...o, text: o.text.replace('interiori neportanți', 'interiori neportanți, care nu țin casa'), outcome: o.outcome.replace('în regie proprie legea', 'în regie proprie, adică fără firmă, legea') })) },
    ],
    remember: [
      'Fiecare întrebare are omul ei. Ce ține casa în picioare decide doar structuristul.',
      'Dirigintele lucrează pentru tine, RTE pentru constructor. Pe diriginte îl alegi și îl plătești tu.',
      'Ce se acoperă se verifică și se fotografiază înainte. Pozele intră în cartea tehnică.',
    ],
    sources: [...src(E, 'Legea 169', 'Verificatori.ro: dirigintele', 'Verificatori.ro: roluri', 'Safesite', 'Brig'), ...src(A, 'Brig')],
  }]
}
export default lectii
