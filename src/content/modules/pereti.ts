import type { Module } from '../types.ts'

const m: Module = {
  id: 'pereti',
  title: 'Pereții',
  summary: 'Ce fel de pereți are o casă, din ce îi faci, cum se zidesc și de ce un perete exterior bun e un sistem de straturi.',
  layer: 'pereti',
  lessons: [
    {
      id: 'pereti-trei-feluri',
      title: 'Ce fel de perete ai în față?',
      minutes: 8,
      goal: 'La final știi să deosebești pereții portanți, de închidere și de compartimentare și să spui ce îi ceri fiecăruia.',
      steps: [
        {
          type: 'choice',
          question: 'Bați cu pumnul într-un perete și sună a gol. Ce poți spune sigur despre el?',
          options: [
            { text: 'Că nu e portant', correct: false, why: 'La o casă din lemn, și pereții portanți sună a gol. Sunetul îți spune cum e făcut, nu ce rol are.' },
            { text: 'Că are un spațiu gol sau un strat ușor în spatele feței', correct: true, why: 'Poate fi gips-carton, poate fi o placare peste zid. Rolul îl afli din planul de structură.' },
            { text: 'Că e făcut prost', correct: false, why: 'Un perete ușor corect executat sună a gol și izolează foarte bine.' },
          ],
        },
        {
          type: 'text',
          title: 'Trei roluri, trei cerințe',
          body: [
            '**Peretele portant** duce greutate și lucrează la cutremur. **Peretele de închidere** desparte casa de exterior: ține căldura, ploaia și zgomotul. **Peretele de compartimentare** împarte camerele.',
            'Un perete poate avea două roluri deodată. La o casă din zidărie, peretele exterior e de obicei și portant, și de închidere. De aceea i se cer cele mai multe.',
          ],
          figure: {
            kind: 'layers', direction: 'horizontal', from: 'Exterior', to: 'Interior',
            layers: [
              { name: 'Tencuială exterioară', mm: 6, texture: 'plaster', note: 'Închidere: oprește ploaia.' },
              { name: 'Izolație', mm: 150, texture: 'eps', note: 'Închidere: ține căldura.' },
              { name: 'Cărămidă cu goluri', mm: 250, texture: 'hollowbrick', note: 'Portant: duce greutatea.' },
              { name: 'Tencuială interioară', mm: 15, texture: 'plaster', note: 'Închidere: oprește aerul.' },
            ],
          },
        },
        {
          type: 'match',
          question: 'Ce îi ceri în primul rând?',
          pairs: [
            { left: 'Perete portant interior', right: 'Rezistență și continuitate între etaje' },
            { left: 'Perete exterior', right: 'Izolare, etanșare, protecție la ploaie' },
            { left: 'Perete între dormitoare', right: 'Izolare fonică' },
            { left: 'Perete de baie', right: 'Rezistență la umezeală și loc pentru țevi' },
          ],
          why: 'Dacă știi ce ceri, materialul se alege aproape singur. Greșeala obișnuită e să faci toți pereții la fel, doar pentru că a rămas cărămidă.',
        },
        {
          type: 'house',
          title: 'Citește pereții casei',
          layer: 'pereti',
          body: [
            'Rotește casa și compară grosimile. Pereții groși de pe contur și cei din mijloc, pe care se sprijină planșeul, sunt probabil portanți.',
            'Caută apoi un perete subțire care nu continuă la etaj. Acela doar împarte spațiul.',
          ],
        },
        {
          type: 'text',
          title: 'Între camere, sunetul e judecătorul',
          body: [
            'Sunetul trece greu prin pereți **grei** sau prin pereți **din două fețe separate**, cu vată la mijloc. Un zid subțire și ușor, tencuit, e slab la amândouă.',
            'Un perete din gips-carton cu două plăci pe fiecare parte și vată poate izola mai bine decât unul din BCA de 10 cm. Condiția: fără prize spate în spate și cu bandă elastică sub profile.',
          ],
          figure: {
            kind: 'layers', direction: 'horizontal', from: 'Dormitor 1', to: 'Dormitor 2',
            layers: [
              { name: 'Două plăci de gips-carton', mm: 25, texture: 'gypsum' },
              { name: 'Vată minerală între profile', mm: 75, texture: 'mineralwool', note: 'Umple cavitatea și stinge sunetul.' },
              { name: 'Două plăci de gips-carton', mm: 25, texture: 'gypsum' },
            ],
          },
        },
        {
          type: 'estimate',
          question: 'Un perete exterior tencuit din cărămidă cu goluri de 25 cm. Cam câte kilograme cântărește un metru pătrat, cu mortar și tencuială?',
          min: 50, max: 600, step: 10, unit: 'kg/mp', answer: 270, tolerance: 60,
          why: 'Intră cam 11 blocuri de 18 kg, adică vreo 200 kg, plus mortar și tencuială. Un perete de 4 x 2,7 m trece de 2,5 tone. De aceea un zid nu se pune la întâmplare pe o placă, chiar dacă „e doar de compartimentare”.',
        },
        {
          type: 'choice',
          question: 'Vrei să muți peretele dintre două camere de la etaj cu un metru. Era din cărămidă, neportant. Ce variantă e cea mai sensibilă?',
          options: [
            { text: 'Gips-carton pe profile, cu acordul inginerului', correct: true, why: 'Cântărește de câteva ori mai puțin și e mai ușor de acceptat pe placă. Inginerul confirmă și că peretele vechi chiar era neportant.' },
            { text: 'Tot cărămidă, fiindcă placa a ținut-o și înainte', correct: false, why: 'A ținut-o în altă poziție. La un metru mai încolo, placa poate avea altă armătură.' },
            { text: 'Un dulap mare în loc de perete', correct: false, why: 'Desparte vizual, dar sunetul trece pe sus și pe lângă. Poate fi o soluție temporară.' },
          ],
        },
        {
          type: 'facts',
          title: 'Grosimi uzuale, fără finisaj',
          rows: [
            { label: 'Portant din zidărie', value: '25-30 cm', note: 'Valoarea exactă o stabilește proiectul de structură.' },
            { label: 'Compartimentare din zidărie', value: '10-15 cm' },
            { label: 'Compartimentare din gips-carton', value: '10-15 cm', note: 'Mai gros dacă ascunde rezervorul WC sau scurgeri.' },
            { label: 'Perete exterior izolat', value: '35-50 cm în total', note: 'De aici vin pervazurile adânci ale caselor noi.' },
          ],
        },
        {
          type: 'scenario',
          situation: 'Alegi pereții pentru o casă de zidărie: dormitor lângă baie, birou lângă living. Bugetul nu ajunge pentru tot ce e mai bun.',
          question: 'Unde pui banii?',
          options: [
            { text: 'La fel peste tot, ca să fie simplu', result: 'merge', outcome: 'Simplu de executat, dar plătești izolare fonică la cămară și o pierzi la dormitor.' },
            { text: 'Subțiri peste tot, ca să câștig suprafață', result: 'gresit', outcome: 'Câștigi câțiva centimetri pe cameră și auzi fiecare apă trasă la baie.' },
            { text: 'Pereți grei sau dubli la dormitor și birou, simpli în rest', result: 'bun', outcome: 'Liniștea contează unde dormi și lucrezi. O decizie luată pe plan nu costă aproape nimic, iar după mutare costă o cameră întreagă.' },
          ],
        },
      ],
      remember: [
        'Întâi rolul peretelui, apoi materialul.',
        'Pereții grei sau cei dubli cu vată opresc sunetul. Cei subțiri și ușori, nu.',
        'Orice perete nou pe o placă existentă înseamnă greutate. Întreabă inginerul.',
      ],
      sources: [
        { title: 'Fișă tehnică Porotherm 25 Robust', url: 'https://media.hornbach.ro/hb/technicaldatasheet/as.47328331.pdf' },
        { title: 'Izolare fonică: reducerea zgomotului (Hornbach)', url: 'https://www.hornbach.ro/proiecte/izolare-fonica-ce-trebuie-sa-faceti-pentru-reducerea-zgomotului/' },
        { title: 'Soluții acustice testate în laborator (Rockwool)', url: 'https://www.rockwool.com/syssiteassets/rw-ro/materiale-rockwool/brouri/teste-acustice_solutii-testate-in-laborator.pdf' },
      ],
    },
    {
      id: 'pereti-caramida-bca-lemn',
      title: 'De ce cărămidă și nu BCA sau lemn?',
      minutes: 10,
      goal: 'La final știi să alegi materialul pereților după zonă, echipă și izolație, nu după reclame.',
      steps: [
        {
          type: 'estimate',
          question: 'Un bloc BCA de 60 x 25 cm, gros de 25 cm, costă în magazin aproape 19 lei. Cam cât iese materialul pentru un metru pătrat de perete?',
          min: 50, max: 300, step: 5, unit: 'lei/mp', answer: 125, tolerance: 25,
          why: 'Un bloc acoperă 0,15 mp, deci intră 6,7 blocuri, adică vreo 125 de lei. La cărămida cu goluri de 25 cm, 11 bucăți la 12-16 lei dau cam 130-175 de lei. Diferența există, dar nu ea decide costul casei.',
        },
        {
          type: 'text',
          title: 'Cărămida cu goluri',
          body: [
            'E argilă arsă, cu canale verticale care rețin aer. Rezistă bine la apăsare: blocurile robuste ajung la **10 N/mm²**. Nu putrezește și nu o deranjează o ploaie pe șantier.',
            'E casantă: se sparge la șanțuri și la dibluri obișnuite. Singură, la 25 cm, nu izolează destul pentru o casă nouă.',
          ],
        },
        {
          type: 'text',
          title: 'BCA-ul',
          body: [
            'E beton spumat, plin de bule. Se taie cu ferăstrăul, iese drept și izolează de vreo două ori mai bine decât cărămida la aceeași grosime.',
            'Prețul bulelor: rezistență mai mică, de obicei **2,5-3 N/mm²** la blocurile obișnuite, și suge multă apă. În zone seismice puternice, inginerul te poate limita la înălțime sau îți cere alt bloc.',
          ],
          figure: {
            kind: 'bars', title: 'Pierderea de căldură a peretelui simplu, calcul fără punți termice', unit: 'W/m²K', best: 'low',
            rows: [
              { label: 'Cărămidă cu goluri, 25 cm', value: 0.71 },
              { label: 'BCA, 25 cm', value: 0.39 },
              { label: 'BCA, 35 cm', value: 0.28 },
              { label: 'Cărămidă 25 + 15 cm polistiren', value: 0.19 },
            ],
          },
        },
        {
          type: 'choice',
          question: 'Ce arată graficul despre „casa caldă din BCA, fără izolație”?',
          options: [
            { text: 'La 25 cm e suficient, că izolează mai bine decât cărămida', correct: false, why: 'Mai bine decât cărămida nu înseamnă destul. O casă nouă țintește în jur de 0,20 sau mai jos.' },
            { text: 'Izolația exterioară contează mai mult decât blocul ales', correct: true, why: 'Cu 15 cm de polistiren, cărămida trece mult înaintea BCA-ului gros. În plus, izolația acoperă și centurile din beton, care altfel rămân reci.' },
            { text: 'Trebuie zid cât mai gros, din orice material', correct: false, why: 'Grosimea ajută puțin la materialele care conduc bine. Un centimetru de izolație face cât mai mulți centimetri de zid.' },
          ],
        },
        {
          type: 'text',
          title: 'Lemnul și casele prefabricate',
          body: [
            'La panourile din lemn, izolația stă în grosimea peretelui, deci la aceeași valoare termică peretele e mai subțire. Casa se încălzește repede și se răcește repede, pentru că are puțină masă.',
            '**Prefabricat** spune unde se face casa, nu din ce. Există panouri din lemn, din beton sau module întregi. Câștigi precizie și timp pe șantier, dar pierzi libertatea de a te răzgândi: deciziile se iau înainte de fabrică.',
          ],
          figure: {
            kind: 'layers', direction: 'horizontal', from: 'Exterior', to: 'Interior',
            layers: [
              { name: 'Tencuială', mm: 8, texture: 'plaster' },
              { name: 'Izolație continuă', mm: 60, texture: 'mineralwool' },
              { name: 'Placă OSB', mm: 15, texture: 'osb' },
              { name: 'Montanți cu vată', mm: 160, texture: 'mineralwool', note: 'Lemnul ocupă cam o zecime din suprafață.' },
              { name: 'Barieră de vapori', mm: 1, texture: 'membrane' },
              { name: 'Gips-carton', mm: 13, texture: 'gypsum', note: 'Tot peretele are sub 26 cm.' },
            ],
          },
        },
        {
          type: 'match',
          question: 'Cui i se potrivește?',
          pairs: [
            { left: 'Zonă seismică mare, casă P+1', right: 'Cărămidă robustă, confinată' },
            { left: 'Casă parter, zonă liniștită', right: 'BCA, dacă îl acceptă proiectul' },
            { left: 'Te muți în câteva luni', right: 'Panouri din lemn' },
            { left: 'Compartimentări ușoare', right: 'BCA subțire sau gips-carton' },
          ],
          why: 'Niciun material nu câștigă peste tot. Pentru o casă obișnuită din sudul sau estul țării, cărămida cu izolație exterioară e punctul de plecare cel mai sigur.',
        },
        {
          type: 'choice',
          question: 'Auzi des că „peretele trebuie să respire”. Ce e adevărat?',
          options: [
            { text: 'Aerul proaspăt intră prin zid, deci polistirenul sufocă casa', correct: false, why: 'Printr-un zid tencuit nu trece aer în cantități utile. Aerul curat vine din ferestre sau ventilație.' },
            { text: 'BCA-ul nu are nevoie de tencuială, ca să respire', correct: false, why: 'Fără tencuială, vântul trece prin rosturi, iar ploaia intră în bloc.' },
            { text: 'Straturile trebuie așezate astfel încât vaporii să nu se strângă în perete', correct: true, why: 'Contează ordinea și cât vapor lasă fiecare să treacă. Umezeala din casă se scoate prin ventilare, nu prin pereți.' },
          ],
        },
        {
          type: 'facts',
          title: 'Prețuri de magazin, 2026',
          rows: [
            { label: 'Cărămidă cu goluri', value: 'circa 520-670 lei/mc', note: 'Cu TVA, fără mortar și transport. Diferă mult de la un magazin la altul.' },
            { label: 'BCA', value: 'circa 500-670 lei/mc', note: 'Marca și densitatea fac diferența.' },
            { label: 'Manoperă „la roșu”', value: 'circa 750-1.200 lei/mp construit', note: 'Estimări de presă, 2025-2026. Unele ajung și la dublu. Manopera cântărește mai mult decât blocul.' },
          ],
        },
        {
          type: 'scenario',
          situation: 'Construiești P+1 lângă Buzău. Un vecin își face casa din BCA „fiindcă e mai caldă și mai ieftină”. Proiectul tău spune cărămidă robustă de 30 cm.',
          question: 'Ce faci?',
          options: [
            { text: 'Rămân pe cărămidă și investesc în izolația exterioară', result: 'bun', outcome: 'Zidul duce greutatea, izolația ține căldura. Fiecare strat face ce știe mai bine.' },
            { text: 'Trec pe BCA, economisesc la material', result: 'gresit', outcome: 'E o zonă apropiată de Vrancea, iar rezistența blocului intră în calculul structurii. Schimbarea fără recalcul îți anulează proiectul.' },
            { text: 'Îl întreb pe inginer dacă BCA-ul ar trece calculul', result: 'merge', outcome: 'Întrebare corectă, dar e posibil să ceară pereți mai groși sau mai mulți. Atunci economia dispare.' },
          ],
        },
      ],
      remember: [
        'Cărămidă pentru rezistență, BCA pentru lucru ușor, lemn pentru viteză.',
        'Izolația exterioară schimbă mai mult decât alegerea blocului.',
        'Blocul din proiect nu se înlocuiește fără recalcul.',
      ],
      sources: [
        { title: 'Fișă tehnică Porotherm 25 Robust', url: 'https://media.hornbach.ro/hb/technicaldatasheet/as.47328331.pdf' },
        { title: 'Cărămidă Porotherm 25 Robust, preț', url: 'https://www.hornbach.ro/p/caramida-porotherm-25-robust-375x250x238mm/8608745/' },
        { title: 'BCA Macon 2,5, preț', url: 'https://www.hornbach.ro/p/bca-macon-2-5-600x250x250-mm/10545876/' },
        { title: 'Declarație de performanță BCA Macon 2,5', url: 'https://maxbau.ro/cs-content/cs-docs/Dop%20Bca%20Macon%202.5.Pdf-9859-.pdf' },
        { title: 'Tipuri de case prefabricate în 2026', url: 'https://www.idealista.com/ro/news/node/861353' },
        { title: 'Casă la roșu de 110 mp, calculul unui constructor, 2026', url: 'https://playtech.ro/2026/cat-costa-o-casa-la-rosu-de-110-mp-utili-in-2026-un-constructor-a-pus-pe-hartie-toate-cheltuielile/' },
        { title: 'Cât te costă să ridici o casă de 100 mp în 2026', url: 'https://www.gandul.ro/actualitate/cat-te-costa-sa-ridici-o-casa-de-100-mp-in-2026-anul-acesta-a-adus-o-schimbare-majora-pe-piata-materialelor-de-constructii-20780568' },
      ],
    },
    {
      id: 'pereti-cum-se-zideste',
      title: 'Cum se ridică un zid drept?',
      minutes: 10,
      goal: 'La final știi să verifici primul rând, rosturile, țeserea și buiandrugii fără să pui mâna pe mistrie.',
      steps: [
        {
          type: 'scenario',
          situation: 'Fundația are o diferență de nivel de 3 cm între două colțuri. Echipa vrea să înceapă zidăria azi.',
          question: 'Unde se corectează?',
          options: [
            { text: 'Pe parcurs, din rosturile fiecărui rând', result: 'gresit', outcome: 'Fiecare rând iese puțin strâmb, iar rosturile groase slăbesc zidul. La ferestre și la centură diferența tot apare.' },
            { text: 'La final, din tencuială', result: 'gresit', outcome: 'Tencuiala nu repară un nivel greșit. Plătești mortar în plus, iar ferestrele rămân la înălțimi diferite.' },
            { text: 'La primul rând, pe un pat de mortar reglat cu nivela laser', result: 'bun', outcome: 'Pornești din punctul cel mai înalt și aduci restul la aceeași cotă. După un prim rând perfect, celelalte merg aproape singure.' },
          ],
        },
        {
          type: 'text',
          title: 'Primul rând hotărăște tot',
          body: [
            'Sub primul rând stă **stratul hidroizolant**, care oprește umezeala din fundație. Peste el vine mortar de ciment, chiar dacă restul zidului se lipește cu adeziv subțire sau spumă.',
            'Se pornește de la colțuri. Se întinde sfoara între ele și se verifică fiecare bloc pe lungime, pe lățime și pe diagonală.',
          ],
          figure: {
            kind: 'layers', direction: 'vertical', from: 'Rândul 2', to: 'Fundație',
            layers: [
              { name: 'Bloc din rândul 1', mm: 238, texture: 'hollowbrick' },
              { name: 'Mortar de egalizare', mm: 20, texture: 'screed', note: 'Aici se corectează diferențele.' },
              { name: 'Hidroizolație orizontală', mm: 4, texture: 'membrane', note: 'Cu suprapuneri, fără rupturi.' },
              { name: 'Centura fundației', mm: 250, texture: 'reinforced' },
            ],
          },
        },
        {
          type: 'choice',
          question: 'De ce nu se pun rosturile verticale unul deasupra altuia?',
          options: [
            { text: 'Pentru că zidul s-ar purta ca niște coloane separate', correct: true, why: 'Decalarea se numește **țesere**. Fiecare bloc stă pe două dedesubt și împarte greutatea. Decalajul uzual e de o jumătate de bloc, niciodată sub un sfert.' },
            { text: 'Ca să se consume mai puțin mortar', correct: false, why: 'Consumul e aproape același. Contează cum se leagă blocurile între ele.' },
            { text: 'Pentru că altfel s-ar vedea prin tencuială', correct: false, why: 'Uneori se văd, dar e efectul, nu motivul.' },
          ],
        },
        {
          type: 'text',
          title: 'Rosturi: groase, subțiri, cu spumă',
          body: [
            'Cărămida clasică se așază pe mortar gros, în jur de 1,2 cm. BCA-ul și cărămizile rectificate merg cu adeziv în strat de **1-3 mm**. Cu cât rostul e mai subțire, cu atât trece mai puțină căldură prin el.',
            'Rostul subțire nu iartă un prim rând strâmb: nu ai din ce corecta. Spuma poliuretanică e rapidă, dar nu merge la orice zid: Wienerberger, de exemplu, nu o admite la blocurile sale rectificate pentru pereți structurali. Decid fișa blocului și proiectul.',
          ],
        },
        {
          type: 'order',
          question: 'Ridici un nivel din zidărie confinată. Care e ordinea?',
          items: [
            'Hidroizolația orizontală pe fundație',
            'Primul rând, pornit de la colțuri',
            'Rândurile următoare, țesute, cu legături spre stâlpișori',
            'Buiandrugii peste uși și ferestre',
            'Turnarea stâlpișorilor',
            'Centura și placa',
          ],
          why: 'Stâlpișorii se toarnă după zid, ca betonul să se prindă de blocuri și de barele din rosturi. Dacă s-ar turna întâi, zidul ar sta doar lipit de ei.',
        },
        {
          type: 'text',
          title: 'Buiandrugul: grinda de peste gol',
          body: [
            'Peste ușă nu mai ai zid dedesubt. **Buiandrugul** ia greutatea de deasupra și o duce în lateral, pe marginile golului. Poate fi prefabricat, ceramic, din BCA armat sau turnat pe loc.',
            'Are nevoie de **rezemare** suficientă pe ambele părți. La un model ceramic de 12 x 6,5 cm, fișa cere 25 cm la fiecare capăt în pereții structurali. Cei prefabricați subțiri se sprijină provizoriu până se întărește zidul sau betonul de deasupra.',
          ],
          figure: {
            kind: 'sequence',
            steps: [
              { title: 'Verifici golul', detail: 'Lățime, înălțime și cota buiandrugului.' },
              { title: 'Pregătești reazemul', detail: 'Blocuri întregi sub capete, nu bucăți.' },
              { title: 'Așezi pe mortar', detail: 'La nivel, cu partea corectă în sus.' },
              { title: 'Pui sprijinirea', detail: 'Rămâne până la întărire, nu până a doua zi.' },
            ],
          },
        },
        {
          type: 'match',
          question: 'Ce arată defectul?',
          pairs: [
            { left: 'Rost vertical continuu', right: 'Țesere greșită' },
            { left: 'Bucăți mici sub buiandrug', right: 'Reazem slab, risc de fisură' },
            { left: 'Zid ud, neacoperit iarna', right: 'Apa îngheață în blocuri' },
            { left: 'Lumină printre blocuri', right: 'Rosturi neumplute, zid neetanș' },
          ],
          why: 'Toate se văd cu ochiul liber înainte de tencuire. O plimbare de zece minute pe șantier, seara, prinde majoritatea problemelor.',
        },
        {
          type: 'facts',
          title: 'Ce poți verifica și tu',
          rows: [
            { label: 'Nivelul primului rând', value: 'nivelă laser', note: 'Fă o poză cu ruleta la fiecare colț.' },
            { label: 'Verticala', value: 'dreptar de 2 m și nivelă', note: 'Reper: cel mult 3 mm abatere pe metru la zidurile portante.' },
            { label: 'Diagonalele', value: 'egale la o cameră dreptunghiulară', note: 'Măsori din colț în colț, pe ambele direcții.' },
            { label: 'Temperatura', value: 'peste 5 °C', note: 'Sub acest prag, mortarele și adezivii obișnuiți nu se întăresc cum trebuie.' },
          ],
        },
        {
          type: 'estimate',
          question: 'O cameră măsoară 4 m pe 3 m. Cât trebuie să fie diagonala dacă toate colțurile sunt drepte?',
          min: 4, max: 6, step: 0.05, unit: 'm', answer: 5, tolerance: 0.05,
          why: 'Triunghiul 3-4-5 e cel mai vechi truc de pe șantier. Dacă o diagonală are 5,05 m și cealaltă 4,95 m, camera e un romb și vei tăia fiecare rând de gresie.',
        },
        {
          type: 'scenario',
          situation: 'Vineri seara, zidul e la jumătate. Anunță ploaie tot weekendul, iar cărămizile sunt cu golurile în sus.',
          question: 'Ce ceri echipei?',
          options: [
            { text: 'Nimic, cărămida e obișnuită cu apa', result: 'gresit', outcome: 'Golurile se umplu ca niște pahare. Apa rămâne în zid luni întregi și iese mai târziu ca pete sau săruri albe.' },
            { text: 'Să acopere capul zidurilor cu folie, prinsă bine', result: 'bun', outcome: 'Câteva minute de muncă scutesc luni de uscare. Lași laturile libere, ca zidul să se aerisească.' },
            { text: 'Să învelească tot zidul în folie', result: 'merge', outcome: 'Partea de sus e protejată, dar umezeala rămâne prinsă dedesubt. Desfă laturile imediat ce se oprește ploaia.' },
          ],
        },
      ],
      remember: [
        'Primul rând corectează fundația. După el nu mai ai unde corecta.',
        'Rosturile verticale se decalează, iar blocurile de sub buiandrug sunt întregi.',
        'Zidul neterminat se acoperă sus când plouă.',
      ],
      sources: [
        { title: 'Caiet de sarcini pentru zidărie Porotherm, cu limite din CR 6-2013 și NE 036-2014', url: 'https://www.wienerberger.ro/content/dam/wienerberger/romania/marketing/documents-magazines/brochures/Caiet%20de%20sarcini%20lucrari%20de%20zidarie%20Porotherm%2005.2022.pdf' },
        { title: 'Catalog Porotherm: blocuri, spumă, buiandrugi și rezemare', url: 'https://www.wienerberger.ro/content/dam/wienerberger/romania/marketing/documents-magazines/brochures/Catalog%20produse%20Porotherm.pdf' },
        { title: 'Instrucțiuni de montaj Porotherm 20 N+F', url: 'https://www.maxbau.ro/cs-content/cs-docs/Instructiuni%20de%20utilizare%20si%20montaj%20Caramida%20Porotherm%2020%20N+F-9904-.pdf' },
        { title: 'Fișă tehnică BCA Ytong', url: 'https://i.dedeman.ro/media/file/file/f/i/fisa_tehnica_bca_ytong.pdf' },
        { title: 'Construirea zidurilor (Hornbach)', url: 'https://www.hornbach.ro/proiecte/construirea-zidurilor/' },
        { title: 'Instrucțiuni pentru buiandrugi ceramici', url: 'https://cdn.mathaus.ro/medias/sys_master/productPdfs/h6b/h94/h00/9465724633118.pdf' },
        { title: 'Seismic Design Guide for Low-Rise Confined Masonry Buildings', url: 'https://www.world-housing.net/wp-content/uploads/2011/08/ConfinedMasonryDesignGuide82011.pdf' },
      ],
    },
    {
      id: 'pereti-sistem-de-straturi',
      title: 'De ce e peretele exterior un sistem?',
      minutes: 11,
      goal: 'La final știi să compui un perete exterior din straturi, să estimezi cât izolează și să eviți condensul.',
      steps: [
        {
          type: 'choice',
          question: 'Iarna, în colțul dormitorului, în spatele dulapului, apare mucegai. Peretele e din cărămidă neizolată. Ce se întâmplă acolo?',
          options: [
            { text: 'Aerul cald și umed atinge o suprafață rece și lasă apă', correct: true, why: 'Colțul pierde căldură pe două părți, iar dulapul oprește aerul cald să ajungă la perete. Suprafața se răcește, iar vaporii se transformă în picături. E același fenomen ca la paharul rece vara.' },
            { text: 'Plouă prin zid', correct: false, why: 'Posibil la un zid crăpat, dar mucegaiul numai din spatele mobilei, iarna, are de obicei altă cauză.' },
            { text: 'Vopseaua a fost de proastă calitate', correct: false, why: 'O vopsea specială întârzie mucegaiul, dar nu încălzește peretele.' },
          ],
        },
        {
          type: 'text',
          title: 'Fiecare strat are o singură treabă',
          body: [
            'Un perete bun împarte munca: zidul duce greutatea, izolația ține căldura, tencuiala exterioară oprește ploaia, cea interioară oprește aerul. Când ceri unui singur strat să facă tot, le face pe toate pe jumătate.',
            'Izolația stă **la exterior**. Astfel zidul rămâne cald, înmagazinează căldură, iar centurile de beton nu mai sunt punți reci.',
          ],
          figure: {
            kind: 'layers', direction: 'horizontal', from: 'Exterior', to: 'Interior',
            layers: [
              { name: 'Tencuială decorativă cu masă de șpaclu și plasă', mm: 6, texture: 'plaster', note: 'Oprește ploaia și loviturile ușoare.' },
              { name: 'Izolație termică', mm: 150, texture: 'eps', note: 'Ține căldura în casă.' },
              { name: 'Adeziv', mm: 5, texture: 'screed', note: 'Cordon pe contur și puncte la mijloc.' },
              { name: 'Cărămidă cu goluri', mm: 250, texture: 'hollowbrick', note: 'Duce greutatea și stochează căldură.' },
              { name: 'Tencuială interioară', mm: 15, texture: 'plaster', note: 'Face peretele etanș la aer.' },
            ],
          },
        },
        {
          type: 'text',
          title: 'U, nota peretelui',
          body: [
            '**U** arată câtă căldură trece printr-un metru pătrat când afară e cu un grad mai rece. Mai mic înseamnă mai bine. Pentru o casă nouă, ținta uzuală e în jur de **0,20 W/m²K** sau mai jos.',
            'Metodologia Mc 001-2022 dă valori recomandate pentru fiecare element. Obligatoriu e consumul total al casei, pe care îl verifică auditorul energetic, cu tot cu punțile termice. Valorile din grafic sunt calcule simplificate, fără punți.',
          ],
          figure: {
            kind: 'bars', title: 'Cărămidă cu goluri de 25 cm și polistiren cu lambda 0,038', unit: 'W/m²K', best: 'low',
            rows: [
              { label: 'Fără izolație', value: 0.71 },
              { label: '5 cm', value: 0.37 },
              { label: '10 cm', value: 0.25 },
              { label: '15 cm', value: 0.19 },
              { label: '20 cm', value: 0.15 },
            ],
          },
        },
        {
          type: 'estimate',
          question: 'Afară sunt -10 °C, în casă 20 °C. Prin 100 mp de perete neizolat, cu U = 0,71, câtă căldură se pierde continuu?',
          min: 0, max: 5000, step: 10, unit: 'W', answer: 2130, tolerance: 300,
          why: '0,71 x 100 x 30 = 2.130 W, ca un calorifer electric mare pornit zi și noapte. Cu 15 cm de polistiren, U scade la 0,19 și pierderea la vreo 570 W.',
        },
        {
          type: 'choice',
          question: 'Primii 5 cm de izolație scad U de la 0,71 la 0,37. Ultimii 5, de la 15 la 20 cm, îl scad de la 0,19 la 0,15. Ce concluzie tragi?',
          options: [
            { text: 'Ajung 5 cm, restul e risipă', correct: false, why: 'La 0,37 ești departe de o casă nouă bună, iar adezivul, plasa și schela costă la fel la 5 ca la 15 cm.' },
            { text: 'Oricât de mult pui, câștigi la fel', correct: false, why: 'Fiecare centimetru în plus aduce mai puțin decât precedentul.' },
            { text: 'La 15 cm ai prins cea mai mare parte din câștig', correct: true, why: 'După atât, banii lucrează adesea mai bine la acoperiș, la ferestre sau la etanșare. Peste 15 cm mergi dacă auditorul o cere sau dacă diferența de preț e mică.' },
          ],
        },
        {
          type: 'lab',
          title: 'Construiește-ți peretele',
          lab: 'perete',
          mission: 'Compune un perete cu U sub 0,20 folosind cărămidă de 25 cm. Apoi mută izolația pe interior și urmărește unde apare condensul. Încearcă și varianta din BCA.',
        },
        {
          type: 'text',
          title: 'Unde se face apă în perete',
          body: [
            'Vaporii din casă merg spre exteriorul rece. Dacă întâlnesc un loc sub **punctul de rouă**, se transformă în apă. Cu izolația afară, zidul e cald și locul acela se mută în izolație, unde ajung puțini vapori.',
            'Cu izolația pe interior, zidul rămâne rece, iar vaporii condensează chiar în spatele ei. Se poate face, la clădiri cu fațadă protejată de exemplu, dar cu materiale și calcul potrivite.',
          ],
        },
        {
          type: 'match',
          question: 'Unde se strică sistemul?',
          pairs: [
            { left: 'Goluri între plăcile de izolație', right: 'Dungi reci pe perete' },
            { left: 'Balcon din beton neizolat', right: 'Punte termică prin placă' },
            { left: 'Fereastră fără izolație pe șpalet', right: 'Condens lângă toc' },
            { left: 'Izolație oprită deasupra soclului', right: 'Colț rece la pardoseală' },
          ],
          why: 'Izolația funcționează ca o haină: contează să fie încheiată. O întrerupere mică răcește local suprafața, exact unde apare apoi mucegaiul.',
        },
        {
          type: 'house',
          title: 'Urmărește haina casei',
          layer: 'izolatie',
          body: [
            'Pornește de la soclu și urmărește izolația cu privirea până la acoperiș, fără să ridici degetul.',
            'Unde se întrerupe? La balcon, la ferestre, la întâlnirea cu șarpanta? Acelea sunt detaliile pe care le ceri desenate.',
          ],
        },
        {
          type: 'scenario',
          situation: 'Fațadierul propune 10 cm de polistiren în loc de 15, ca să scadă oferta. Zice că „diferența nu se simte”.',
          question: 'Ce alegi?',
          options: [
            { text: '10 cm, dacă îmi scade și manopera la jumătate', result: 'gresit', outcome: 'Manopera nu scade așa: aceleași plăci, aceeași plasă, aceeași schelă. O reducere mare la manoperă ascunde de obicei pași săriți.' },
            { text: '10 cm acum și încă un strat mai târziu', result: 'merge', outcome: 'Tehnic se poate dubla, dar plătești schela și finisajul de două ori. Are sens doar la o fațadă veche deja izolată.' },
            { text: '15 cm, cu detaliile de la ferestre și soclu în ofertă', result: 'bun', outcome: 'Diferența e doar de material, adică partea mică din cost. Cu 10 cm pierderea prin pereți e cu o treime mai mare.' },
          ],
        },
      ],
      remember: [
        'Zidul duce greutatea, izolația ține căldura, tencuielile opresc apa și aerul.',
        'Izolația stă la exterior și se continuă fără întreruperi, de la soclu la acoperiș.',
        'În jur de 15 cm de polistiren pe cărămidă te aduc aproape de ținta unei case noi.',
      ],
      sources: [
        { title: 'Fișă tehnică Porotherm 25 Robust', url: 'https://media.hornbach.ro/hb/technicaldatasheet/as.47328331.pdf' },
        { title: 'Cerințe nZEB și Mc 001-2022 (Knauf Insulation)', url: 'https://knauf.com/ro-RO/knauf-insulation/beneficii-ki/nzeb' },
        { title: 'Soluții verificate pentru clădiri nZEB (Rockwool)', url: 'https://pre-live-dxp.rockwool.com/contentassets/cdeb190c2df145a18e51b1e392fec46a/prezentare-solutii-de-proiectare-verificate-pentru-cladiri-nzeb_rockwool.pdf' },
      ],
    },
  ],
  glossary: [
    { term: 'Perete portant', def: 'Perete care duce greutate și lucrează la cutremur.' },
    { term: 'Compartimentare', def: 'Perete care doar împarte spațiul. Poate fi ușor.' },
    { term: 'Țesere', def: 'Decalarea rosturilor verticale de la un rând la altul.' },
    { term: 'Rost', def: 'Spațiul dintre blocuri, umplut cu mortar sau adeziv.' },
    { term: 'Bloc rectificat', def: 'Bloc șlefuit la înălțime exactă, zidit cu rost foarte subțire.' },
    { term: 'Buiandrug', def: 'Grinda mică de peste o ușă sau o fereastră.' },
    { term: 'Ștrepi', def: 'Dinții lăsați la marginea zidului, spre stâlpișor. Se fac doar dacă îi cere proiectul.' },
    { term: 'Șpalet', def: 'Fața laterală a golului de ușă sau fereastră.' },
    { term: 'Lambda', def: 'Cât de ușor trece căldura printr-un material. Mai mic e mai bine.' },
    { term: 'U', def: 'Câtă căldură pierde un element întreg, cu toate straturile lui.' },
    { term: 'Punte termică', def: 'Loc pe unde căldura scapă mai ușor, de exemplu o placă de beton neizolată.' },
    { term: 'Punct de rouă', def: 'Temperatura la care vaporii din aer încep să se transforme în apă.' },
  ],
}

export default m
