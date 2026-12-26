import type { Module } from '../types.ts'

const S = {
  evzFis: { title: 'EVZ: fisuri și crăpături, ce verifici înainte de cumpărare', url: 'https://evz.ro/fisuri-si-crapaturi-case.html' },
  newsFis: { title: 'Newsweek România: când trebuie să te îngrijoreze o crăpătură', url: 'https://newsweek.ro/timp-liber/cum-repari-o-crapatura-aparuta-in-perete-cand-trebuie-sa-te-ingrijorezi' },
  storia: { title: 'Storia: inspecția structurală a unui imobil', url: 'https://www.storia.ro/blog/uncategorized/inspectie-structurala-imobil-ghid-complet' },
  l212: { title: 'Legea 212/2022 privind reducerea riscului seismic al clădirilor', url: 'https://legislatie.just.ro/public/DetaliiDocument/257526' },
  bulina: { title: 'Profit.ro: ce înseamnă bulina roșie', url: 'https://www.profit.ro/de-weekend/bucuresti-ro-ce-inseamna-cu-adevarat-bulina-rosie-ghidul-cladirilor-cu-risc-seismic-din-bucuresti-22684306' },
  digiCF: { title: 'Digi24: clasa de risc seismic, vizibilă pentru cumpărători', url: 'https://www.digi24.ro/stiri/romanii-vor-sti-ce-clasa-de-risc-seismic-are-imobilul-pe-care-urmeaza-sa-il-cumpere-masura-adoptata-de-guvern-3552243' },
  chirie: { title: 'Manager.ro: închirierea interzisă în blocurile cu bulină roșie', url: 'https://e-juridic.manager.ro/articole/apartamentele-din-blocurile-cu-bulina-rosie-nu-vor-mai-putea-fi-inchiriate-legea-a-aparut-in-monitorul-oficial-29665.html' },
  azbest: { title: 'Inspecția Muncii: ghid privind riscurile azbestului', url: 'https://www.inspectiamuncii.ro/documents/825609/1209953/Ghid+azbest_lucrator.pdf/e52fa964-0c59-4777-a671-035d78cb5aef' },
  azbest2: { title: 'Orașul Nürnberg: fișă despre azbest, în română', url: 'https://www.nuernberg.de/imperia/md/umweltamt/dokumente/service/2020_12_03_merkblatt_asbest_ro.pdf' },
  igrasie: { title: 'EVZ: soluții în lupta cu igrasia', url: 'https://evz.ro/ce-solutii-ai-in-lupta-cu-igrasia-954961.html' },
  aluminiu: { title: 'Hornbach: cablu din aluminiu sau cupru', url: 'https://www.hornbach.ro/proiecte/cablu-aluminiu-sau-cupru-ce-alegeti/' },
  codInfo: { title: 'InfoCons: lucrări fără autorizație și lucrări cu notificare', url: 'https://infocons.ro/ce-lucrari-poti-face-fara-autorizatie-si-cand-trebuie-doar-sa-notifici-primaria-noul-cod-al-urbanismului-intra-in-vigoare-pe-25-august/' },
  codAlba: { title: 'Alba24: renovări fără autorizație în apartament', url: 'https://alba24.ro/renovari-fara-autorizatie-in-apartament-ce-interventii-pot-fi-realizate-legal-si-cand-este-nevoie-de-aprobarea-primariei-1153836.html' },
  codPrrf: { title: 'PRRF: noul Cod, în vigoare din 25 august 2026', url: 'https://prrf.ro/ro/blog/noul-cod-al-amenajarii-teritoriului-urbanismului-si-constructiilor-intra-in-vigoare-la-25-august/' },
  codMdlpa: { title: 'MDLPA: clarificări privind aplicarea Codului', url: 'https://www.mdlpa.ro/uploads/articole/attachments/6ab29ad4c0918767372502.pdf' },
  mdNot: { title: 'Formularul de notificare, Monitorul Oficial nr. 711 bis/2026', url: 'https://www.calarasi.ro/wp-content/uploads/2020/07/NOTIFICARE_PDF.pdf' },
  juridice: { title: 'Juridice.ro: recompartimentarea cu notificare', url: 'https://juridice.ro/843175/recompartimentarea-apartamentului-fara-autorizatie-dar-cu-notificare-procedura-simplificata-introdusa-de-codul-urbanismului.html' },
  defapt: { title: 'DeFapt: pereții din apartament, casă și bloc după Codul urbanismului', url: 'https://defapt.ro/eveniment/daramarea-peretilor-in-apartament-reguli-noi' },
  cod: { title: 'Legea 169/2026, textul Codului (art. 285, 294-301, 357)', url: 'https://lege5.ro/Gratuit/ge4tanjtgazti/codul-amenajarii-teritoriului-urbanismului-si-constructiilor' },
  autorize: { title: 'Autorize.ro: Legea 169/2026, PAC și autorizația de regularizare', url: 'https://autorize.ro/legea-169-2026' },
  hot: { title: 'HotNews: autorizația de regularizare', url: 'https://hotnews.ro/autorizatia-de-regularizare-ce-se-schimba-si-ce-exigente-impune-codul-amenajarii-teritoriului-urbanismului-si-constructiilor-2356933' },
  perete: { title: 'Contractorii: recompartimentare, notificare sau autorizație', url: 'https://contractorii.ro/servicii/arhitectura/blog/recompartimentarea-apartamentului-notificare-sau-autorizatie' },
  perete2: { title: 'Condoflow: demolarea unui perete în bloc', url: 'https://condoflow.ro/blog/demolare-perete-apartament-bloc-2026-acord-expertiza-amenzi' },
  cost1: { title: 'Financiarul: renovarea unui apartament cu două camere, 2026', url: 'https://financiarul.ro/constructii/renovarea-unui-apartament-cu-doua-camere-costa-pana-la-3-400-ron-mp/' },
  cost2: { title: 'Financiarul: calcul pentru 52 mp, cu rezervă', url: 'https://financiarul.ro/casa-si-gradina/daca-renovezi-un-apartament-cu-doua-camere-si-52-mp-pentru-lucrari-ample-poti-lua-in-calcul-intre-52-000-si-60-000-de-lei-cu-tot-cu-rezerva/' },
  cost3: { title: 'Playtech: renovarea unei case bătrânești în 2026', url: 'https://playtech.ro/2026/cat-costa-sa-renovezi-o-casa-batraneasca-in-2026-calcul-complet-pe-etape/' },
  mesteri: { title: 'Infocontact: ce faci când meșterii greșesc lucrarea', url: 'https://www.infocontact.ro/lucrare-gresita-mesteri-lege/' },
  retea: { title: 'Bugetul: cât costă să schimbi rețeaua electrică', url: 'https://www.bugetul.ro/cat-te-costa-sa-ti-schimbi-reteaua-electrica-din-casa-calcul-orientativ-pentru-un-apartament-de-3-camere/' },
  gresie: { title: 'Brig: cât costă montajul de gresie în 2026', url: 'https://brig.ro/cat-costa/montaj-gresie' },
  izol: { title: 'Isover: conformarea anvelopei', url: 'https://www.isover.ro/conformarea-anvelopei-parametrii-l-r-si-u' },
}

const m: Module = {
  id: 'renovare',
  title: 'Renovare',
  summary: 'O casă veche îți spune ce are, dacă știi unde să te uiți. Înveți să o verifici înainte să o cumperi, să afli ce ai voie să schimbi și să nu plătești de două ori aceeași lucrare.',
  layer: 'pereti',
  lessons: [
    {
      id: 'renovare-diagnostic',
      title: 'Ce verifici înainte să cumperi ceva vechi?',
      minutes: 11,
      goal: 'La final știi să separi defectele ieftine de cele care schimbă prețul sau decizia.',
      steps: [
        { type: 'scenario', situation: 'Vizitezi o casă din 1965. Parchet scârțâit, baie urâtă, o fisură în diagonală de la colțul ferestrei și miros de proaspăt zugrăvit într-o singură cameră.', question: 'Ce te preocupă cel mai mult?',
          options: [
            { text: 'Baia, pentru că trebuie refăcută complet', result: 'merge', outcome: 'Costă, dar e un cost cunoscut. Îl pui în buget și negociezi. Nu schimbă siguranța casei.' },
            { text: 'Fisura și camera proaspăt zugrăvită', result: 'bun', outcome: 'Diagonala poate însemna tasare sau urmele unui cutremur. Vopseaua dintr-o singură cameră poate ascunde continuarea ei sau o infiltrație.' },
            { text: 'Parchetul care scârțâie', result: 'gresit', outcome: 'E de obicei o problemă de fixare. Un parchet masiv vechi se poate repara și șlefui.' },
          ] },
        { type: 'text', title: 'Citește fisurile', body: [
          'Fisurile fine, ca un fir de păr, în rețea, sunt de obicei din tencuială. Cele care merită atenție sunt **diagonale**, în **trepte** pe rosturile zidăriei, vizibile pe ambele fețe ale zidului sau care cresc.',
          'Uită-te și la vecinii lor: uși care se freacă, ferestre strâmbe, pardoseală în pantă. Peste 5 mm lățime, sau oricât pe un element de beton, nu mai ghici. Chemi un inginer structurist.',
        ], figure: { kind: 'bars', title: 'Repere orientative de lățime, după o scară britanică', unit: 'mm', best: 'none', rows: [
          { label: 'Fisură fină, se zugrăvește', value: 1 }, { label: 'De aici cheamă un specialist', value: 5 }, { label: 'Avarie gravă, peste', value: 25 },
        ] } },
        { type: 'choice', question: 'Blocul nu are bulină roșie. Ce poți spune despre el?', options: [
          { text: 'Nimic sigur, până nu afli dacă a fost expertizat', correct: true, why: 'Cauți adresa în lista primăriei, ceri expertiza și extrasul de carte funciară. Contează anul, înălțimea și modificările de la parter.' },
          { text: 'Că este sigur la cutremur', correct: false, why: 'Lipsa bulinei nu e un certificat. Multe clădiri vechi nu au fost expertizate niciodată.' },
          { text: 'Că a fost construit după 1977, deci pe norme mai bune', correct: false, why: 'Există și clădiri vechi fără bulină, pentru că nu au fost evaluate, și clădiri mai noi cu probleme.' },
        ] },
        { type: 'text', title: 'Riscul seismic, pe scurt', body: [
          'Clădirile expertizate se împart în patru clase, de la **RsI**, cel mai mare risc de prăbușire la cutremurul de calcul, la **RsIV**. Bulina roșie este asociată cu RsI. Legea 212/2022, modificată ulterior, interzice închirierea locuințelor din clădiri RsI.',
          'La finalul lui 2025, Guvernul a adoptat o ordonanță pentru înscrierea clasei de risc în cartea funciară. Cere un extras recent, dar nu te baza doar pe el: o clădire neexpertizată nu are ce să înscrie.',
        ], figure: { kind: 'sequence', steps: [
          { title: 'Cauți adresa', detail: 'În lista de clădiri expertizate a primăriei.' },
          { title: 'Ceri extrasul', detail: 'Carte funciară recentă, cu mențiuni.' },
          { title: 'Citești expertiza', detail: 'Clasa, anul și lucrările recomandate.' },
          { title: 'Întrebi inginerul', detail: 'Mai ales dacă nu există expertiză.' },
        ] } },
        { type: 'match', question: 'Ce îți spune fiecare indiciu?', pairs: [
          { left: 'Bandă udă până la 1 m, cu săruri', right: 'Apă urcată din pământ' },
          { left: 'Pată sub burlan', right: 'Ploaie care intră în zid' },
          { left: 'Tablou cu siguranțe de porțelan', right: 'Instalație electrică de refăcut' },
          { left: 'Plăci ondulate gri pe acoperiș', right: 'Posibil azbest' },
          { left: 'Parter cu vitrine în bloc vechi', right: 'Risc de parter slab' },
        ], why: 'Primele două arată apă cu surse diferite, deci reparații diferite. Vitrinele pot însemna pereți puțini sau tăiați la parter, tipar cunoscut de avarie la cutremur.' },
        { type: 'choice', question: 'Pe acoperișul magaziei sunt plăci de azbociment întregi. Ce faci?', options: [
          { text: 'Le tai cu flexul, afară, purtând mască, ca să încapă în container', correct: false, why: 'E cel mai rău lucru. Tăierea eliberează fibre care rămân în plămâni.' },
          { text: 'Le îngrop în curte', correct: false, why: 'Rămân în pământ pentru totdeauna, iar cine sapă mai târziu le sparge. E și ilegal.' },
          { text: 'Nu le găuresc și nu le sparg, cer o firmă autorizată', correct: true, why: 'Plăcile întregi eliberează puțin. Pericolul apare la spargere, tăiere și spălare cu presiune. Deșeul are regim special.' },
          { text: 'Le spăl cu jet și le vopsesc', correct: false, why: 'Jetul desprinde exact fibrele de la suprafață și le împrăștie în curte.' },
        ] },
        { type: 'facts', title: 'Traseul unei vizite de o oră', rows: [
          { label: 'Afară', value: 'acoperiș, jgheaburi, soclu, pante', note: 'apa trebuie să plece de lângă casă' },
          { label: 'Pod și subsol', value: 'lemn, pete, miros', note: 'aici nu zugrăvește nimeni înainte de vânzare' },
          { label: 'Tablou și prize', value: 'aluminiu, lipsă împământare', note: 'doar privești; desfacerea o face electricianul' },
          { label: 'Apă', value: 'presiune, scurgere, țevi vechi' },
          { label: 'Acte', value: 'carte tehnică, autorizații, releveu', note: 'compară planul cu realitatea' },
        ] },
        { type: 'scenario', situation: 'Îți place casa. Vânzătorul spune că mai are doi cumpărători și vrea avans mâine. Nu ai fost cu niciun specialist.', question: 'Ce faci?',
          options: [
            { text: 'Dau avansul, am văzut tot ce trebuia', result: 'gresit', outcome: 'După semnare, defectele ascunse devin de obicei discuția ta cu un avocat. O consolidare poate depăși orice reducere obținută.' },
            { text: 'Cer 5-7 zile pentru inginer și acte', result: 'bun', outcome: 'Expertiza costă puțin față de casă. Dacă vânzătorul refuză verificarea, tocmai ai aflat ceva important.' },
            { text: 'Dau un avans mic, returnabil dacă inginerul găsește probleme structurale', result: 'bun', outcome: 'Merge dacă este scris clar în antecontract, cu termen și cu ce înseamnă „problemă structurală”.' },
          ] },
      ],
      remember: [
        'Fisurile diagonale, în trepte sau care cresc cer inginer structurist.',
        'Lipsa bulinei roșii nu înseamnă că blocul e sigur.',
        'Un azbociment întreg nu se taie, nu se găurește și nu se spală cu jet.',
      ],
      sources: [S.evzFis, S.newsFis, S.storia, S.l212, S.bulina, S.digiCF, S.chirie, S.azbest, S.azbest2],
    },
    {
      id: 'renovare-ce-ai-voie',
      title: 'Ce perete poți dărâma și ce acte îți trebuie?',
      minutes: 10,
      goal: 'La final știi cum afli dacă un perete ține casa și când anunți primăria.',
      steps: [
        { type: 'choice', question: 'Cum afli sigur dacă un perete este structural?', options: [
          { text: 'Bat cu pumnul în el: dacă sună a gol, înseamnă că nu duce nimic', correct: false, why: 'Afli doar că e ușor sau are goluri. Un perete din cărămidă cu goluri poate ține planșeul.' },
          { text: 'Din planurile de structură și de la un inginer', correct: true, why: 'Planul arată ce s-a proiectat, iar inginerul verifică ce s-a construit și ce s-a modificat între timp.' },
          { text: 'Măsor grosimea: sub 15 cm e sigur neportant', correct: false, why: 'Grosimea e un indiciu. La blocurile din panouri mari, pereți interiori de 14 cm din beton sunt portanți.' },
          { text: 'Îl întreb pe vecinul care a scos deja același perete', correct: false, why: 'Faptul că blocul stă în picioare azi nu spune nimic despre următorul cutremur. Iar doi pereți scoși slăbesc mai mult decât unul.' },
        ] },
        { type: 'text', title: 'Un perete ține greutate și ține cutremur', body: [
          'Un **perete portant** duce greutatea planșeelor. Mai are o treabă, pe care o uiți ușor: ține clădirea să nu se încline la cutremur. De aceea și un gol de ușă tăiat într-un perete de beton contează.',
          'Peretele de compartimentare doar desparte. Și el poate avea țevi, cabluri sau poate sprijini, fără să fi fost gândit așa, un planșeu care s-a lăsat în timp.',
        ], figure: { kind: 'layers', direction: 'horizontal', from: 'Camera ta', to: 'Camera vecină', layers: [
          { name: 'Tencuială', mm: 10, texture: 'plaster' },
          { name: 'Perete din beton armat', mm: 140, texture: 'reinforced', note: 'portant, la multe blocuri din panouri mari' },
          { name: 'Tencuială', mm: 10, texture: 'plaster' },
        ] } },
        { type: 'house', title: 'Caută pereții care duc casa', layer: 'pereti', body: [
          'Uită-te la pereții evidențiați. Observă care merg unul deasupra celuilalt, de la fundație la acoperiș, și pe care se sprijină planșeul.',
          'Dacă scoți unul dintre ei, greutatea nu dispare. Trebuie dusă de o grindă, de stâlpi și de fundație. Asta calculează inginerul.',
        ] },
        { type: 'text', title: 'Regulile s-au schimbat în 2026', body: [
          'Din 25 august 2026 se aplică **Legea 169/2026**, Codul amenajării teritoriului, urbanismului și construcțiilor. A abrogat Legea 50/1991, deci articolele mai vechi pot fi depășite. Proiectul depus pentru autorizație, fostul DTAC, se numește acum **PAC**.',
          'Acum ai trei trepte: lucrări fără formalități, lucrări cu **notificare** la primărie și lucrări cu **autorizație**. În zone protejate și la monumente, regulile sunt mai stricte pe toate treptele.',
        ], figure: { kind: 'sequence', steps: [
          { title: 'Întrebi ce atingi', detail: 'Structură, fațadă, părți comune, foc?' },
          { title: 'Verifici zona', detail: 'Protejată, monument, bloc sau casă.' },
          { title: 'Ceri încadrarea', detail: 'La primărie, în scris, înainte de lucrări.' },
          { title: 'Depui actele', detail: 'Notificare sau autorizație, cu proiect.' },
        ] } },
        { type: 'match', question: 'Unde se încadrează, de regulă, fiecare lucrare?', pairs: [
          { left: 'Zugrăvit și schimbat gresia', right: 'Fără formalități' },
          { left: 'Perete ușor, demontabil, în bloc', right: 'Notificare, cu condiții' },
          { left: 'Gol într-un perete portant', right: 'Expertiză și autorizație' },
          { left: 'Perete spre casa scării', right: 'Și acordul proprietarilor' },
        ], why: 'Notificarea nu merge dacă atingi evacuarea, instalațiile de incendiu sau rezistența la foc. La un perete nestructural zidit, din bloc, ia în calcul autorizația.' },
        { type: 'facts', title: 'Ce scrie în noua lege', rows: [
          { label: 'Fără formalități', value: 'finisaje, pardoseli, reparații la instalații interioare', note: 'art. 299; ferestrele doar cu aceeași formă și mărime a golului, în afara zonelor protejate' },
          { label: 'Casa și blocul diferă', value: 'pereți nestructurali: mai simplu la casă', note: 'art. 294: la casa unifamilială merge notificarea; la bloc, doar pentru pereți ușori, demontabili' },
          { label: 'Răspuns la notificare', value: '15 zile lucrătoare', note: 'începi după încă 15 zile calendaristice; primăria poate cere clarificări sau autorizație' },
          { label: 'Lipsa notificării', value: 'amendă 5.000-50.000 lei', note: 'art. 357; fără autorizație, când era obligatorie, 50.000-1.000.000 lei' },
          { label: 'Lucrare veche fără acte', value: 'autorizație de regularizare', note: 'art. 301; până la 25 august 2027 și pentru alte construcții, cu taxe mai mari. Apoi, doar case P sau P+1 până la 150 mp, anexe și balcoane. Cere expertiză' },
        ] },
        { type: 'choice', question: 'La bloc, vrei să unești bucătăria cu livingul. Bucătăria are aragaz pe gaz. Ce verifici în plus față de perete?', options: [
          { text: 'Doar traseul prizelor și al întrerupătoarelor din peretele scos', correct: false, why: 'E o parte din lucrare, dar nu cea care îți poate opri proiectul sau pune viața în pericol.' },
          { text: 'Doar acordul vecinilor de palier și al administratorului', correct: false, why: 'Acordul poate fi necesar pentru părți comune, dar nu ține loc de verificarea instalației de gaz.' },
          { text: 'Regulile pentru gaz, cu o firmă autorizată', correct: true, why: 'Volumul, ventilarea și separarea încăperii cu gaz sunt reglementate. Uneori soluția este renunțarea la gaz și plita electrică.' },
        ] },
        { type: 'scenario', situation: 'Meșterul spune: „Peretele ăsta e doar umplutură, îl dau jos până diseară, nu trebuie hârtii”. Nu ai planurile blocului.', question: 'Ce faci?',
          options: [
            { text: 'Îl las, are 20 de ani de experiență', result: 'gresit', outcome: 'Dacă greșește, răspunderea și riscul sunt și ale tale. Refacerea unui perete structural se face cu proiect și costă de multe ori demolarea.' },
            { text: 'Opresc lucrarea și chem inginer structurist', result: 'bun', outcome: 'Un sondaj mic și planurile de la asociație, primărie sau proiectant lămuresc problema în câteva zile.' },
            { text: 'Îl las să facă doar un gol de ușă, să vedem', result: 'gresit', outcome: 'Un gol taie armătura și slăbește peretele la fel de real. „Puțin” nu e o categorie de rezistență.' },
          ] },
      ],
      remember: [
        'Peretele portant ține și greutatea, și cutremurul. Decide inginerul, nu ciocanul.',
        'Din 25 august 2026 se aplică Legea 169/2026, nu Legea 50/1991.',
        'Dacă nu e clar ce act îți trebuie, cere răspunsul primăriei în scris.',
      ],
      sources: [S.cod, S.codPrrf, S.autorize, S.hot, S.codInfo, S.codAlba, S.mdNot, S.juridice, S.defapt, S.codMdlpa, S.perete, S.perete2],
    },
    {
      id: 'renovare-ordinea-corecta',
      title: 'În ce ordine renovezi, ca să nu strici de două ori?',
      minutes: 10,
      goal: 'La final știi să pui lucrările în ordine și să alegi ce amâni când banii nu ajung.',
      steps: [
        { type: 'order', question: 'Încearcă întâi singur. Ordonează renovarea unei case vechi', items: ['Diagnostic, proiect și acte', 'Demolări și consolidare', 'Acoperiș și oprirea umezelii', 'Ferestre și izolarea exterioară', 'Instalații noi, probate', 'Tencuieli, șape, finisaje'], why: 'Structura și apa vin primele, pentru că strică tot ce pui după ele. Instalațiile intră înaintea tencuielii, care le acoperă. O parte din lucrări se suprapun, dar logica rămâne.' },
        { type: 'text', title: 'Trei reguli care țin banii în casă', body: [
          '**De la structură spre suprafață**: nu pui faianță pe un perete care se mișcă. **De sus în jos**: acoperișul înaintea tavanului. **De la murdar la curat**: șlițurile înaintea parchetului.',
          'Dacă o lucrare te obligă să spargi una deja plătită, ordinea e greșită.',
        ], figure: { kind: 'sequence', steps: [
          { title: 'Oprești distrugerea', detail: 'Structură, acoperiș, apă.' },
          { title: 'Închizi casa', detail: 'Ferestre, izolație, etanșare.' },
          { title: 'Pui rețelele', detail: 'Electric, apă, scurgere, căldură.' },
          { title: 'Acoperi', detail: 'Tencuială, șapă, gips-carton.' },
          { title: 'Finisezi', detail: 'Băi, vopsea, pardoseală, uși.' },
        ] } },
        { type: 'choice', question: 'Vrei pompă de căldură și izolație, dar anul acesta ai bani doar pentru una. Ce faci întâi?', options: [
          { text: 'Izolația, apoi dimensionez încălzirea pe necesarul nou', correct: true, why: 'Casa izolată poate avea nevoie de jumătate din putere. Excepția: dacă instalația actuală e periculoasă, o rezolvi înaintea oricărui lucru.' },
          { text: 'Pompa de căldură, ca să simt economia încă din prima iarnă', correct: false, why: 'O alegi pentru casa neizolată, deci mai mare și mai scumpă. După izolare rămâne supradimensionată și pornește prea des.' },
          { text: 'Jumătate din fiecare', correct: false, why: 'O izolație întreruptă lasă punți termice, iar o pompă nu se pune pe jumătate. Etapele trebuie să fie întregi.' },
        ] },
        { type: 'text', title: 'Diferența dintre casă și apartament', body: [
          'La casă, tu decizi tot învelișul: pod, fațadă, soclu. La bloc, fațada și coloanele sunt comune. În apartament rămân instalațiile proprii, ferestrele, băile și finisajele.',
          'Întreabă asociația despre reabilitare și schimbarea coloanelor înainte să faci baia. O baie nouă, închisă peste o coloană veche de fontă, este o baie pe care o vei sparge.',
        ], figure: { kind: 'bars', title: 'U pentru perete vechi din cărămidă plină, calculat', unit: 'W/m²K', best: 'low', rows: [
          { label: 'Fără izolație', value: 1.9 }, { label: 'Cu 10 cm EPS', value: 0.32 }, { label: 'Cu 15 cm EPS', value: 0.22 },
        ] } },
        { type: 'lab', title: 'Vezi ce câștigă o casă veche', lab: 'perete', mission: 'Pune un perete din cărămidă de 25 cm fără izolație și notează U. Adaugă 10, apoi 15 cm la exterior. Compară cât scade U la primul pas și cât la al doilea.' },
        { type: 'match', question: 'Ce trebuie făcut înainte?', pairs: [
          { left: 'Parchet', right: 'Șapă uscată, măsurată' },
          { left: 'Izolație de fațadă', right: 'Ferestre montate, zid uscat' },
          { left: 'Faianță', right: 'Probă de presiune la țevi' },
          { left: 'Tencuială', right: 'Trasee electrice pozate' },
        ], why: 'Fiecare strat acoperă ceva. Înainte să acoperi, verifici și faci fotografii cu o ruletă în cadru.' },
        { type: 'choice', question: 'Zidul e umed jos. O firmă propune polistiren pe fațadă, luna viitoare, „ca să se usuce”. De ce e o idee proastă?', options: [
          { text: 'Polistirenul nu se lipește niciodată pe cărămidă plină, veche', correct: false, why: 'Se lipește bine pe cărămidă curată și uscată. Umezeala e problema.' },
          { text: 'Apa continuă să vină din pământ, dar iese mai greu', correct: true, why: 'Încetinești uscarea spre exterior, iar adezivul ține prost pe suport ud și sărat. Întâi oprești sursa: pante, burlane, drenaj, barieră orizontală.' },
          { text: 'Polistirenul se umflă de la apă', correct: false, why: 'Nu se umflă. Rămâne la loc și ascunde ce se întâmplă în spatele lui.' },
        ] },
        { type: 'scenario', situation: 'Ai cumpărat o casă din 1970 și 150.000 de lei pentru început. Acoperișul curge într-un loc, instalația electrică e din aluminiu, baia e urâtă, dar funcționează. Vrei să te muți în trei luni.', question: 'Ce faci în prima etapă?',
          options: [
            { text: 'Acoperiș, instalație electrică, izolat podul, zugrăvit simplu', result: 'bun', outcome: 'Ai rezolvat apa, focul și frigul. Baia urâtă mai trăiește doi ani, iar instalația nouă are deja traseele pentru ea.' },
            { text: 'Baie, bucătărie și parchet, să fie frumos', result: 'gresit', outcome: 'La prima refacere a circuitelor spargi pereții proaspeți. Iar acoperișul nu așteaptă bugetul următor.' },
            { text: 'Puțin din fiecare cameră', result: 'merge', outcome: 'Se poate locui, dar stai pe șantier ani la rând și plătești mobilizarea echipelor de mai multe ori. Împarte pe sisteme, nu pe camere.' },
          ] },
      ],
      remember: [
        'Întâi oprești apa și asiguri structura, apoi restul.',
        'Izolezi înainte să dimensionezi încălzirea.',
        'Împarte renovarea în etape întregi, care nu se sparg una pe alta.',
      ],
      sources: [S.igrasie, S.aluminiu, S.izol, S.cost3],
    },
    {
      id: 'renovare-buget-si-mesteri',
      title: 'Cum faci bugetul și alegi meșterii?',
      minutes: 10,
      goal: 'La final știi să compari oferte, să plătești pe etape și să alegi ce faci cu mâna ta.',
      steps: [
        { type: 'estimate', question: 'Un apartament de 52 mp se renovează complet, pe piața formală, cu 3.000 lei/mp. Ce rezervă pui deoparte pentru surprize la un bloc vechi?', min: 0, max: 60000, step: 1000, unit: 'lei', answer: 23000, tolerance: 8000, why: 'Baza este 156.000 de lei. O regulă practică este 10-20%, iar la clădiri vechi mergi spre partea de sus: cam 15% înseamnă 23.000. Surprizele stau în pereți și sub pardoseală.' },
        { type: 'text', title: 'De ce prețurile de pe internet nu se potrivesc', body: [
          'Pentru același apartament găsești 1.000 lei/mp și găsești 3.500 lei/mp. De multe ori ambele sunt corecte: prima include finisaje și câteva instalații, a doua include tot, cu firmă, TVA și materiale mai bune.',
          'De aceea nu compara totalul. Compară **lista de lucrări**: aceleași cantități, aceleași materiale, aceleași incluziuni. Tu scrii lista, ofertanții pun prețurile.',
        ], figure: { kind: 'bars', title: 'Repere publicate pentru două camere, 2026', unit: 'lei/mp', best: 'none', rows: [
          { label: 'Calcul pentru 52 mp, lucrări ample', value: 1080 }, { label: 'Renovare completă, minim', value: 2400 }, { label: 'Renovare completă, maxim', value: 3400 }, { label: 'Finisaje premium, maxim', value: 4500 },
        ] } },
        { type: 'choice', question: 'Primești trei oferte: 98.000, 104.000 și 61.000 de lei. Cum o citești pe ultima?', options: [
          { text: 'Celelalte două firme au adaos prea mare', correct: false, why: 'Când două oferte independente sunt apropiate, probabil ele descriu piața. Diferența de 40% vine de undeva.' },
          { text: 'O aleg și păstrez diferența ca rezervă', correct: false, why: 'Diferența se va duce, foarte probabil, pe lucrări suplimentare descoperite după demolare.' },
          { text: 'Întreb ce lipsește, rând cu rând', correct: true, why: 'De obicei lipsesc moloz, amorse, hidroizolație, protecții sau TVA. Dacă răspunde clar pe hârtie, poate rămâne în cursă.' },
        ] },
        { type: 'facts', title: 'Contractul de o pagină care te apără', rows: [
          { label: 'Lucrări', value: 'listă cu cantități și materiale', note: 'marcă și tip, nu „gresie de calitate”' },
          { label: 'Plată', value: 'pe etape terminate și verificate', note: 'un avans de 50% pentru manoperă e semnal de alarmă' },
          { label: 'Suplimentar', value: 'doar cu preț acceptat în scris', note: 'un mesaj clar e mai bun decât o vorbă' },
          { label: 'Termen', value: 'dată și ce se întâmplă la întârziere' },
          { label: 'Final', value: 'proces-verbal cu lista de remedieri', note: 'ultima tranșă se plătește după ele' },
        ] },
        { type: 'text', title: 'Ce faci singur și ce nu', body: [
          'Economia adevărată e la lucrările cu multă manoperă și risc mic: demontat obiecte și finisaje, șlefuit, zugrăvit, laminat sau SPC, plinte, montat mobilier. Codul din 2026 îți lasă în regie proprie întreținerea și reparațiile curente, restul cere firmă. La demontări porți mască și ochelari și afli întâi ce e în perete.',
          'Lași la profesioniști structura, tabloul și circuitele (electrician autorizat ANRE), gazul (doar firmă autorizată), hidroizolația dacă nu ai experiență, acoperișul și azbestul. Aici o greșeală nu arată urât, ci rănește sau inundă.',
        ], figure: { kind: 'bars', title: 'Manoperă orientativă pe care o poți economisi, mijloc de interval', unit: 'lei/mp', best: 'none', rows: [
          { label: 'Laminat', value: 40 }, { label: 'Glet, două straturi', value: 30 }, { label: 'Parchet stratificat flotant', value: 50 }, { label: 'Gresie standard', value: 100 },
        ] } },
        { type: 'match', question: 'Cine face lucrarea?', pairs: [
          { left: 'Tablou și circuite noi', right: 'Electrician autorizat ANRE' },
          { left: 'Mutarea unei țevi de gaz', right: 'Firmă autorizată pentru gaz' },
          { left: 'Gol în perete portant', right: 'Inginer și constructor' },
          { left: 'Vopsit dormitorul', right: 'Tu, într-un weekend' },
        ], why: 'Întrebarea bună nu este „pot?”, ci „ce se întâmplă dacă greșesc?”.' },
        { type: 'choice', question: 'Cum verifici cel mai bine o echipă, înainte să semnezi?', options: [
          { text: 'Vizitez o lucrare terminată acum un an și una în curs', correct: true, why: 'La cea veche vezi fisuri, rosturi și silicon. La cea în curs vezi ordinea, protecțiile și cum tratează straturile ascunse.' },
          { text: 'Mă uit la pozele de pe pagina lor', correct: false, why: 'Pozele arată ziua predării și pot fi ale altcuiva. Nu arată cum se comportă lucrarea.' },
          { text: 'Aleg echipa care poate începe mâine și promite termen fix', correct: false, why: 'Uneori e noroc, dar echipele bune au de obicei program. Disponibilitatea imediată cere o întrebare în plus.' },
        ] },
        { type: 'scenario', situation: 'La jumătatea renovării, meșterul cere restul de bani „pentru materiale”. Baia e gata pe jumătate, iar nota lui are doar un total.', question: 'Cum răspunzi?',
          options: [
            { text: 'Plătesc tot, ca să nu plece', result: 'gresit', outcome: 'Din clipa aceea nu mai ai cu ce negocia. Mulți pleacă exact după ultima plată, nu înaintea ei.' },
            { text: 'Plătesc etapa terminată și cumpăr eu materialele, pe listă', result: 'bun', outcome: 'Lucrarea merge înainte, tu ai facturile și garanțiile, iar el are bani pentru munca făcută.' },
            { text: 'Opresc orice plată și caut altă echipă', result: 'merge', outcome: 'Uneori e necesar, dar orice echipă nouă cere mai mult ca să preia o lucrare începută. Întâi încearcă o etapă clară, în scris.' },
          ] },
      ],
      remember: [
        'Compară liste de lucrări identice, nu totaluri.',
        'Plătește etape verificate și păstrează ultima tranșă până la remedieri.',
        'Fă singur ce are risc mic. Structura, tabloul și gazul nu intră aici.',
      ],
      sources: [S.cod, S.cost1, S.cost2, S.mesteri, S.retea, S.gresie],
    },
  ],
  glossary: [
    { term: 'Expertiză tehnică', def: 'Evaluarea structurii de către un expert atestat, cu concluzii și soluții.' },
    { term: 'Releveu', def: 'Plan desenat după măsurarea clădirii existente.' },
    { term: 'Carte tehnică', def: 'Dosarul clădirii: proiect, autorizații, procese-verbale, modificări.' },
    { term: 'RsI', def: 'Clasa cu cel mai mare risc seismic, asociată cu bulina roșie.' },
    { term: 'Perete portant', def: 'Perete care duce greutate și ajută clădirea la cutremur.' },
    { term: 'Igrasie', def: 'Numele popular pentru umezeala din pereți, indiferent de sursă.' },
    { term: 'Azbociment', def: 'Plăci sau țevi vechi din ciment cu fibre de azbest.' },
    { term: 'Deviz', def: 'Lista lucrărilor cu cantități și prețuri.' },
    { term: 'Șliț', def: 'Șanț tăiat în perete pentru cabluri sau țevi. Nu se face oriunde în pereți portanți.' },
    { term: 'PAC', def: 'Proiectul pentru autorizarea construirii, numele nou al fostului DTAC.' },
    { term: 'Coloană', def: 'Țeavă verticală comună, care trece prin toate etajele blocului.' },
    { term: 'Notificare', def: 'Anunț depus la primărie pentru lucrări mai simple, înainte de începere.' },
  ],
}

export default m
