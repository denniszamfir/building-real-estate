import { from } from '../gratuite.ts'
import type { Paid } from '../platite.ts'

const C = 'izolatii-cum-pleaca-caldura', T = 'izolatii-ce-material', V = 'izolatii-vapori-condens', A = 'izolatii-apa-si-zgomot'
const R = 'ferestre-ce-rama', G = 'ferestre-ce-geam', M = 'ferestre-montaj'
type Steps = ReturnType<Paid>[number]['steps']
/** Pașii din „Izolații” își iau termenii de acolo. */
const izolatii = (steps: Steps): Steps => steps.map(s => ({ ...s, chapter: 'izolatii' as const }))

/** Lecțiile plătite din modulul 6, Ferestre și izolație. */
const lectii: Paid = mods => {
  const { S, src } = from(mods)
  const vata = S(T, 3, 'choice'), bani = S(C, 9, 'scenario'), oferta = S(G, 5, 'choice'), foi = S(G, 8, 'scenario'), semne = S(M, 6, 'match'), oferte = S(R, 1, 'scenario')
  const pata = S(V, 1, 'scenario'), respira = S(V, 8, 'choice'), perete = S(A, 8, 'scenario')
  return [
    {
      id: 'ferestre-ce-izolatie', title: 'Ce izolație pui și unde?', minutes: 12,
      goal: 'La final știi să alegi izolația după locul din casă, să socotești cât de groasă o pui și să vezi unde se întrerupe.',
      steps: izolatii([
        { ...S(T, 1, 'match'), icons: ['jos', 'caramizi', 'tigla', 'straturi'] },
        { type: 'facts', title: 'Patru materiale, patru firi', pic: 'ferestre-materiale', rows: [
          { label: 'EPS, polistirenul alb', value: 'Ieftin, bun pe fațadă', note: 'Bile lipite, pline cu aer. Varianta cenușie izolează cu până la 20% mai bine. 10 cm costă cam 30-38 lei/mp.' },
          { label: 'XPS, polistirenul colorat', value: 'Stă în umezeală', note: 'Aproape nu absoarbe apă și ține greutate. Merge la soclu, baza peretelui de lângă pământ. 10 cm costă cam 60-80 lei/mp.' },
          { label: 'PIR, spuma rigidă', value: 'Cel mai subțire', note: '9 cm fac cât 15 cm de EPS. E și cea mai scumpă, deci o pui unde nu ai loc.' },
          { label: 'Vata minerală', value: 'Moale, umple golurile', note: 'Cea de sticlă merge între căpriori, grinzile înclinate ale acoperișului. Cea bazaltică e densă, bună pe fațadă, cam 65-85 lei/mp la 10 cm. Se ferește de apă.' },
        ] },
        { ...vata, pic: 'ferestre-pret', question: 'EPS-ul alb și vata bazaltică izolează aproape la fel. Atunci pentru ce plătești dublu la vată?', options: vata.options.map(o => ({ ...o, why: o.why.replace('incombustibilă, clasa A1,', 'incombustibilă, adică nu arde (clasa A1),') })) },
        { type: 'text', title: 'Cât de groasă o pui', body: [
          '**Lambda** (λ) arată cât de ușor trece căldura printr-un material. **R** arată cât oprește un strat: grosimea în metri împărțită la λ. Pentru 15 cm de EPS, 0,15 / 0,038 dă aproape 4.',
          '**U** arată cât pierde tot peretele. Mic e bine. La case noi, Mc 001-2022 recomandă cel mult **0,25** la pereți și **0,15** sub pod. De obicei înseamnă cam 15 cm pe pereți și 25-30 cm de vată pe pod.',
        ], figure: S(C, 3, 'text').figure },
        { ...S(C, 4, 'choice'), pic: 'ferestre-dublu' },
        { type: 'text', title: 'Izolația nu are voie să se oprească', pic: 'ferestre-punti', body: [
          'Locul unde izolația se întrerupe se numește **punte termică**. Căldura scapă pe acolo, iar în casă rămâne o pată rece. Un balcon de beton legat direct de planșeu e cel mai cunoscut caz. Îl desparte un **element de rupere termică**, o piesă izolatoare pusă între ele.',
          'Izolația de fațadă tencuită se numește **termosistem**. Plăcile pornesc de pe **profilul de soclu**, o șină de metal, și se prind cu **dibluri**, niște cuie lungi. Peste ele vine **masa de șpaclu**, o pastă întărită cu plasă. **Amorsa** ajută tencuiala să se lipească.',
        ] },
        { ...S(C, 8, 'match'), icons: ['jos', 'etaj', 'centura', 'stalp'] },
        { ...S(T, 6, 'order'), question: 'Pune în ordine lucrările la un termosistem.', icons: ['lupa', 'nivel', 'caramizi', 'surub', 'straturi', 'pensula'] },
        { ...S(T, 7, 'choice'), pic: 'ferestre-adeziv' },
        { ...bani, pic: 'ferestre-pod', situation: 'Ai 25.000 de lei pentru o casă veche de 100 mp, pe parter. Podul e nelocuit și neizolat. Pereții sunt neizolați, dar uscați.', options: bani.options.map(o => ({ ...o, text: o.text.replace('tripan', 'geam cu trei foi'), outcome: o.outcome.replace('și mobilizarea ', '').replace('rămân punți la colțuri', 'rămân punți termice la colțuri') })) },
      ]),
      remember: [
        'Locul alege materialul: XPS lângă pământ, EPS sau vată bazaltică pe fațadă, vată la pod, PIR unde nu ai loc.',
        'Primii centimetri aduc cel mai mult, dar și următorii contează.',
        'Izolația merge fără întrerupere în jurul casei. Unde se oprește, apare o pată rece.',
      ],
      sources: [...src(T, 'Rockwool: montajul', 'Rockwool: întrebări', 'Rockwool: broșură', 'Rockwool: securitatea', 'Normativul P118', 'Hornbach: EPS', 'Hornbach: Rockwool', 'Hornbach: XPS'), ...src(C, 'Isover', 'CPE Proiect', 'Fișa tehnică')],
    },
    {
      id: 'ferestre-ce-rama-si-geam', title: 'Ce ramă și ce geam alegi?', minutes: 12,
      goal: 'La final știi să compari două oferte de ferestre după cifrele care contează, să alegi rama și să ceri un montaj etanș.',
      steps: [
        { ...S(G, 1, 'estimate'), pic: 'ferestre-simplu' },
        { type: 'text', title: 'Ce ține căldura într-un geam', pic: 'ferestre-geam', body: [
          'Sticla izolează prost. Căldura e oprită de spațiul dintre foi, umplut cu **argon**, un gaz care o conduce mai greu decât aerul. Pe sticlă stă un strat **low-e**, o peliculă invizibilă care trimite căldura înapoi în cameră. Bara dintre foi e **distanțierul**. Cel cald nu e din aluminiu, ci din plastic sau inox subțire.',
          '**U** arată cât se pierde, deci vrei o cifră mică. Litera de lângă el spune unde s-a măsurat: **g** la geam, **f** la ramă, **w** la fereastra întreagă, de la „window”. Un **g** scris singur e altceva: câtă căldură de la soare trece prin geam.',
        ] },
        { ...S(G, 3, 'match'), icons: ['straturi', 'centura', 'caramizi', 'soare'] },
        { ...oferta, pic: 'ferestre-oferta', options: oferta.options.map(o => ({ ...o, why: o.correct ? 'Ceri Uw pe dimensiunea ta, în scris. În exemplul calculat, un geam cu trei foi iese la 0,8-0,9, iar unul cu două la 1,2-1,3. La case noi, Mc 001-2022 recomandă cel mult 1,11.' : o.why })) },
        { ...foi, pic: 'ferestre-foi', situation: 'Schimbi ferestrele într-un apartament, la un bloc deja izolat. Au 6 mp în total. Tripanul, geamul cu trei foi, costă cu 1.800 de lei mai mult decât un geam dublu cu low-e, argon și distanțier cald.', question: 'Ce alegi?',
          options: foi.options.map(o => ({ ...o, text: o.text.replace('dacă profilul îl duce', 'dacă rama îl poate duce'), outcome: o.outcome.replace('Rw și foi de grosimi diferite', 'Rw, adică decibelii opriți, și foi de grosimi diferite').replace('sticla laminată', 'sticla lipită cu o folie la mijloc') })) },
        { type: 'text', title: 'Patru rame', pic: 'ferestre-rame', body: [
          '**PVC-ul** izolează bine la preț mic și nu se vopsește. E moale, așa că are oțel înăuntru. **Lemnul stratificat**, lipit din mai multe bucăți, e cald și se repară, dar cere vopsea sau lazură la câțiva ani.',
          '**Aluminiul** e subțire și rigid, bun la deschideri mari. Lasă însă căldura să treacă, deci are la mijloc o **barieră termică**, o piesă din plastic. **Lemn-aluminiu** înseamnă lemn în casă și tablă spre ploaie. E varianta cea mai scumpă.',
        ] },
        { ...S(R, 5, 'match'), icons: ['casa', 'rost', 'banca', 'ploaie'] },
        { type: 'text', title: 'Un geam bun, montat prost', pic: 'ferestre-montaj', body: [
          'Rama fixă, prinsă de zid, se numește **toc**. Golul dintre ea și zid se umple cu spumă, care ține căldura, dar nu oprește sigur aerul. De aceea se pun două benzi. Cea din casă oprește aerul umed. Cea de afară oprește ploaia și lasă umezeala să iasă. Așa arată montajul **RAL**.',
          'Izolația fațadei trece 3-4 cm peste toc. Fără ea rămâne o **punte termică**, un loc rece pe marginea ferestrei. **Glaful**, placa de sub fereastră, are și el izolație dedesubt.',
        ] },
        { ...semne, icons: ['vant', 'jos', 'condens', 'ploaie'], why: 'Semnul îți arată stratul cu probleme. Din balamale se reglează doar foaia care se deschide, nu golul dintre toc și zid.' },
        { ...oferte, pic: 'ferestre-oferte', situation: oferte.situation.replace('tâmplărie', 'ferestre') },
      ],
      remember: [
        'Compari Uw, cifra ferestrei întregi. Ug e doar mijlocul geamului.',
        'La o casă nouă: geam cu trei foi, low-e, argon și distanțier cald. Rama o alegi după mărime și buget.',
        'Montajul are trei straturi: bandă în casă, spumă la mijloc, bandă afară.',
      ],
      sources: [...src(R, 'Energie Acasă', 'Isover', 'CPE Proiect', 'BWF'), ...src(G, 'Salamander', 'Fereastra.ro'), ...src(M, 'Hornbach', 'Adevărul')],
    },
    {
      id: 'ferestre-mucegai-apa-zgomot', title: 'Cum scapi de mucegai, apă și zgomot?', minutes: 12,
      goal: 'La final știi de unde vine umezeala, ce strat o oprește și de ce zgomotul se oprește altfel decât căldura.',
      steps: izolatii([
        { ...S(V, 3, 'estimate'), pic: 'ferestre-litri' },
        { type: 'text', title: 'Cât de rece e prea rece', body: [
          'Aerul cald ține mai mulți vapori decât cel rece. La 20 °C și umiditate de 50%, apa începe să se depună pe orice e mai rece de 9,3 °C. Acesta e **punctul de rouă**. Mucegaiul începe mai devreme, de la **12,6 °C**.',
          'Ai două arme: ții peretele cald și scoți aerul umed. Aerisești larg, scurt, de câteva ori pe zi. Sau pui un **recuperator**, un aparat care scoate aerul vechi și încălzește cu el aerul proaspăt.',
        ], figure: S(V, 2, 'text').figure },
        { ...pata, pic: 'ferestre-dulap', options: pata.options.map(o => ({ ...o, outcome: o.outcome.replace('Colțul e punte termică,', 'Colțul e mai rece decât restul peretelui,') })) },
        { ...respira, pic: 'ferestre-imbracata', question: 'Casa e izolată pe dinafară cu polistiren. Vecinul zice că „nu mai respiră”. Ce faci?', options: respira.options.map(o => ({ ...o, why: o.why.replace('răcești exact glaful', 'răcești exact glaful, placa de sub fereastră,') })) },
        { type: 'text', title: 'Un strat pentru vapori, altul pentru apă', pic: 'ferestre-straturi', body: [
          '**Bariera de vapori** e o folie care oprește aerul umed din casă. La mansardă stă pe partea caldă a vatei, sub gips-carton, lipită la fiecare îmbinare. Dacă aerul umed trece de ea, se răcește și lasă apa în vată.',
          '**Hidroizolația** oprește apa lichidă. La fundație are o linie orizontală, sub ziduri, și una verticală, spre pământ. Se face des din **membrană bituminoasă**, foi groase lipite cu suprapuneri peste **amorsă**, stratul care le ajută să prindă. Cedează la colțuri, de exemplu lângă **talpă**, partea lată de jos.',
        ] },
        { ...S(V, 5, 'choice'), pic: 'ferestre-taietura' },
        { ...S(A, 3, 'order'), icons: ['slefuire', 'moale', 'amorsa', 'folie', 'straturi', 'sapa'] },
        { type: 'text', title: 'Trei zgomote, trei soluții', pic: 'ferestre-zgomot', body: [
          '**Vocile** vin prin aer. Le oprește ceva greu, ca betonul, sau doi pereți subțiri cu vată moale între ei. Polistirenul e ușor și rigid, deci aproape că nu ajută. Cât oprește un perete se măsoară în **Rw**, în decibeli. Cu 10 mai puțin, auzi cam pe jumătate.',
          '**Pașii** lovesc planșeul, iar vibrația se împrăștie prin beton. Se opresc la sursă, cu o **șapă flotantă**: stratul de sub pardoseală stă pe ceva elastic și nu atinge pereții. **Ecoul** e sunetul care se întoarce din pereții goi. Îl înghit lucrurile moi.',
        ] },
        { ...S(A, 7, 'match'), icons: ['anunt', 'etaj', 'living', 'beton'], why: 'Ecoul se absoarbe, vocile se blochează, iar pașii se despart de beton cu un strat elastic. Sunt trei probleme diferite.' },
        { ...perete, pic: 'ferestre-perete', situation: 'Construiești și ai de despărțit dormitorul copilului de living. Vrei gips-carton pe profile, adică pe un schelet din tablă. Ai loc de 13 cm.', options: perete.options.map(o => ({ ...o, text: o.text.replace('Profil 75', 'Profile de 75 mm') })) },
      ]),
      remember: [
        'Mucegaiul vrea o suprafață rece și aer umed. Le iei pe amândouă: perete cald și aerisire.',
        'Bariera de vapori stă pe partea caldă, lipită la îmbinări. Hidroizolația stă spre apă.',
        'Căldura se oprește cu aer prins, vocile cu masă sau perete dublu, pașii cu strat elastic.',
      ],
      sources: [...src(V, 'Rockwool', 'Schöck', 'Velux', 'Hornbach'), ...src(A, 'Rockwool: soluții', 'Rockwool: fișa', 'Hornbach: membrană', 'Hornbach: izolarea')],
    },
  ]
}
export default lectii
