import { from } from '../gratuite.ts'
import type { Paid } from '../platite.ts'

const C = 'pereti-caramida-bca-lemn', A = 'structura-ce-sistem-alegi', P = 'structura-plansee-si-scari', N = 'structura-ce-nu-tai', Z = 'pereti-cum-se-zideste', Y = 'pereti-sistem-de-straturi'
/** Pașii din „Pereții” își iau termenii de acolo. */
const chapter = 'pereti' as const

/** Lecțiile plătite din modulul 4, Pereți și structură. */
const lectii: Paid = mods => {
  const { S, src } = from(mods)
  return [
    {
      id: 'structura-caramida-bca-lemn', title: 'Cărămidă, BCA sau lemn?', minutes: 12,
      goal: 'La final știi să alegi între cărămidă, BCA și lemn după zonă, echipă și izolație, și ce ceri înainte să semnezi.',
      steps: [
        { ...S(C, 1, 'estimate'), chapter, pic: 'structura-metru' },
        { type: 'facts', title: 'Trei materiale, trei firi', pic: 'structura-materiale', chapter, rows: [
          { label: 'Cărămidă cu goluri', value: 'Duce cel mai mult', note: 'Blocurile robuste țin 10 N/mm², adică vreo 100 kg pe fiecare centimetru pătrat. E casantă, dar nu se teme de ploaie.' },
          { label: 'BCA', value: 'Izolează mai bine', note: 'E beton spumat, plin de bule. Izolează de vreo două ori mai bine decât cărămida, dar ține doar 2,5-3 N/mm² și suge apă.' },
          { label: 'Lemn', value: 'E ușor și rapid', note: 'Izolația stă chiar în perete. Spre cameră are o folie, bariera de vapori. Dacă e găurită, umezeala ajunge la lemn.' },
        ] },
        { type: 'text', title: 'U, nota peretelui', chapter, body: [
          '**U** arată câtă căldură trece printr-un metru pătrat de perete când afară e cu un grad mai rece. Mai mic înseamnă mai bine. O casă nouă țintește în jur de **0,20 W/m²K** sau mai jos.',
          'Sunt calcule simplificate, fără **punți termice**. Așa se numesc locurile pe unde căldura scapă mai ușor, de exemplu betonul neizolat.',
        ], figure: S(C, 3, 'text').figure },
        { ...S(C, 4, 'choice'), chapter, pic: 'structura-izolat' },
        { type: 'text', title: 'Cine duce greutatea?', pic: 'structura-sisteme', body: [
          'Din cărămidă sau BCA se face de obicei **zidărie confinată**: pereții duc casa, prinși în stâlpișori și centuri de beton. La **cadre**, greutatea merge prin stâlpi și grinzi, iar cărămida doar închide.',
          'La **timber frame** o duc montanți subțiri din lemn, întăriți cu plăci OSB. La **CLT**, panouri masive din lemn încleiat. Metalul ușor are montanți din tablă zincată.',
          'Contează și înălțimea. **P+1** înseamnă parter și etaj, deci zidurile de jos duc mai mult.',
        ] },
        { ...S(A, 3, 'match'), icons: ['caramizi', 'stalp', 'randuri', 'tare', 'tabla'] },
        { ...S(C, 6, 'match'), chapter, icons: ['etaj', 'casa', 'calendar', 'straturi'] },
        { ...S(A, 6, 'choice'), pic: 'structura-oferta' },
        { ...S(A, 9, 'scenario'), pic: 'structura-folie' },
        { ...S(C, 9, 'scenario'), chapter, pic: 'structura-vrancea' },
      ],
      remember: ['Cărămida duce cel mai mult, BCA-ul izolează mai bine, iar lemnul e ușor și rapid.', 'Izolația exterioară contează mai mult decât blocul ales.', 'Materialul din proiect nu se schimbă fără recalculul inginerului.'],
      sources: [...src(C, 'Fișă tehnică Porotherm', 'Cărămidă Porotherm', 'BCA Macon', 'Declarație de performanță', 'Tipuri de case'), ...src(Y, 'Cerințe nZEB'), ...src(A, 'Cât costă o casă din lemn', 'Ce nu știi', 'Casă pe structură de lemn')],
    },
    {
      id: 'structura-plansee-scari-goluri', title: 'Planșee, scări și goluri în ziduri', minutes: 12,
      goal: 'La final știi să verifici dacă o scară e comodă, ce planșeu se potrivește casei și cine hotărăște un gol în zid sau în placă.',
      steps: [
        { ...S(P, 1, 'estimate'), min: 14, max: 24, pic: 'structura-scara' },
        { type: 'text', title: 'Scara comodă are o formulă', pic: 'structura-treapta', body: [
          '**Două înălțimi plus o adâncime de treaptă fac un pas**, adică 62-64 cm. La 17 cm înălțime, adâncimea iese 63 - 34 = 29 cm.',
          'Scara asta, cu 17 urcări, ocupă 464 cm pe orizontală. Dacă o înghesui în 350 cm, treptele ies înalte și înguste: obositoare la urcare, periculoase la coborâre.',
          'Peste beton mai vin **șapa**, stratul neted de sub pardoseală, și finisajul, de exemplu parchetul.',
        ] },
        { ...S(P, 3, 'choice'), pic: 'structura-finisaj' },
        { type: 'facts', title: 'Beton sau lemn între etaje?', pic: 'structura-planseu', rows: [
          { label: 'Placă din beton armat', value: 'cam 375 kg pe metru pătrat', note: 'La 15 cm grosime. Leagă pereții la cutremur și oprește vocile. Pentru pași, șapa stă pe un strat elastic și se numește șapă flotantă.' },
          { label: 'Grinzi din lemn', value: 'ușor, montat uscat', note: 'Au placă rigidă deasupra și vată între ele. Merg firesc la timber frame, casa cu pereți din montanți de lemn. Vibrează, deci se aude mai mult.' },
          { label: 'Clădire veche', value: 'întâi expertiza', note: 'E raportul unui expert atestat, care spune cât mai pot duce pereții.' },
        ] },
        { ...S(P, 6, 'match'), icons: ['caramizi', 'randuri', 'casa', 'lupa'] },
        { type: 'text', title: 'Orice gol taie un drum', pic: 'structura-gol', body: [
          'Un **zid portant** duce greutatea casei până jos. Peste ușă, o grindă numită **buiandrug** o mută pe marginile golului.',
          'În placă și în grinzi stau bare de oțel, **armătura**. O gaură pusă la întâmplare le poate tăia. Nu se taie nimic din grinzi, stâlpi, centuri și plăci fără acordul inginerului.',
          'Un gol nou într-un zid portant cere expert, proiect de **consolidare**, adică de întărire, și autorizație. Actele rămân în **cartea tehnică**, dosarul casei.',
        ] },
        { ...S(N, 4, 'choice'), pic: 'structura-sant' },
        { ...S(P, 8, 'choice'), pic: 'structura-scurgere' },
        { ...S(N, 7, 'order'), icons: ['lupa', 'proiect', 'stampila', 'stalp', 'grinda', 'act'] },
        { ...S(P, 9, 'scenario'), pic: 'structura-etaj' },
      ],
      remember: ['Două înălțimi plus o adâncime de treaptă fac 62-64 cm.', 'Toate urcările sunt egale, măsurate de la finisaj la finisaj.', 'Un gol în zid portant, în grindă sau în placă îl hotărăște inginerul, înainte de tăiere.'],
      sources: [...src(P, 'Scări: înălțimea', 'NP 063-2002', 'NP 057-02', 'Izolația fonică', 'Comparație între'), ...src(N, 'Legea 169', 'Ce pereți'), ...src(Z, 'Caiet de sarcini')],
    },
    {
      id: 'structura-zid-drept-straturi', title: 'Un zid drept și straturile lui', minutes: 12,
      goal: 'La final știi să verifici un zid înainte de tencuire și să spui ce strat îi trebuie și cât de gros.',
      steps: [
        { ...S(Z, 1, 'scenario'), pic: 'structura-nivel' },
        { type: 'text', title: 'Primul rând hotărăște tot', pic: 'structura-rand', body: [
          'Sub primul rând stă **hidroizolația**, care oprește umezeala din fundație. Peste ea vine un pat de mortar reglat cu nivela laser. Se pornește de la colțuri, cu sfoara întinsă între ele.',
          'Spațiile dintre blocuri se numesc **rosturi**. Cele verticale se decalează de la un rând la altul, de obicei cu o jumătate de bloc. Asta e **țeserea**.',
          'Peste ușă stă o grindă mică, **buiandrugul**. Locul pe care i se sprijină capetele se numește **reazem** și se face din blocuri întregi.',
        ] },
        { ...S(Z, 3, 'choice'), pic: 'structura-tesere' },
        { ...S(Z, 7, 'match'), icons: ['randuri', 'grinda', 'condens', 'soare'] },
        { ...S(Z, 9, 'estimate'), max: 6.5, pic: 'structura-diagonala' },
        { type: 'text', title: 'Fiecare strat are o singură treabă', pic: 'structura-straturi', body: [
          'Zidul duce greutatea, izolația ține căldura, tencuiala din afară oprește ploaia, iar cea din casă oprește aerul. Izolația stă **la exterior**, ca zidul și centurile de beton să rămână calde.',
          'Ea trebuie să acopere și **soclul**, partea de jos a zidului, și **șpaletul**, marginea din zid a ferestrei. Un loc pe unde căldura scapă mai ușor se numește **punte termică**.',
        ] },
        { ...S(Y, 8, 'match'), icons: ['straturi', 'etaj', 'condens', 'jos'] },
        { type: 'text', title: 'U, nota peretelui', body: [
          '**U** arată câtă căldură trece printr-un metru pătrat de perete când afară e cu un grad mai rece. Mai mic înseamnă mai bine. O casă nouă țintește în jur de **0,20 W/m²K** sau mai jos.',
          '**Lambda** spune cât de ușor trece căldura printr-un material. La polistirenul din grafic e 0,038. Sunt calcule simplificate, fără punți termice.',
        ], figure: S(Y, 3, 'text').figure },
        { ...S(Y, 5, 'choice'), pic: 'structura-grosimi' },
        { ...S(Z, 10, 'scenario'), pic: 'structura-ploaie' },
      ].map(s => ({ ...s, chapter })) as ReturnType<Paid>[number]['steps'],
      remember: ['Diferențele de nivel se corectează la primul rând, nu pe parcurs.', 'Rosturile verticale se decalează, iar buiandrugul stă pe blocuri întregi.', 'Izolația e ca o haină încheiată: orice întrerupere lasă un loc rece.'],
      sources: [...src(Z, 'Caiet de sarcini', 'Catalog Porotherm', 'Instrucțiuni de montaj', 'Construirea zidurilor'), ...src(Y, 'Fișă tehnică Porotherm', 'Cerințe nZEB', 'Soluții verificate')],
    },
  ]
}
export default lectii
