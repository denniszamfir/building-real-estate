import { from } from '../gratuite.ts'
import type { Paid } from '../platite.ts'

/** Lecțiile plătite din modulul 10, Renovare. */
const lectii: Paid = mods => {
  const { S, src } = from(mods)
  const M = 'renovare-buget-si-mesteri', D = 'renovare-diagnostic', V = 'renovare-ce-ai-voie', O = 'renovare-ordinea-corecta'
  const oferte = S(M, 3, 'choice'), casa = S(D, 1, 'scenario'), umed = S(O, 7, 'choice'), perete = S(V, 8, 'scenario'), intai = S(O, 3, 'choice'), avans = S(D, 8, 'scenario')
  return [
    {
      id: 'renovare-mesteri-si-buget', title: 'Cum alegi meșterii și bugetul?', minutes: 10,
      goal: 'La final știi ce rezervă pui deoparte, cum compari ofertele, cum verifici o echipă și când plătești.',
      steps: [
        { ...S(M, 1, 'estimate'), max: 80000, pic: 'renovare-rezerva', question: 'Un apartament de 52 mp, într-un bloc vechi, se renovează complet cu 3.000 lei/mp, adică 156.000 de lei. Ce rezervă pui deoparte pentru surprize? Fiecare cub din desen e 1.000 de lei.', why: 'O regulă practică este 10-20% din buget, iar la clădiri vechi mergi spre partea de sus. Cam 15% din 156.000 înseamnă 23.000 de lei. Surprizele stau în pereți și sub pardoseală.' },
        { type: 'text', title: 'Compari liste, nu totaluri', pic: 'renovare-liste', body: [
          'Pentru un apartament cu două camere găsești 1.080 lei/mp și găsești 3.400 lei/mp. Sunt repere publicate în 2026 și ambele pot fi corecte. Primul cuprinde finisaje și câteva instalații. Al doilea cuprinde tot, cu firmă, TVA și materiale mai bune.',
          'De aceea ceri un **deviz**, adică lista lucrărilor cu cantități și prețuri. Tu scrii lista, aceeași pentru toți, iar ei pun prețurile. Pe ea trebuie să apară și ce nu se vede la final: **molozul**, adică resturile de la spart, **amorsa**, care ajută stratul următor să se lipească, și **hidroizolația**, stratul care oprește apa.',
        ] },
        { ...oferte, pic: 'renovare-trei-oferte', options: oferte.options.map(o => ({ ...o, text: o.text.replace('au adaos prea mare', 'vor un câștig prea mare') })) },
        { type: 'text', title: 'Ce faci singur și ce nu', pic: 'renovare-singur', body: [
          'Economisești la lucrările cu multă **manoperă**, adică muncă plătită, și cu risc mic: demontat, șlefuit, zugrăvit, laminat, plinte. Legea din 2026 îți lasă să faci cu mâna ta întreținerea și reparațiile curente. Restul cere firmă. La demontat porți mască și ochelari și afli întâi ce e în perete.',
          'Lași specialiștilor structura, adică pereții **portanți**, care țin casa. La fel gazul, acoperișul, azbestul și tabloul electric, cutia cu siguranțe. Electricianul trebuie să fie autorizat de **ANRE**, autoritatea pentru energie. Lași și hidroizolația, dacă nu ai mai făcut. Aici o greșeală rănește sau inundă.',
        ] },
        { ...S(M, 6, 'match'), icons: ['siguranta', 'foc', 'tare', 'pensula'] },
        { ...S(M, 7, 'choice'), pic: 'renovare-baie-noua', question: 'O echipă îți arată poza asta, din ziua predării. Cum o verifici cel mai bine, înainte să semnezi?' },
        { type: 'facts', title: 'Contractul de o pagină care te apără', pic: 'renovare-etape', rows: [
          { label: 'Lucrări', value: 'Listă cu cantități și materiale', note: 'Marcă și tip, nu „gresie de calitate”.' },
          { label: 'Plată', value: 'Pe etape terminate și verificate', note: 'Un avans de 50% pentru manoperă e semnal de alarmă.' },
          { label: 'Suplimentar', value: 'Doar cu preț acceptat în scris', note: 'Un mesaj clar e mai bun decât o vorbă.' },
          { label: 'Termen', value: 'O dată și ce se întâmplă la întârziere' },
          { label: 'Final', value: 'Listă scrisă cu ce mai e de reparat', note: 'Ultima plată o faci după ce s-a reparat tot.' },
        ] },
        { ...S(M, 8, 'scenario'), pic: 'renovare-baie-jumatate' },
      ],
      remember: [
        'Compari liste de lucrări identice, nu totaluri. La o clădire veche păstrezi o rezervă de 10-20%.',
        'Verifici o echipă la o lucrare terminată acum un an și la una în curs.',
        'Plătești etape verificate și păstrezi ultima plată până la reparații.',
      ],
      sources: src(M, 'Legea 169/2026', 'Financiarul: renovarea', 'Financiarul: calcul', 'Infocontact'),
    },
    {
      id: 'renovare-inainte-sa-cumperi', title: 'Ce verifici înainte să cumperi ceva vechi?', minutes: 12,
      goal: 'La final știi să separi defectele ieftine de cele care schimbă prețul sau decizia și ce ceri înainte să dai avans.',
      steps: [
        { ...casa, pic: 'renovare-camera-veche', options: casa.options.map(o => ({ ...o, outcome: o.outcome.replace('poate însemna tasare sau', 'poate însemna că pământul s-a lăsat sub casă sau poate arăta').replace('o infiltrație', 'apă intrată prin zid') })) },
        { type: 'facts', title: 'Traseul unei vizite de o oră', pic: 'renovare-vizita', rows: [
          { label: 'Afară', value: 'Acoperiș, jgheaburi, baza pereților', note: 'Curtea trebuie să ducă apa departe de casă.' },
          { label: 'Pod și subsol', value: 'Lemn, pete, miros', note: 'Aici nu zugrăvește nimeni înainte de vânzare.' },
          { label: 'Tablou și prize', value: 'Cabluri din aluminiu, prize fără împământare', note: 'Împământarea e firul care duce curentul scăpat în pământ. Tu doar privești. Desface doar electricianul.' },
          { label: 'Apă', value: 'Presiune, scurgere, țevi vechi', note: 'Deschizi robinetele și vezi cât de repede pleacă apa.' },
          { label: 'Acte', value: 'Autorizații, cartea tehnică, releveul', note: 'Cartea tehnică e dosarul clădirii. Releveul e planul măsurat la fața locului. Îl compari cu ce vezi.' },
        ] },
        { ...umed, pic: 'renovare-zid-ud', question: 'Zidul casei e umed jos. Vânzătorul zice că se rezolvă cu polistiren pe fațadă, „ca să se usuce”. De ce e o idee proastă?', options: umed.options.map(o => ({ ...o, why: o.why.replace('pante, burlane, drenaj, barieră orizontală', 'pante care duc apa de lângă casă, burlane, un tub de drenaj în pământ sau o barieră pusă în zid. Costul lor intră în negociere') })) },
        { type: 'text', title: 'Ce poți schimba după ce cumperi', pic: 'renovare-trepte', body: [
          'Finisajele le schimbi fără formalități. Alte lucrări cer o **notificare**, adică un anunț depus la primărie înainte să începi. Cele mari cer **autorizație**. Regulile sunt din Legea 169/2026, valabilă din 25 august 2026. În zonele protejate sunt mai stricte.',
          'Un **perete portant** ține greutatea casei și o ajută la cutremur. Ca să tai în el îți trebuie întâi o **expertiză**, adică verificarea structurii de către un expert atestat. La bloc, casa scării e **parte comună**, deci întrebi și ceilalți proprietari.',
          'Dacă planul din acte nu arată ca în realitate, cineva a modificat casa. Întrebi ce acte există. O lucrare veche fără acte poate cere o **autorizație de regularizare**, cu expertiză și taxe.',
        ] },
        { ...S(V, 5, 'match'), icons: ['pensula', 'randuri', 'tare', 'etaj'], why: 'Notificarea nu merge dacă atingi ieșirile de evacuare, instalațiile de incendiu sau rezistența la foc. La un perete zidit, din bloc, ia în calcul autorizația, chiar dacă nu e portant. Dacă nu e clar, ceri răspunsul primăriei în scris.' },
        { ...perete, pic: 'renovare-perete-bloc', situation: 'Vizitezi un apartament și îl vrei doar dacă poți uni bucătăria cu livingul. Meșterul venit cu tine spune: „Peretele ăsta e doar umplutură, îl dau jos într-o zi, nu trebuie hârtii”. Nu ai planurile blocului.', options: [
          { ...perete.options[0], text: 'Cumpăr, meșterul are 20 de ani de experiență' },
          { ...perete.options[1], text: 'Întreb un inginer structurist înainte de avans', outcome: 'Inginerul structurist calculează ce ține clădirea. Se uită la planurile de la asociație, primărie sau proiectant și face un sondaj mic, adică o gaură de verificare. În câteva zile afli dacă planul tău se poate.' },
          { ...perete.options[2], text: 'Cumpăr și fac doar un gol de ușă' },
        ] },
        { type: 'text', title: 'Ce ascunde o renovare recentă', pic: 'renovare-sub-finisaj', body: [
          'Finisajele noi arată bine, dar acoperă tot ce contează. Sub parchet e **șapa**, stratul de ciment care trebuie să fie uscat. Sub faianță sunt țevile, care se încearcă la **proba de presiune**: se umplu cu apă și se vede dacă țin. Sub tencuială sunt cablurile. Izolația de fațadă vine după ferestre, pe zid uscat.',
          'Ceri poze și acte de dinainte să fie acoperite. Dacă nu există, nu înseamnă că e prost făcut, dar nu ai cum să știi. Pui în buget o verificare și o rezervă.',
        ] },
        { ...S(O, 6, 'match'), icons: ['randuri', 'casa', 'baie', 'tare'], question: 'Casa a fost renovată anul trecut. Ce întrebi că s-a făcut înainte de fiecare?', why: 'Fiecare strat acoperă ceva. Un proprietar atent are fotografii cu țevile și cablurile, făcute înainte să fie acoperite, cu o ruletă în cadru.' },
        { ...intai, pic: 'renovare-pompa', question: 'Casa e solidă, dar neizolată. Vrei izolație și o pompă de căldură, aparatul care ia căldură din aerul de afară. După cumpărare rămâi cu bani doar pentru una. Ce faci întâi?', options: intai.options.map(o => ({ ...o, text: o.text.replace('apoi dimensionez încălzirea pe necesarul nou', 'apoi aleg încălzirea pentru casa izolată'), why: o.why.replace('lasă punți termice', 'lasă locuri prin care scapă căldura') })) },
        { ...avans, pic: 'renovare-vanzare', options: avans.options.map(o => ({ ...o, outcome: o.outcome.replace('în antecontract, cu', 'în antecontract, promisiunea scrisă de vânzare, cu') })) },
      ],
      remember: [
        'Baia urâtă e un cost cunoscut. Fisurile, apa și actele lipsă schimbă prețul sau decizia.',
        'Întrebi un inginer și primăria ce ai voie să schimbi înainte să dai avans, nu după.',
        'Avansul se dă după verificare sau cu o condiție scrisă clar în antecontract.',
      ],
      sources: [...src(D, 'EVZ', 'Newsweek', 'Storia'), ...src(V, 'Legea 169/2026', 'InfoCons', 'DeFapt', 'Autorize.ro', 'Contractorii'), ...src(O, 'EVZ', 'Hornbach', 'Isover')],
    },
  ]
}
export default lectii
