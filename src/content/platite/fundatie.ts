import { from } from '../gratuite.ts'
import type { Paid } from '../platite.ts'

/** Lecțiile plătite din modulul 3, Fundația. */
const lectii: Paid = mods => {
  const { S, src } = from(mods)
  const B = 'fundatie-beton-bun', T = 'fundatie-talpi-radier-piloti', A = 'fundatie-apa-si-soclu', C = 'fundatie-de-ce-sta-casa'
  const volum = S(T, 4, 'estimate'), vibrat = S(B, 9, 'choice'), turnare = S(B, 8, 'order')
  const ordine = S(A, 5, 'order'), prag = S(A, 9, 'choice')
  return [
    {
      id: 'fundatie-recunosti-betonul', title: 'Cum recunoști un beton bun?', minutes: 11,
      goal: 'La final știi să citești bonul betonului, să urmărești o turnare și să spui nu când cineva vrea să mai pună apă.',
      steps: [
        { ...volum, pic: 'fundatie-volum', question: 'Placa de sub o casă are 10 x 8 m și 25 cm grosime. Câți metri cubi de beton intră în ea? Fiecare cub din desen are 1 mc.', why: '10 x 8 x 0,25 = 20 mc, adică vreo 3 autobetoniere. Toată casa stă pe betonul ăsta, iar după turnare nu îl mai poți schimba. De aceea se verifică înainte.' },
        { type: 'text', title: 'Betonul e piatră făcută de om', pic: 'fundatie-pori', body: [
          'Pietrișul și nisipul sunt lipite cu o pastă de ciment și apă. Cimentul nu se usucă, ci reacționează cu apa și se întărește. Reacția se numește **hidratare**.',
          'Apa care nu intră în reacție se evaporă și lasă goluri mici, numite **pori**. Mai mulți pori înseamnă beton mai slab, prin care trec mai ușor umezeala și gerul.',
        ] },
        { type: 'facts', title: 'Ce scrie pe beton', pic: 'fundatie-clasa', rows: [
          { label: 'Clasa: C20/25', value: '20 și 25 N/mm²', note: 'Cât ține la apăsare după 28 de zile, măsurat pe un cilindru și pe un cub.' },
          { label: 'Fundații, centuri, plăci', value: 'C16/20, C20/25, C25/30', note: 'Clasa exactă e în proiect. C8/10 și C12/15 sunt doar pentru egalizare și umpluturi.' },
          { label: 'Expunerea: XC2', value: 'Beton umed, rareori uscat', note: 'Așa stă fundația îngropată. Normativul NE 012-1 cere aici un raport apă/ciment de cel mult 0,60.' },
          { label: 'Raportul apă/ciment', value: 'kg de apă împărțite la kg de ciment', note: '180 de litri la 300 kg înseamnă 0,60. Un litru de apă are un kilogram.' },
        ] },
        { type: 'match', question: 'A venit betonul. Ce afli din fiecare?', icons: ['tare', 'apa', 'calcul', 'calendar'], pairs: [
          { left: 'C25/30', right: 'Cât ține la apăsare' },
          { left: 'XC2', right: 'În ce mediu poate sta' },
          { left: 'Raportul apă/ciment', right: 'Dacă are prea multă apă' },
          { left: 'Ora de plecare', right: 'De când e pe drum' },
        ], why: 'Clasa, expunerea și ora de plecare le cauți pe **bonul de livrare**, foaia cu care vine șoferul. Le compari cu proiectul. Dacă ceva nu se potrivește, suni la stație și la inginer înainte să curgă betonul.' },
        { ...S(B, 4, 'choice'), pic: 'fundatie-raport' },
        S(B, 5, 'lab'),
        { type: 'text', title: 'Ce se întâmplă în ziua turnării', pic: 'fundatie-turnare', body: [
          '**Cofrajul** e tiparul în care se toarnă. În el stă **armătura**, barele de oțel care ajută betonul unde e întins. **Distanțierii** țin barele departe de margine, ca betonul să le îmbrace și să nu ruginească.',
          '**Vibrarea** se face cu o tijă care tremură, băgată în fiecare strat. Cât de ușor curge betonul se numește **consistență** sau lucrabilitate. Stația o obține cu **aditivi**, substanțe puse în cantități mici.',
          'După turnare îl acoperi și îl ții umed, altfel fața lui face praf și fisuri. La 20 °C ajunge într-o săptămână la vreo trei sferturi din rezistența de la 28 de zile. Sub 5 °C și peste 30 °C se toarnă doar cu măsuri speciale.',
        ] },
        { ...vibrat, pic: 'fundatie-goluri', question: 'Aici betonul nu a fost vibrat destul. De ce se vibrează?' },
        { ...turnare, icons: ['armatura', 'act', 'beton', 'moale', 'nivel', 'apa'], why: turnare.why.replace('dirigintele de șantier de față, pentru că devine lucrare ascunsă', 'dirigintele de șantier de față, omul care controlează lucrarea pentru tine. După turnare nu o mai vede nimeni') },
        { ...S(B, 1, 'scenario'), pic: 'fundatie-autobetoniera' },
      ],
      remember: [
        'Bonul spune clasa, expunerea și ora de plecare. Îl compari cu proiectul înainte să curgă betonul.',
        'Apa adăugată pe șantier face betonul mai moale și mai slab. Consistența se comandă de la stație.',
        'Un beton bun e vibrat, fără goluri și bare la vedere, și e ținut umed după turnare.',
      ],
      sources: [...src(B, 'Excess water', 'Adding more water', 'Betonul armat', 'NE 012-1', 'La cât timp'), ...src(T, 'Îndrumar de proiectare: radiere')],
    },
    {
      id: 'fundatie-departe-de-apa', title: 'Cum ții apa departe de fundație?', minutes: 11,
      goal: 'La final știi pe unde ajunge apa la zid, ce o oprește pe fiecare drum și ce verifici înainte să se acopere groapa.',
      steps: [
        { ...S(A, 1, 'choice'), pic: 'fundatie-igrasie' },
        { type: 'text', title: 'Trei drumuri, trei apărări', pic: 'fundatie-drumuri', body: [
          'Apa **urcă** din pământ prin porii zidului, ca într-o cârpă. Asta se numește **capilaritate**. Apa **împinge** din lateral, din pământul ud. Și **sare** de pe trotuar când plouă.',
          'Sub zid se pune o **membrană**, o foaie care nu lasă apa să urce. Pe fața îngropată vine **hidroizolația**, iar lângă talpă un **tub de drenaj**, care adună apa și o duce departe. Baza peretelui, numită **soclu**, se face rezistentă la apă. Una nu ține locul celeilalte.',
        ] },
        { ...S(A, 3, 'match'), icons: ['folie', 'scut', 'teava', 'ploaie'] },
        { type: 'text', title: 'În unele pământuri apa stă', pic: 'fundatie-drenaj', body: [
          'Pietrișul lasă apa să treacă. **Argila** o ține: se umflă când e udă și se strânge la secetă. **Loessul**, un praf gălbui, pare tare cât e uscat, dar se poate lăsa brusc când se udă. **Umplutura** e pământ adus: nu știi ce ascunde și se lasă inegal.',
          'Tubul de drenaj are găuri și stă în pietriș, lângă talpă, nu mai jos decât ea. Apa intră în el în loc să apese pe perete. Îi trebuie pantă, **în jur de 1%**, și un loc unde să se verse, de exemplu un **cămin**, adică o groapă zidită, cu capac. Pe argilă contează mult. Pe nisip uscat poate lipsi.',
        ] },
        { ...S(C, 6, 'match'), icons: ['straturi', 'apa', 'jos', 'tare'], why: 'Același proiect de casă poate cere altă fundație și alt drenaj pe două parcele vecine. Ce pământ ai îți spune studiul geotehnic, nu vecinul.' },
        { ...S(A, 7, 'estimate'), pic: 'fundatie-panta' },
        { type: 'text', title: 'De la beton spre pământ', pic: 'fundatie-straturi', body: [
          'Pe beton vine **amorsa**, care ajută lipirea. Apoi hidroizolația, singura care oprește apa. Peste ea stă **XPS-ul**, un polistiren care nu se îmbibă, și **folia cu crampoane**, cu ridicături care apără de pietre. Pietrișul se învelește în **geotextil**, o pânză prin care trece apa, dar nu și pământul.',
          'Deasupra pământului, soclul primește ploaie, zăpadă și lovituri. Are XPS și o tencuială care suportă apa. Pardoseala stă cam la 30 cm peste teren, iar trotuarul coboară spre curte cam 2 cm la fiecare metru.',
        ] },
        { ...ordine, icons: ['slefuire', 'amorsa', 'scut', 'straturi', 'teava', 'sapa'], question: 'Betonul fundației s-a întărit și tiparul lui a fost scos. Pune în ordine lucrările de pe exterior.' },
        { ...prag, pic: 'fundatie-prag', options: prag.options.map(o => ({ ...o, text: o.text.replace('O rigolă în fața ușii', 'O rigolă, adică un șanț îngust cu grătar, în fața ușii') })) },
        { ...S(A, 10, 'scenario'), pic: 'fundatie-umplere' },
      ],
      remember: [
        'Apa urcă, împinge și sare. Fiecare drum cere altă apărare.',
        'Amorsa și folia cu crampoane nu sunt hidroizolație.',
        'Fotografiezi tot ce urmează să fie îngropat, cu ruleta în cadru.',
      ],
      sources: [...src(A, 'Tipuri de drenaj', 'Hidroizolații', 'Hidroizolația', 'Sigilarea'), ...src(C, 'Ce află'), ...src(T, 'Tipuri de sol')],
    },
  ]
}
export default lectii
