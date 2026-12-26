import type { Module } from '../types.ts'

const S = {
  i9: { title: 'Normativul I9-2022 privind instalațiile sanitare, text integral (PDF)', url: 'https://normativul.ro/upload-pdf/Normativ%20I9-2022.pdf' },
  canal: { title: 'Cum se face canalizarea la o casă', url: 'https://normativul.ro/230/cum-se-face-canalizarea-la-o-casa/' },
  reductor: { title: 'Reductor de presiune, domeniu 0,5-6 bar (Bianchi, fișă tehnică)', url: 'https://cdn.contentspeed.ro/pimromstal.websales.ro/cs-content/cs-docs/products/reductorpresiunebianchifisatehnica746fisa20tehnica_9882_40_1696554951.pdf' },
  presiune: { title: 'Service water pressure (Building America Solution Center)', url: 'https://basc.pnnl.gov/resource-guides/service-water-pressure' },
  dedurizator: { title: 'Cum funcționează un dedurizator și de ce ai nevoie de el', url: 'https://www.hornbach.ro/proiecte/cum-functioneaza-un-dedurizator-si-de-ce-aveti-nevoie-de-el/' },
  foraj: { title: 'Preț foraj puț 2026', url: 'https://www.apa-foraje.ro/pret-foraj-put/' },
  foraj2: { title: 'Prețuri foraje puțuri în România 2026', url: 'https://brig.ro/blog/preturi-foraje-puturi-romania-2026-analiza-regiuni-factori' },
  tevi: { title: 'Pexal, PPR sau țeavă de cupru?', url: 'https://newsweek.ro/tehnologie/pexal-ppr-sau-teava-de-cupru-din-ce-e-mai-bine-sa-ti-faci-instalatiile-in-casa' },
  teviPret: { title: 'Țeavă PEX sau PPR: temperatură, îmbinări și preț pe ml', url: 'https://ghidamenajari.ro/instalatii-casa/incalzire-climatizare/teava-pex-sau-ppr-incalzire-apa-diferente-pret/' },
  cupru: { title: 'Țeavă cupru 15x1 mm, bară 3 m', url: 'https://www.hornbach.ro/p/teava-cupru-15x1-mm-bara-3-m/10491816/' },
  legionella: { title: 'Hot and cold water systems (HSE)', url: 'https://www.hse.gov.uk/legionnaires/hot-and-cold.htm' },
  apaCalda: { title: 'Planificarea preparării apei calde (Hornbach)', url: 'https://www.hornbach.ro/proiecte/pregatirea-apei-fierbinti/' },
  recirc: { title: 'Domestic hot water recirculation (Grundfos)', url: 'https://product-selection.grundfos.com/uk/applications/domestic-buildings/domestic-hot-water-recirculation' },
  boiler: { title: 'Boiler cu pompă de căldură: tot ce trebuie să știi', url: 'https://www.boilerpompacaldura.ro/boiler-cu-pompa-de-caldura-tot-ce-trebuie-sa-stii-a38' },
  ord119: { title: 'Ordinul 119/2014, norme de igienă, text cu modificări (FAOLEX)', url: 'https://faolex.fao.org/docs/pdf/rom226031.pdf' },
  fosaPret: { title: 'Preț fosă septică montată', url: 'https://ghidamenajari.ro/instalatii-casa/cat-costa-fosa-septica-montata-pret/' },
  fosaRezervor: { title: 'Fosă septică de 2.000 l, preț (Dedeman)', url: 'https://www.dedeman.ro/ro/fosa-septica-tricompartimentata-2000-l-4-5-persoane-bio-fibromar-vidanjabila/p/2013108' },
  statie: { title: 'Financiarul: costurile unei stații de epurare pentru casă', url: 'https://financiarul.ro/casa-si-gradina/analiza-financiara-ce-costuri-implica-o-statie-de-epurare-pentru-casa-si-in-cat-timp-se-amortizeaza-investitia/' },
  pompa: { title: 'Pompă submersibilă pentru puț, preț (Hornbach)', url: 'https://www.hornbach.ro/p/pompa-submersibila-apa-curata-wasserkonig-hs1250-6-2-1250-w-3000-l-h-h-62-m/10722135/' },
  racord: { title: 'Obligația racordării la rețeaua de canalizare', url: 'https://www.puterea.ro/obligatia-racordarii-la-reteaua-de-canalizare/' },
}

const m: Module = {
  id: 'sanitare',
  title: 'Apă și canalizare',
  summary: 'Cum intră apa curată în casă, cum iese cea murdară și de ce o țeavă de câțiva lei poate strica o pardoseală de mii.',
  layer: 'sanitare',
  lessons: [
    {
      id: 'sanitare-drumul-apei',
      title: 'Ce se întâmplă între stradă și robinet?',
      minutes: 9,
      goal: 'La final știi să recunoști fiecare piesă de pe drumul apei și să alegi între distribuție în serie și distribuitor.',
      steps: [
        { type: 'scenario', situation: 'Te speli la duș. Cineva pornește apa la bucătărie și apa ta devine brusc fierbinte.', question: 'Care e cea mai probabilă cauză?', options: [
          { text: 'Dușul și chiuveta sunt legate pe aceeași țeavă, una după alta', result: 'bun', outcome: 'Când se deschide chiuveta, presiunea apei reci scade și amestecul se strică. Un distribuitor cu țeavă separată pentru fiecare punct reduce mult problema.' },
          { text: 'Boilerul este setat prea fierbinte', result: 'merge', outcome: 'Un boiler foarte fierbinte face saltul mai neplăcut, dar nu îl provoacă. O baterie termostatică la duș ajută în ambele cazuri.' },
          { text: 'Contorul e defect', result: 'gresit', outcome: 'Contorul doar numără litrii. Cauza e în felul în care se împarte apa în casă.' } ] },
        { type: 'text', title: 'De la stradă la punctul de consum', body: [
          'Apa intră prin **branșament**, o țeavă îngropată sub adâncimea de îngheț. Urmează contorul și un robinet general. Pe acesta trebuie să îl știe toată familia, pentru că el oprește inundația.',
          'În casă vin filtrul, reductorul de presiune și apoi distribuția. Ordinea contează: filtrul reține nisipul înainte ca acesta să zgârie reductorul și bateriile.' ],
          figure: { kind: 'sequence', steps: [
            { title: 'Branșament sau puț', detail: 'Țeavă de polietilenă, sub adâncimea de îngheț.' }, { title: 'Contor și robinet general', detail: 'Locul de unde oprești toată apa.' }, { title: 'Filtru de sedimente', detail: 'Reține nisip și rugină. Se curăță periodic.' }, { title: 'Reductor de presiune', detail: 'Coboară și ține constantă presiunea, uzual la 3 bar.' }, { title: 'Dedurizator, dacă apa e dură', detail: 'Scoate calcarul înainte de boiler.' }, { title: 'Distribuitor', detail: 'Câte o țeavă și un robinet pentru fiecare consumator.' } ] } },
        { type: 'estimate', question: 'La ce presiune se reglează de obicei apa într-o casă, după reductor?', min: 0.5, max: 10, step: 0.5, unit: 'bar', answer: 3, tolerance: 1,
          why: 'Multe reductoare vin reglate din fabrică la 3 bar. Normativul I9 recomandă să rămâi sub 4 bar la robinete și nu admite peste 6. Sub 1,5 bar dușul e slab, iar la presiune mare bateriile picură și furtunurile flexibile cedează mai repede. Un etaj consumă cam 0,3 bar.' },
        { type: 'choice', question: 'Ai deja 3 bar în stradă, măsurați ziua. Mai pui reductor?', options: [
          { text: 'Da, noaptea presiunea poate crește', correct: true, why: 'Când nimeni nu consumă, presiunea urcă, iar pompele rețelei pot da și lovituri scurte. Reductorul le ține departe de furtunul mașinii de spălat, care e veriga slabă.' },
          { text: 'Nu, trei bari sunt exact cât îmi trebuie', correct: false, why: 'Ai măsurat un moment. Presiunea se schimbă cu ora, cu consumul din cartier și cu intervențiile companiei de apă.' },
          { text: 'Da, dar numai la apa caldă', correct: false, why: 'Dacă reduci doar o parte, bateriile primesc presiuni diferite și amestecul oscilează. Reductorul se pune la intrare, pentru toată casa.' } ] },
        { type: 'text', title: 'În serie sau din distribuitor', body: [
          '**În serie** înseamnă o țeavă care trece pe la fiecare robinet, cu câte un teu. Consumă mai puțină țeavă, dar are îmbinări ascunse în perete.',
          '**Din distribuitor** pleacă o țeavă întreagă până la fiecare punct, fără îmbinări îngropate. Folosești mai mulți metri, dar poți opri doar toaleta defectă și lași restul casei cu apă. Într-o casă nouă, noi am alege distribuitorul.' ],
          figure: { kind: 'bars', title: 'Îmbinări ascunse într-o baie cu 4 puncte (exemplu)', unit: 'îmbinări', best: 'low', rows: [ { label: 'Distribuție în serie, cu teuri', value: 12 }, { label: 'Distribuitor, țeavă întreagă', value: 0 } ] } },
        { type: 'match', question: 'Ce rezolvă fiecare piesă?', pairs: [
          { left: 'Filtru de sedimente', right: 'Nisip și rugină' }, { left: 'Dedurizator', right: 'Calcar pe rezistențe și baterii' }, { left: 'Reductor', right: 'Presiune mare sau oscilantă' }, { left: 'Clapetă de sens', right: 'Apa care se întoarce în rețea' } ],
          why: 'Fiecare problemă are piesa ei. Un filtru mecanic nu oprește calcarul, pentru că acesta e dizolvat. De aceea se face întâi o analiză de apă, apoi se cumpără echipament.' },
        { type: 'house', title: 'Caută coloana de apă', layer: 'sanitare', body: [
          'Observă cum baia, bucătăria și camera tehnică stau aproape una de alta. E una dintre cele mai bune economii din proiect: trasee scurte, apă caldă care ajunge repede și mai puține locuri care pot curge.' ] },
        { type: 'facts', title: 'Dacă nu ai apă în stradă: puțul', rows: [
          { label: 'Foraj', value: 'cam 130-350 lei/m', note: 'Ofertă de firmă, cu tubaj. Pompa și instalația se adaugă separat.' },
          { label: 'Pompă submersibilă', value: 'circa 600-800 lei', note: 'Modele simple, în magazin. Mărcile cunoscute pot costa mai mult. Mai pui vas de expansiune sau convertizor, ca să nu pornească la fiecare pahar.' },
          { label: 'Analiza apei', value: 'înainte de a o bea', note: 'Cere nitrați, bacterii, fier, mangan și duritate.' },
          { label: 'Acte', value: 'întrebi la Apele Române și la primărie', note: 'Normativul I9 cere acordul autorităților înainte de foraj. Ce hârtii îți trebuie exact afli de la ele, pentru zona ta.' } ] },
        { type: 'scenario', situation: 'Apa din zona ta lasă depuneri albe pe fierbător. Vrei boiler nou și pui la socoteală tratarea apei.', question: 'Cum procedezi?', options: [
          { text: 'Cumpăr cel mai mare dedurizator la reducere', result: 'gresit', outcome: 'Supradimensionat, regenerează prost și consumă sare. Capacitatea se alege după duritate și numărul de persoane.' },
          { text: 'Fac analiza, apoi montez filtru și dedurizator potrivit, cu ocolire pentru grădină', result: 'bun', outcome: 'Protejezi boilerul și bateriile fără să uzi roșiile cu apă tratată. Dedurizatorul costă de obicei câteva mii de lei și cere sare.' },
          { text: 'Curăț boilerul de calcar în fiecare an', result: 'merge', outcome: 'La apă moderat dură poate fi suficient. La apă foarte dură, calcarul se depune repede și pe rezistență, și în baterii.' } ] },
      ],
      remember: [ 'Robinetul general trebuie să fie accesibil și cunoscut de toată casa.', 'Ordinea la intrare: filtru, reductor, eventual dedurizator, apoi distribuitor.', 'Cu distribuitor nu ai îmbinări ascunse și poți izola un singur consumator.' ],
      sources: [S.i9, S.reductor, S.presiune, S.dedurizator, S.foraj, S.foraj2, S.pompa],
    },
    {
      id: 'sanitare-alegerea-tevilor',
      title: 'Ce țeavă pui în perete pentru 50 de ani?',
      minutes: 9,
      goal: 'La final știi să alegi între PPR, PEX, multistrat, cupru și inox după îmbinare, temperatură și traseu.',
      steps: [
        { type: 'choice', question: 'Unde crezi că apar cele mai multe scurgeri la o instalație de apă?', options: [
          { text: 'La mijlocul țevii, unde materialul îmbătrânește', correct: false, why: 'Țeava nelovită și negeruită ține decenii. Când cedează la mijloc, de obicei a fost găurită sau a înghețat.' },
          { text: 'La îmbinări, unde lucrează omul', correct: true, why: 'Materialul se face în fabrică, îmbinarea pe șantier. De aceea întrebarea bună e „câte îmbinări ascund și cine le face”, nu doar „care țeavă e mai bună”.' },
          { text: 'La contor, din cauza presiunii', correct: false, why: 'Contorul e accesibil și sigilat, deci o picurare se vede repede. Periculoase sunt locurile pe care nu le vezi.' } ] },
        { type: 'text', title: 'Cele trei plastice', body: [
          '**PPR** e o țeavă rigidă care se topește și se lipește cu aparatul. Ieftină, bună la trasee drepte, dar se dilată la cald și depinde de mâna meseriașului.',
          '**PEX** e polietilenă reticulată, flexibilă, livrată în colac. **Multistratul** are o foiță de aluminiu între două plastice: se îndoaie, rămâne în formă și se dilată puțin. Se îmbină prin presare cu cleștele sistemului.' ],
          figure: { kind: 'layers', direction: 'horizontal', from: 'Exterior', to: 'Apă', layers: [
            { name: 'Strat exterior de polietilenă', mm: 0.8, texture: 'pvc' }, { name: 'Aluminiu', mm: 0.3, texture: 'metal', note: 'Oprește oxigenul și limitează dilatarea.' }, { name: 'Strat interior PEX', mm: 0.9, texture: 'pvc' }, { name: 'Apă, diametru interior', mm: 12, texture: 'water' } ] } },
        { type: 'text', title: 'Metalele', body: [
          '**Cuprul** rezistă la temperatură mare și la soare, ocupă puțin loc, dar costă de câteva ori mai mult și cere lipire sau presare. Nu îi place apa foarte acidă și nici legătura directă cu oțelul zincat.',
          '**Inoxul** presat e curat, tare și scump. În case are sens la vedere, în camera tehnică sau acolo unde apa e agresivă. Dacă îl folosești la apă de băut, sistemul trebuie declarat potrivit pentru asta.' ],
          figure: { kind: 'bars', title: 'Preț orientativ pe metru, fără fitinguri', unit: 'lei/m', best: 'low', rows: [ { label: 'PPR 20 mm', value: 4 }, { label: 'Multistrat 16 mm', value: 4.5 }, { label: 'PE-Xa 16 mm', value: 7 }, { label: 'Cupru 15 mm', value: 28 } ] } },
        { type: 'match', question: 'Potrivește țeava cu modul de îmbinare.', pairs: [
          { left: 'PPR', right: 'Lipire la cald' }, { left: 'Multistrat', right: 'Presare pe fiting' }, { left: 'PE-Xa', right: 'Lărgire și manșon' }, { left: 'Cupru', right: 'Lipire cu aliaj sau presare' } ],
          why: 'Nu amesteca țeava unui producător cu fitingul altuia fără acordul lor. Garanția e dată pentru sistem, iar forma cleștelui diferă.' },
        { type: 'estimate', question: 'Costul țevii pentru toată apa unei case e mic. Dacă țeava ar fi de 4,5 lei/m și ai folosi 150 m, cât ai plăti doar pe țeavă?', min: 100, max: 5000, step: 25, unit: 'lei', answer: 675, tolerance: 150,
          why: '150 ori 4,5 fac 675 lei. Fitingurile și manopera depășesc mult suma asta. Să economisești un leu pe metru la o țeavă îngropată sub gresie nu are sens.' },
        { type: 'choice', question: 'Trebuie să tragi apă pe sub șapă, 12 m până la baia de la etaj. Ce alegi?', options: [
          { text: 'PPR în bare de 4 m, lipite în pardoseală', correct: false, why: 'Merge tehnic, dar ai îngropa mai multe lipituri. Dacă una e supraîncălzită, se strangulează și scade debitul fără să vezi.' },
          { text: 'Cupru moale, direct în șapă, fără protecție', correct: false, why: 'Cimentul și umezeala pot ataca metalul, iar dilatarea nu are loc. Metalul îngropat cere manta și izolație.' },
          { text: 'Multistrat sau PEX dintr-o bucată, în tub de protecție', correct: true, why: 'Zero îmbinări sub șapă. Tubul izolează, lasă loc de dilatare și, la PEX, permite uneori schimbarea țevii fără spart.' } ] },
        { type: 'facts', title: 'Detalii care fac diferența', rows: [
          { label: 'Izolație pe apa caldă', value: 'obligatorie pe distribuție', note: 'O cere normativul I9, și la recirculare. Reduce pierderile și timpul de așteptare.' },
          { label: 'Izolație pe apa rece', value: 'tub subțire', note: 'Altfel, vara apare condens pe țeavă.' },
          { label: 'Barieră de oxigen', value: 'la încălzire', note: 'Fără ea, oxigenul trece prin plastic și ruginește piesele din oțel.' },
          { label: 'Soare', value: 'dușmanul plasticului', note: 'PPR și PEX nu se lasă la vedere în curte.' } ] },
        { type: 'order', question: 'Pune în ordine montajul apei într-o baie.', items: [ 'Poziția obiectelor pe perete și cote', 'Țevi trase în tuburi, fixate', 'Proba de presiune cu manometru', 'Poze cu traseele', 'Șapă și tencuială', 'Baterii și obiecte sanitare' ],
          why: 'Proba se face cât totul e la vedere. După șapă, aceeași picătură înseamnă pardoseală spartă, nu un fiting strâns.' },
        { type: 'scenario', situation: 'Meșterul e excelent la PPR și îți cere mai puțin. Proiectul prevede multistrat cu distribuitor.', question: 'Cum decizi?', options: [
          { text: 'Accept PPR la coloane drepte și la vedere, păstrez multistrat fără îmbinări în pardoseală', result: 'bun', outcome: 'Folosești priceperea lui unde materialul e potrivit și elimini riscul ascuns. Schimbarea o confirmă proiectantul.' },
          { text: 'Îl las să facă totul cum știe', result: 'merge', outcome: 'Un PPR lipit corect ține zeci de ani. Cere măcar probă de presiune cu proces-verbal și cât mai puține lipituri îngropate.' },
          { text: 'Îl pun să facă multistrat, cu clește împrumutat', result: 'gresit', outcome: 'O presare cu profil greșit poate ține la probă și ceda peste doi ani. Sistemul cere scula lui și o mână obișnuită cu ea.' } ] },
      ],
      remember: [ 'Scurgerile apar la îmbinări, deci îngroapă cât mai puține.', 'Pentru o casă obișnuită: multistrat sau PEX din distribuitor, PPR la coloane drepte.', 'Nicio țeavă nu se acoperă înainte de proba de presiune și de poze.' ],
      sources: [S.i9, S.tevi, S.teviPret, S.cupru],
    },
    {
      id: 'sanitare-scurgere-si-panta',
      title: 'De ce se înfundă o țeavă cu pantă prea mare?',
      minutes: 10,
      goal: 'La final știi să alegi diametrul și panta unei scurgeri, să explici sifonul și să recunoști lipsa ventilației.',
      steps: [
        { type: 'scenario', situation: 'Țeava de la WC are 4 m până la coloană. Meșterul spune: „O fac cu pantă mare, 15 cm pe metru, să curgă bine.”', question: 'Ce îi răspunzi?', options: [
          { text: 'Perfect, cu cât e mai înclinată, cu atât curge mai bine', result: 'gresit', outcome: 'Apa poate fugi înainte și lăsa solidele pe țeavă, iar în timp se face dop. În plus, cobori 60 cm pe 4 m, fără niciun câștig.' },
          { text: 'O pun aproape orizontală, să nu cobor tavanul', result: 'gresit', outcome: 'Apa abia se mișcă, grăsimea și hârtia se depun. E cealaltă cale spre aceeași înfundare.' },
          { text: 'Vreau cam 2 cm pe metru la țeava de 110', result: 'bun', outcome: 'Pe 4 m înseamnă 8 cm diferență. Apa are viteză destulă ca să care solidele, dar și adâncime destulă ca să le ridice.' } ] },
        { type: 'text', title: 'Apa trebuie să ducă și restul', body: [
          'Scurgerea lucrează fără pompă, doar cu gravitația. Apa trebuie să aibă două lucruri deodată: **viteză**, ca să împingă, și **adâncime**, ca să plutească solidele. Normativul I9 cere o viteză de cel puțin 0,7 m/s.',
          'Panta mică taie viteza. Panta mare taie adâncimea. Între ele e zona bună, și ea depinde de diametru. Minimul din I9 e 2,5 cm pe metru la 50 mm și 1,5 la 110 mm.' ],
          figure: { kind: 'bars', title: 'Panta normală după I9, în funcție de diametru', unit: 'cm/m', best: 'none', rows: [ { label: '50 mm (lavoar, duș)', value: 3.5 }, { label: '75 mm', value: 2.5 }, { label: '110 mm (WC, coloană)', value: 2 } ] } },
        { type: 'lab', title: 'Joacă-te cu panta', lab: 'scurgere', mission: 'Pornește de la pantă zero și crește încet. Găsește punctul în care solidele încep să plece, apoi continuă până rămân din nou în urmă. Notează intervalul bun și compară-l cu regula de 2 cm pe metru.' },
        { type: 'match', question: 'Ce diametru primește fiecare obiect?', pairs: [
          { left: 'Lavoar', right: '40-50 mm' }, { left: 'Duș sau mașină de spălat', right: '50 mm' }, { left: 'WC', right: '110 mm' }, { left: 'Coloana casei', right: '110 mm' } ],
          why: 'Diametrul crește spre ieșire și nu scade niciodată. O țeavă mai îngustă după una mai largă devine locul în care se oprește tot.' },
        { type: 'text', title: 'Sifonul: un dop de apă', body: [
          'Cotul de sub chiuvetă păstrează mereu câțiva centimetri de apă. Acea apă e dopul care oprește gazele din canalizare. Fără **sifon**, baia miroase, oricât ai curăța.',
          'Un sifon de pardoseală nefolosit se usucă în câteva săptămâni. De aceea miroase baia de oaspeți: toarnă o cană de apă și mirosul dispare.' ],
          figure: { kind: 'layers', direction: 'vertical', from: 'Pardoseala băii', to: 'Placa de beton', layers: [
            { name: 'Gresie și adeziv', mm: 15, texture: 'tile' }, { name: 'Hidroizolație', mm: 2, texture: 'membrane' }, { name: 'Șapă în pantă', mm: 50, texture: 'screed' }, { name: 'Zonă pentru sifon și țeava de 50', mm: 90, texture: 'pvc', note: 'Aici se pierde sau se câștigă dușul fără prag.' }, { name: 'Beton armat', mm: 150, texture: 'reinforced' } ] } },
        { type: 'choice', question: 'Când tragi apa la WC, chiuveta de alături gâlgâie și apoi miroase. Ce lipsește?', options: [
          { text: 'Aerisirea coloanei', correct: true, why: 'Apa care coboară trage aer după ea, ca un piston. Dacă nu îl ia de pe acoperiș, îl ia prin sifonul chiuvetei și îi fură dopul de apă.' },
          { text: 'Un sifon mai mare la chiuvetă', correct: false, why: 'Un sifon mai adânc rezistă puțin mai mult, dar coloana tot va trage aer de undeva. Tratezi semnul, nu cauza.' },
          { text: 'O pantă mai mare la chiuvetă', correct: false, why: 'Panta țevii de chiuvetă nu schimbă presiunea din coloană. Gâlgâitul e semn de lipsă de aer.' } ] },
        { type: 'text', title: 'Coloana urcă până peste acoperiș', body: [
          'Coloana de scurgere se prelungește în sus și iese prin învelitoare, cu cel puțin 50 cm. E **ventilația primară** și lasă aerul să intre când apa coboară. Un aerator cu membrană se admite doar în cazuri justificate și în loc accesibil.',
          'La piciorul coloanei folosești două coturi de 45 de grade, nu unul de 90. Lângă el lași o **piesă de curățire**, accesibilă. I9 cere și coloane separate pentru bucătărie și pentru băi.' ] },
        { type: 'estimate', question: 'Țeava de 110 mm are 6 m până la căminul din curte. Cu câți centimetri coboară, la 2%?', min: 0, max: 60, step: 1, unit: 'cm', answer: 12, tolerance: 1,
          why: 'Două procente înseamnă 2 cm la fiecare metru, deci 12 cm. De aici vine cota căminului și a fundației, așa că se calculează înainte de săpătură.' },
        { type: 'scenario', situation: 'Vrei să muți WC-ul în partea opusă a băii, la 5 m de coloană. Sub gresie ai doar 8 cm până la placă.', question: 'Ce alegi?', options: [
          { text: 'Pun o țeavă de 75 mm, încape', result: 'gresit', outcome: 'WC-ul cere 110 mm, sau ce prevede proiectul pentru modelul ales. Îngustat, se va înfunda la prima hârtie mai groasă.' },
          { text: 'Las WC-ul lângă coloană și mut lavoarul', result: 'bun', outcome: 'Lavoarul are țeavă subțire și se mută ușor. WC-ul lângă coloană e regula de aur a unei băi ieftine și liniștite.' },
          { text: 'Trec țeava pe sub placă, în tavanul de jos', result: 'merge', outcome: 'Tehnic se poate, cu goluri aprobate de structurist și tavan fals. Se aude apa în camera de jos, deci ai nevoie de țeavă fonoabsorbantă.' } ] },
      ],
      remember: [ 'Pantă: circa 2 cm pe metru la 110 mm, circa 3-3,5 cm la 50 mm.', 'Sifonul ține mirosul afară, iar aerisirea ține apa în sifon.', 'WC-ul stă aproape de coloană, restul se poate muta.' ],
      sources: [S.i9, S.canal],
    },
    {
      id: 'sanitare-apa-calda-si-ape-uzate',
      title: 'Cum faci apă caldă și unde trimiți apa murdară?',
      minutes: 11,
      goal: 'La final știi să alegi sursa de apă caldă, soluția pentru ape uzate și să ceri probele corecte înainte de a închide pereții.',
      steps: [
        { type: 'estimate', question: 'Un duș consumă 9 litri pe minut. Ce putere îi trebuie unui aparat instant ca să încălzească apa de la 10 la 40 °C?', min: 1, max: 30, step: 1, unit: 'kW', answer: 19, tolerance: 3,
          why: 'Apa cere multă energie: cam 19 kW cât timp curge. De asta o centrală pe gaz face apă caldă instant ușor, iar un aparat electric mic de 3,5 kW dă doar un firicel.' },
        { type: 'text', title: 'Rezervor sau instant', body: [
          '**Boilerul** încălzește încet și păstrează. Are nevoie de 2-3 kW, dar pierde puțină căldură zi și noapte. **Instantul** încălzește doar cât curge, însă cere putere mare: gaz sau curent trifazat.',
          '**Boilerul termodinamic** e un boiler cu o mică pompă de căldură deasupra. Ia căldură din aer și consumă cam de trei ori mai puțin curent decât rezistența. La 4 persoane și fără gaz, e alegerea noastră.' ],
          figure: { kind: 'bars', title: 'Curent pe an pentru apa caldă a 4 persoane (estimare)', unit: 'kWh', best: 'low', rows: [ { label: 'Boiler electric clasic', value: 2400 }, { label: 'Boiler termodinamic', value: 800 } ] } },
        { type: 'choice', question: 'La ce temperatură ții apa în boiler?', options: [
          { text: '40 °C, ca să economisesc și să nu se ardă nimeni', correct: false, why: 'Între 20 și 45 °C se înmulțește Legionella, o bacterie care ajunge în plămâni prin aburii dușului. Economia nu merită riscul.' },
          { text: '80 °C, ca să fiu în siguranță', correct: false, why: 'Omoară bacteriile, dar arde pielea aproape instantaneu, depune calcar repede și crește pierderile. I9 nu admite apă de consum peste 60 °C.' },
          { text: 'În jur de 60 °C, cu amestec la ieșire', correct: true, why: 'I9 cere 55-60 °C în țevile de distribuție, contra Legionella. Dar la 60 °C pielea se arde într-o secundă, așa că în baie temperatura se limitează la 50 °C sau mai puțin. Pui ventil de amestec ori baterie termostatică, mai ales dacă ai copii.' } ] },
        { type: 'text', title: 'De ce aștepți apa caldă', body: [
          'Între boiler și baie stă apă răcită în țeavă. Pe 15 m de țeavă de 20 mm sunt cam 3 litri, pe care îi dai la canal de fiecare dată.',
          '**Recircularea** e o a treia țeavă, cu o pompă mică, prin care apa caldă se învârte. E confortabilă, iar I9 o cere când traseul trece de 30 m, dar pierde căldură continuu. Pune-o pe temporizator sau pe buton și izolează bine țevile. Mai bun e un proiect cu băile aproape de boiler.' ] },
        { type: 'match', question: 'Potrivește casa cu soluția pentru ape uzate.', pairs: [
          { left: 'Stradă cu canalizare', right: 'Racord, de regulă obligatoriu' }, { left: 'Lot mare, sol care absoarbe', right: 'Fosă cu mai multe camere și drenaj' }, { left: 'Lot mic sau sol argilos', right: 'Stație de epurare, cu aviz de evacuare' }, { left: 'Casă de weekend', right: 'Bazin etanș, vidanjat' } ],
          why: 'Alegerea depinde de sol, lot și cât de des stai acolo. Stația de epurare are nevoie de curent și de folosire constantă, pentru că bacteriile din ea mor de foame.' },
        { type: 'facts', title: 'Fosă și stație, pe scurt', rows: [
          { label: 'Distanță', value: 'minimum 10 m', note: 'Față de cea mai apropiată locuință, după Ordinul 119/2014. Confirmă la primărie, inclusiv distanța față de gard.' },
          { label: 'Puț de băut', value: '20-50 m de fosă', note: 'I9 cere 20 m dacă fosa e în aval și 50 m dacă e în amonte. Alte norme citează 10 m, dar aici mergi pe distanța mai mare.' },
          { label: 'Fosă ecologică montată', value: 'estimare, 7.000-16.000 lei', note: 'Pentru 4-5 persoane, cu săpătură și drenaj. Doar rezervorul de 2.000 de litri costă 2.200-3.050 lei în magazin. Cere ofertă.' },
          { label: 'Stație de epurare', value: 'circa 8.000-15.000 lei echipamentul', note: 'Orientativ, pentru 4-6 persoane, fără montaj. Consumă curent tot anul.' } ] },
        { type: 'text', title: 'Apa de ploaie are drumul ei', body: [
          'Ploaia de pe acoperiș nu se amestecă cu scurgerea din baie. La o ploaie serioasă, 100 m² de acoperiș adună 2.000 de litri din 20 mm de precipitații. Fosa s-ar umple și s-ar revărsa.',
          'Trimite-o la rezervor pentru grădină, la infiltrare departe de fundație sau la rețeaua pluvială. Nu în curtea vecinului și nu lângă zidul tău, unde ar uda exact pământul de care se sprijină casa.' ],
          figure: { kind: 'sequence', steps: [ { title: 'Jgheab și burlan', detail: 'Adună apa de pe acoperiș.' }, { title: 'Filtru de frunze', detail: 'Oprește resturile înainte de rezervor.' }, { title: 'Rezervor', detail: 'Apă pentru grădină și spălat curtea.' }, { title: 'Preaplin spre infiltrare', detail: 'La câțiva metri de fundație, după tipul de sol.' } ] } },
        { type: 'order', question: 'Pune în ordine verificările înainte să închizi pereții.', items: [ 'Capete închise și instalație umplută cu apă', 'Aerisirea țevilor', 'Presiune ridicată la valoarea din proiect', 'Așteptare și citirea manometrului', 'Verificarea fiecărei îmbinări', 'Proces-verbal și poze' ],
          why: 'Aerul comprimat ascuns falsifică citirea, deci se scoate întâi. I9 cere proba la 1,5 ori presiunea de lucru, dar cel puțin 6 bar, minimum 20 de minute, fără scădere. Valoarea exactă o dau proiectul și producătorul țevii.' },
        { type: 'scenario', situation: 'Vineri seara, manometrul arată o scădere de la 9 la 8,4 bar într-o oră. Luni vine șapa.', question: 'Ce faci?', options: [
          { text: 'Las șapa să vină, scăderea e mică', result: 'gresit', outcome: 'O picurare lentă sub șapă nu se vede luni, ci peste un an, când se umflă parchetul. Reparația costă de zeci de ori mai mult.' },
          { text: 'Aduc din nou la presiune, verific îmbinările și repet până rămâne stabilă', result: 'bun', outcome: 'La țevile din plastic o mică scădere la început e normală, pentru că se întind. A doua probă trebuie să stea nemișcată, altfel ai o scurgere.' },
          { text: 'Amân șapa cu o săptămână și văd', result: 'merge', outcome: 'E mai bine decât să acoperi o problemă, dar doar timpul nu îți spune nimic. Trebuie refăcută proba și căutată cauza.' } ] },
      ],
      remember: [ 'Apa caldă se stochează la circa 60 °C și se amestecă înainte de piele, pentru că la 60 °C arde într-o secundă.', 'Apa de ploaie nu intră niciodată în fosă sau în canalizarea menajeră.', 'Fără probă de presiune notată și pozată, nu se toarnă șapa.' ],
      sources: [S.i9, S.legionella, S.ord119, S.recirc, S.boiler, S.apaCalda, S.fosaPret, S.fosaRezervor, S.statie, S.racord],
    },
  ],
  glossary: [
    { term: 'Branșament', def: 'Legătura dintre rețeaua publică de apă și casa ta, până la contor.' },
    { term: 'Racord', def: 'Legătura casei la rețeaua publică de canalizare.' },
    { term: 'Coloană', def: 'Țeava verticală care adună scurgerile de la mai multe obiecte sau etaje.' },
    { term: 'Sifon', def: 'Cot care păstrează apă și oprește mirosurile din canalizare.' },
    { term: 'Distribuitor', def: 'Piesa din care pleacă țevi separate, cu robinet, spre fiecare consumator.' },
    { term: 'Cămin', def: 'Groapă cu capac din care verifici și cureți canalizarea sau contorul.' },
    { term: 'Teu', def: 'Fiting în formă de T, care ramifică o țeavă.' },
    { term: 'Clapetă de sens', def: 'Piesă care lasă apa să curgă într-o singură direcție.' },
    { term: 'Vas de expansiune', def: 'Recipient cu membrană care preia dilatarea apei sau pornirile dese ale pompei.' },
    { term: 'Grup de siguranță', def: 'Supapă și clapetă la boiler: lasă apa în plus să iasă când presiunea crește.' },
    { term: 'ACM', def: 'Apă caldă menajeră, cea de la robinet, nu cea din calorifere.' },
    { term: 'Vidanjare', def: 'Golirea fosei cu autocisterna, de către o firmă autorizată.' },
  ],
}
export default m
