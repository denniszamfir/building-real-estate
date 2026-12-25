import type { Module } from '../types.ts'

const S = {
  isover: { title: 'Isover: parametrii λ, R și U, valori Mc 001-2022', url: 'https://www.isover.ro/conformarea-anvelopei-parametrii-l-r-si-u' },
  cpe: { title: 'CPE Proiect: rezistențe termice minime Mc 001-2022', url: 'https://www.cpeproiect.ro/rezistente-termice-minime-mc-001-2022/' },
  brig: { title: 'Brig: prețuri tâmplărie', url: 'https://brig.ro/tamplarie/brasov' },
  hornFereastra: { title: 'Hornbach: fereastră PVC 5 camere, tripan', url: 'https://www.hornbach.ro/p/fereastra-pvc-termopan-5-camere-tripan-56x86-cm-alba-antracit-deschidere-dubla-stanga/12019687/' },
  alu: { title: 'Ferestre și uși din aluminiu în 2026', url: 'https://www.mamasisotie.ro/ferestre-si-usi-din-aluminiu-in-2026-cat-costa-cat-izoleaza-si-cand-merita-cu-adevarat-investitia/' },
  viata: { title: 'uPVC, lemn, aluminiu: cost și durată de viață', url: 'https://windowcost-327.pages.dev/guides/upvc-vs-timber-cost/' },
  bwf: { title: 'BWF: raport ciclu de viață pentru ferestre', url: 'https://www.bwf.org.uk/wp-content/uploads/Life-Cycle-Assessment-Report.pdf' },
  salamander: { title: 'Salamander: cum se calculează Uw', url: 'https://salamander-windows.com/blog/calculate-window-u-value' },
  edgetech: { title: 'Fereastra.ro: distanțiere flexibile și efectul asupra Uw', url: 'https://www.fereastra.ro/produse-tehnologii/edgetech-flexible-spacers-more-efficiency-in-igu-manufacture' },
  ral: { title: 'Hornbach: montajul ferestrelor conform RAL', url: 'https://www.hornbach.ro/proiecte/montarea-conform-standardului-ral-la-ferestre/' },
  adev: { title: 'Adevărul: etanșarea la aer și apă a tâmplăriei în nZEB', url: 'https://adevarul.ro/stil-de-viata/tehnologie/etansarea-la-aer-si-apa-in-constructiile-nzeb-ce-2548215.html' },
  selfbuild: { title: 'Self-build: cum montezi corect ferestrele', url: 'https://www.self-build.co.uk/installing-windows-get-right/' },
  aivc: { title: 'AIVC: valori g măsurate pentru umbrire exterioară și interioară', url: 'https://www.aivc.org/resource/outdoor-measurements-g-values-external-interpane-and-internal-sunshades' },
  psu: { title: 'Penn State: dispozitive de umbrire', url: 'https://courses.ems.psu.edu/egee102/book/export/html/2020' },
}

const m: Module = {
  id: 'ferestre',
  title: 'Ferestre și uși',
  summary: 'Fereastra e cel mai subțire loc din peretele casei. Înveți să alegi rama și geamul după cifre, să verifici montajul și să pui geam mult doar unde te ajută.',
  layer: 'ferestre',
  lessons: [
    {
      id: 'ferestre-ce-rama',
      title: 'Ce ramă alegi: PVC, lemn sau aluminiu?',
      minutes: 9,
      goal: 'La final știi să alegi materialul ramei după buget, dimensiune și cât vrei să ai grijă de ea.',
      steps: [
        { type: 'scenario', situation: 'Ai o casă de 120 mp cu 16 mp de ferestre. Bugetul pentru tâmplărie este de 25.000 de lei, cu montaj. Primești trei oferte.', question: 'Pe care o alegi?',
          options: [
            { text: 'Aluminiu de gamă de bază, geam dublu, 24.000 de lei', result: 'gresit', outcome: 'Arată modern, dar la prețul acesta renunți la izolare. Un profil simplu de aluminiu și geamul dublu înseamnă rece lângă fereastră și condens în gerul mare.' },
            { text: 'PVC cu geam tripan și montaj cu benzi, 23.500 de lei', result: 'bun', outcome: 'Pentru deschideri obișnuite, banii merg unde contează: geam bun și montaj etanș. Rama albă de PVC nu impresionează, dar izolează bine.' },
            { text: 'Lemn stratificat cu geam tripan, 24.800 de lei, montaj neinclus', result: 'merge', outcome: 'Fereastra e bună, dar depășești bugetul cu montajul și mai ai de revopsit la câțiva ani. Merită doar dacă îți dorești lemnul și îl întreții.' },
          ] },
        { type: 'text', title: 'De ce rama contează atât', body: [
          'Rama ocupă cam un sfert până la o treime din suprafața unei ferestre obișnuite. Dacă lasă căldura să treacă, geamul bun nu mai poate salva tot.',
          'Materialele diferă enorm. **Lambda** (λ) arată cât de ușor trece căldura printr-un material: mic înseamnă că izolează. PVC-ul are cam 0,17, lemnul moale 0,13, iar aluminiul peste 150. De aceea rama de aluminiu are la mijloc o piesă din plastic, numită **barieră termică**, care rupe drumul căldurii.',
        ], figure: { kind: 'layers', direction: 'horizontal', from: 'Exterior', to: 'Interior', layers: [
          { name: 'Aluminiu exterior', mm: 24, texture: 'metal', note: 'cochilie cu goluri de aer' },
          { name: 'Barieră termică', mm: 32, texture: 'pvc', note: 'poliamidă și spumă, aici se câștigă izolarea' },
          { name: 'Aluminiu interior', mm: 24, texture: 'metal' },
        ] } },
        { type: 'choice', question: 'De ce este PVC-ul cel mai folosit la noi?', options: [
          { text: 'Izolează bine la cel mai mic preț și nu se vopsește', correct: true, why: 'Camerele cu aer din profil izolează, materialul se extrudează ieftin, iar întreținerea înseamnă apă cu detergent și garnituri curate.' },
          { text: 'Este cel mai rezistent material pentru deschideri foarte mari', correct: false, why: 'Invers: PVC-ul e moale și are nevoie de oțel în interior. La ferestre foarte mari, aluminiul e mai sigur.' },
          { text: 'Pentru că rezistă cel mai mult în timp', correct: false, why: 'Un PVC bun ține cam 25-35 de ani. Aluminiul trece de obicei de 40.' },
          { text: 'Pentru că norma cere PVC la casele noi', correct: false, why: 'Norma cere o performanță, nu un material. Orice ramă e bună dacă fereastra întreagă atinge valoarea cerută.' },
        ] },
        { type: 'text', title: 'Cele patru variante, pe scurt', body: [
          '**PVC**: ieftin, izolează bine, fără vopsit. Se dilată la soare, mai ales în culori închise, și are nevoie de armătură din oțel zincat.',
          '**Lemn stratificat**: cald, reparabil, izolează bine prin el însuși. Cere un strat nou de lazură sau vopsea la câțiva ani, mai des pe sud și vest. **Aluminiu**: subțire, rigid, durabil, bun la glisante mari, dar scump când vrei și izolare bună.',
          '**Lemn-aluminiu**: lemn la interior, tablă de aluminiu spre ploaie. Tehnic cea mai completă variantă, cu prețul pe măsură.',
        ], figure: { kind: 'bars', title: 'Durată de viață obișnuită, cu întreținere', unit: 'ani', best: 'high', rows: [
          { label: 'PVC', value: 30 }, { label: 'Lemn întreținut', value: 40 }, { label: 'Aluminiu', value: 45 }, { label: 'Lemn-aluminiu', value: 50 },
        ] } },
        { type: 'match', question: 'Leagă situația de rama potrivită', pairs: [
          { left: 'Casă obișnuită, buget strâns', right: 'PVC' },
          { left: 'Glisantă de 4 metri spre grădină', right: 'Aluminiu cu barieră termică' },
          { left: 'Casă veche cu valoare istorică', right: 'Lemn stratificat' },
          { left: 'Lemn la interior, fără vopsit afară', right: 'Lemn-aluminiu' },
        ], why: 'Nu există o ramă cea mai bună. Dimensiunea, clădirea și cine o întreține decid mai mult decât materialul în sine.' },
        { type: 'facts', title: 'Ce ceri în ofertă', rows: [
          { label: 'Uw, fereastra întreagă', value: 'cel mult 1,11 W/m²K', note: 'reperul Mc 001-2022 pentru locuințe noi' },
          { label: 'Adâncime profil PVC', value: '70-82 mm', note: 'mai adânc înseamnă loc pentru tripan și mai multă izolare' },
          { label: 'Armătură în PVC', value: 'oțel zincat, minimum 1,5 mm', note: 'cere grosimea scrisă în ofertă' },
          { label: 'PVC cu tripan', value: 'cam 800-1.200 lei/mp', note: 'fără montaj, orientativ 2026' },
        ] },
        { type: 'choice', question: 'Vrei tâmplărie antracit pe sud, cu geamuri de 2,4 m înălțime. Care e riscul principal la PVC?', options: [
          { text: 'Culoarea închisă scade la jumătate izolarea profilului', correct: false, why: 'Folia colorată nu schimbă aproape deloc izolarea. Problema e mecanică, de dilatare.' },
          { text: 'Atrage condens pe interior', correct: false, why: 'Condensul ține de temperatura suprafeței interioare și de umiditatea din casă, nu de culoarea de afară.' },
          { text: 'Se încălzește, se dilată și foaia începe să se frece de toc', correct: true, why: 'Culoarea închisă strânge căldură. Cere armături mai groase, respectă dimensiunile maxime ale profilului sau treci la aluminiu.' },
        ] },
        { type: 'scenario', situation: 'La living vrei o ușă glisantă de 3,6 m. La dormitoare ai ferestre normale. Vânzătorul spune că trebuie să iei totul din același material.', question: 'Ce faci?',
          options: [
            { text: 'Aluminiu bun la glisantă, PVC în aceeași culoare la restul', result: 'bun', outcome: 'Pui banii unde rigiditatea se simte. De la stradă, o nuanță potrivită cu mostrele una lângă alta face diferența greu de văzut.' },
            { text: 'PVC peste tot, inclusiv la glisantă', result: 'merge', outcome: 'Există sisteme PVC pentru glisante mari, dar foile sunt grele și cu ramă lată. Cere să vezi una montată de câțiva ani.' },
            { text: 'Aluminiu ieftin peste tot, ca să arate unitar', result: 'gresit', outcome: 'Pierzi izolare la toate ferestrele ca să rezolvi una. Aspectul unitar îl obții și din culoare.' },
          ] },
      ],
      remember: [
        'Pentru ferestre obișnuite, PVC-ul bun cu tripan dă cel mai mult pentru bani.',
        'Aluminiul merită la deschideri mari, dar numai cu barieră termică serioasă.',
        'Compară Uw pentru fereastra întreagă, nu numărul de camere din profil.',
      ],
      sources: [S.isover, S.brig, S.alu, S.viata, S.bwf],
    },
    {
      id: 'ferestre-ce-geam',
      title: 'Ce geam pui: dublu sau tripan?',
      minutes: 9,
      goal: 'La final știi să citești Ug, Uw și g dintr-o ofertă și să alegi geamul potrivit.',
      steps: [
        { type: 'estimate', question: 'Afară sunt -15 °C, în casă 20 °C. Ce temperatură are fața interioară a unui geam simplu, ca la ferestrele vechi?', min: -10, max: 18, step: 1, unit: '°C', answer: -6, tolerance: 4, why: 'Un geam simplu are U de aproximativ 5,7, deci fața dinspre cameră coboară sub zero. De aici florile de gheață. La un geam dublu modern ajungi la vreo 15 °C, iar la tripan la peste 17 °C.' },
        { type: 'text', title: 'Ce te încălzește, de fapt', body: [
          'Sticla nu izolează. Izolează spațiul dintre foi, umplut cu **argon**, un gaz inert care conduce căldura mai greu decât aerul.',
          'Al doilea truc este stratul **low-e**: o peliculă metalică invizibilă, care trimite căldura camerei înapoi în casă. Un geam dublu fără low-e și argon izolează mult mai slab, chiar dacă arată la fel. De aceea contează cifra, nu numărul de foi.',
        ], figure: { kind: 'layers', direction: 'horizontal', from: 'Exterior', to: 'Interior', layers: [
          { name: 'Sticlă cu low-e', mm: 4, texture: 'glass' },
          { name: 'Argon', mm: 16, texture: 'air', note: 'aici se oprește căldura' },
          { name: 'Sticlă', mm: 4, texture: 'glass' },
          { name: 'Argon', mm: 16, texture: 'air' },
          { name: 'Sticlă cu low-e', mm: 4, texture: 'glass' },
        ] } },
        { type: 'match', question: 'Ce înseamnă literele din ofertă?', pairs: [
          { left: 'Ug', right: 'Pierderea prin geam, la mijloc' },
          { left: 'Uf', right: 'Pierderea prin ramă' },
          { left: 'Uw', right: 'Pierderea ferestrei întregi' },
          { left: 'g', right: 'Cât din căldura soarelui intră' },
        ], why: 'La U vrei cifre mici. La g depinde: iarna, pe sud, un g mare te ajută. Vara, pe vest, te coace.' },
        { type: 'text', title: 'Calculul care scoate la iveală ofertele slabe', body: [
          'Uw adună geamul, rama și marginea geamului. La o fereastră de 1,23 x 1,48 m, cu ramă bună, dublul cu Ug 1,1 iese cam la 1,2-1,3. Tripanul cu Ug 0,6 iese cam la 0,8.',
          'Reperul din Mc 001-2022 pentru locuințe noi este 1,11. Cu geam dublu ajungi greu acolo. De aceea, la o casă nouă, tripanul nu mai este un lux.',
        ], figure: { kind: 'bars', title: 'Uw calculat pentru o fereastră de 1,23 x 1,48 m', unit: 'W/m²K', best: 'low', rows: [
          { label: 'Dublu, distanțier aluminiu', value: 1.33 }, { label: 'Dublu, distanțier cald', value: 1.23 }, { label: 'Tripan, distanțier aluminiu', value: 0.92 }, { label: 'Tripan, distanțier cald', value: 0.82 },
        ] } },
        { type: 'choice', question: 'Oferta A scrie „U = 0,6”. Oferta B scrie „Uw = 0,9”. Care e mai bună?', options: [
          { text: 'A, pentru că 0,6 e mai mic', correct: false, why: 'Aproape sigur 0,6 este Ug, doar geamul. Fereastra întreagă poate ieși tot pe la 0,9 sau mai rău.' },
          { text: 'Nu poți compara până nu primești Uw și de la A', correct: true, why: 'Cere Uw pe dimensiunea ta, în scris. O fereastră mică are mai multă ramă și iese mai slab decât una mare.' },
          { text: 'Sunt egale, diferența e din rotunjire', correct: false, why: 'Nu ai cum să știi: compari o piesă cu un ansamblu.' },
        ] },
        { type: 'facts', title: 'Detalii mici, efect mare', rows: [
          { label: 'Distanțier cald', value: 'Uw mai mic cu circa 0,1', note: 'bara dintre foi e din plastic sau inox subțire, nu din aluminiu; condensul de pe margine scade mult' },
          { label: 'g la dublu low-e', value: 'cam 0,55-0,65' },
          { label: 'g la tripan', value: 'cam 0,45-0,55', note: 'intră ceva mai puțin soare' },
          { label: 'Greutate tripan 3 x 4 mm', value: 'cam 30 kg/mp', note: 'balamalele trebuie să o ducă' },
        ] },
        { type: 'choice', question: 'Dimineața, tripanul nou are condens pe fața din afară. Ce înseamnă?', options: [
          { text: 'Geamul s-a desigilat, a pierdut argonul și trebuie înlocuit în garanție', correct: false, why: 'Un geam desigilat se aburește între foi, unde nu poți șterge. Pe exterior e altceva.' },
          { text: 'Aerul umed din casă scapă prin garnituri', correct: false, why: 'O garnitură neetanșă dă curent și condens în falț sau pe interior, nu o peliculă uniformă afară.' },
          { text: 'E semn bun: foaia de afară a rămas rece, căldura nu ajunge la ea', correct: true, why: 'În nopțile senine, foaia exterioară se răcește sub temperatura aerului și prinde rouă, ca iarba. Dispare când iese soarele.' },
          { text: 'Lipsește argonul', correct: false, why: 'Fără argon, foaia de afară ar fi mai caldă, deci ar avea mai puțină rouă.' },
        ] },
        { type: 'scenario', situation: 'Renovezi un apartament la bloc reabilitat. Ferestrele au 6 mp în total. Tripanul costă cu 1.800 de lei mai mult decât un dublu low-e cu argon și distanțier cald.', question: 'Cum gândești?',
          options: [
            { text: 'Iau tripan dacă profilul îl duce, pentru confort și zgomot verificat separat', result: 'bun', outcome: 'La suprafață mică economia de bani vine încet, dar geamul cald se simte lângă pat sau birou. Pentru zgomot ceri altă cifră: Rw și foi de grosimi diferite.' },
            { text: 'Iau dublu bun și pun diferența în montaj și umbrire', result: 'bun', outcome: 'Alegere corectă la renovare. Un dublu montat etanș bate un tripan pus doar cu spumă.' },
            { text: 'Iau tripan, pentru că oprește sigur zgomotul străzii', result: 'gresit', outcome: 'Trei foi egale pot izola fonic cam la fel ca două. Contează foi de grosimi diferite, sticla laminată și etanșarea.' },
          ] },
      ],
      remember: [
        'Uw se referă la toată fereastra. Ug este doar mijlocul geamului.',
        'La casă nouă alege tripan cu low-e, argon și distanțier cald.',
        'Tripanul nu înseamnă automat liniște: pentru zgomot ceri Rw.',
      ],
      sources: [S.salamander, S.edgetech, S.isover, S.cpe],
    },
    {
      id: 'ferestre-montaj',
      title: 'Cum verifici că fereastra e montată corect?',
      minutes: 10,
      goal: 'La final știi să recunoști un montaj etanș și să oprești unul făcut doar cu spumă.',
      steps: [
        { type: 'scenario', situation: 'Echipa fixează tocul, umple rostul cu spumă și spune că mâine vin tencuitorii să acopere. Nu vezi nicio bandă.', question: 'Ce faci?',
          options: [
            { text: 'Îi las, spuma izolează și e acoperită de tencuială', result: 'gresit', outcome: 'Spuma izolează termic, dar nu e o barieră sigură pentru aer și vapori. În câțiva ani apar curent, spumă umedă și mucegai pe glaf.' },
            { text: 'Opresc tencuirea și cer benzile din ofertă', result: 'bun', outcome: 'După tencuială nu mai vezi nimic. Acum, corectarea costă câteva ore. Peste doi ani, costă tencuiala și zugrăveala.' },
            { text: 'Cer silicon pe tot conturul, la exterior', result: 'merge', outcome: 'Oprește o vreme ploaia, dar închide rostul exact pe partea unde ar trebui să se usuce. Benzile sunt soluția corectă.' },
          ] },
        { type: 'text', title: 'Trei straturi, trei treburi', body: [
          'Montajul numit **RAL**, după un ghid german, împarte rostul dintre toc și zid în trei. La interior: bandă etanșă la aer și vapori. La mijloc: izolație. La exterior: bandă care oprește ploaia, dar lasă vaporii să iasă.',
          'Regula de ținut minte: **mai etanș înăuntru decât afară**. Aerul din casă e cald și umed. Dacă intră în rost, se răcește și lasă apă acolo.',
        ], figure: { kind: 'layers', direction: 'horizontal', from: 'Exterior', to: 'Interior', layers: [
          { name: 'Bandă exterioară', mm: 1, texture: 'membrane', note: 'oprește ploaia, lasă vaporii să iasă' },
          { name: 'Spumă elastică', mm: 70, texture: 'pur', note: 'izolează termic și fonic' },
          { name: 'Bandă interioară', mm: 1, texture: 'membrane', note: 'oprește aerul și vaporii' },
        ] } },
        { type: 'choice', question: 'Unde stă cel mai bine fereastra în grosimea peretelui izolat pe exterior?', options: [
          { text: 'La fața exterioară a zidului, lipită de izolație, sau chiar în ea', correct: true, why: 'Izolația continuă peste toc și nu lasă drum căldurii. Varianta în izolație cere console speciale.' },
          { text: 'În mijlocul zidului, ca să fie sprijinită bine', correct: false, why: 'Rezistă, dar în jurul tocului rămâne zid rece. Căldura ocolește fereastra prin zid.' },
          { text: 'Spre interior, ca să o ferești de ploaie și să ai glaf lat la exterior', correct: false, why: 'Ai un glaf exterior adânc și rece și cea mai mare punte termică dintre variante.' },
        ] },
        { type: 'text', title: 'Puntea termică din jurul tocului', body: [
          'O **punte termică** este un loc unde căldura găsește o scurtătură prin izolație. În jurul ferestrei ai metri întregi de contur, deci un detaliu slab se adună.',
          'Soluția simplă: izolația fațadei trece 3-4 cm peste toc, pe laturi și sus. Sub glaf pui izolație rezistentă la umezeală, nu mortar. La ușile spre terasă, pragul stă pe un bloc izolator rigid, nu direct pe beton.',
        ], figure: { kind: 'sequence', steps: [
          { title: 'Verificarea golului', detail: 'Suport curat, neted, cu rost de 1-2 cm în jurul tocului.' },
          { title: 'Așezarea pe cale', detail: 'Greutatea stă pe cale rezistente, nu pe spumă.' },
          { title: 'Fixarea mecanică', detail: 'Șuruburi sau console, de obicei la cel mult 70 cm.' },
          { title: 'Benzi și spumă', detail: 'Exterior, umplere, apoi interior, fără întreruperi la colțuri.' },
          { title: 'Glaf și izolație', detail: 'Izolația acoperă o parte din toc.' },
        ] } },
        { type: 'order', question: 'Pune în ordine montajul unei ferestre la o casă nouă', items: ['Măsori golul finit, după zidărie', 'Așezi tocul pe cale și îl aduci la nivel', 'Fixezi mecanic de zid', 'Umpli rostul și închizi benzile', 'Montezi izolația fațadei peste marginea tocului', 'Finisezi glafurile interioare'], why: 'Fereastra vine înaintea izolației de fațadă, ca izolația să acopere tocul. Dacă inversezi, rămâne o dungă rece în jurul ei.' },
        { type: 'match', question: 'Ce spune fiecare semn?', pairs: [
          { left: 'Curent la colțul tocului', right: 'Banda interioară e întreruptă' },
          { left: 'Foaia se freacă jos', right: 'Tocul s-a lăsat sau cere reglaj' },
          { left: 'Mucegai pe glaful interior', right: 'Punte termică la contur' },
          { left: 'Pată de apă după ploaie cu vânt', right: 'Etanșare exterioară greșită' },
        ], why: 'Simptomul îți arată stratul cu probleme. Reglajul feroneriei rezolvă doar foaia, nu rostul dintre toc și zid.' },
        { type: 'choice', question: 'Cum verifici cel mai bine etanșeitatea, înainte de finisaje?', options: [
          { text: 'Cu o foaie de hârtie prinsă între cercevea și toc, pe fiecare latură', correct: false, why: 'Testul arată dacă garnitura presează. Nu spune nimic despre rostul dintre toc și zid.' },
          { text: 'Cu un test de presiune a casei, numit blower door', correct: true, why: 'Un ventilator montat în ușă creează o diferență de presiune, iar scăpările se simt cu mâna sau se văd cu fum. Făcut înainte de gips, încă poți repara.' },
          { text: 'Uitându-te dacă spuma e continuă', correct: false, why: 'Spuma poate părea perfectă și să lase aer pe lângă ea, mai ales pe un suport prăfuit.' },
        ] },
        { type: 'facts', title: 'Treci în contract', rows: [
          { label: 'Tipul montajului', value: 'în trei straturi, cu benzi', note: 'cu numele produselor' },
          { label: 'Fixarea', value: 'mecanică, plus cale sub toc', note: 'spuma nu ține fereastra' },
          { label: 'Fotografii', value: 'fiecare fereastră, înainte de acoperire' },
          { label: 'Reglaj', value: 'o revenire după primul sezon', note: 'tocurile și foile se așază' },
        ] },
        { type: 'scenario', situation: 'Schimbi ferestrele vechi, care trăgeau aer, cu unele etanșe. După o lună apare mucegai în colțul dormitorului.', question: 'Care e explicația cea mai probabilă?',
          options: [
            { text: 'Ferestrele noi sunt defecte', result: 'gresit', outcome: 'Mucegaiul e pe zidul rece, nu pe ele. Dacă le schimbi din nou, problema rămâne.' },
            { text: 'Umezeala nu mai iese, iar zidul a rămas rece', result: 'bun', outcome: 'Ferestrele vechi aeriseau fără voia ta. Acum ai nevoie de aerisire controlată și, pe termen lung, de izolație pe perete.' },
            { text: 'Casa trebuie doar vopsită cu vopsea antimucegai', result: 'merge', outcome: 'Curăță pentru câteva luni. Cât timp suprafața e rece și aerul umed, revine.' },
          ] },
      ],
      remember: [
        'Mai etanș înăuntru decât afară: trei straturi, nu doar spumă.',
        'Fereastra se montează înaintea izolației, iar izolația trece peste toc.',
        'Ferestrele etanșe cer aerisire gândită, altfel apare mucegaiul.',
      ],
      sources: [S.ral, S.adev, S.selfbuild],
    },
    {
      id: 'ferestre-cata-si-umbrire',
      title: 'Câtă fereastră pui și cum o umbrești?',
      minutes: 9,
      goal: 'La final știi să împarți geamul pe laturile casei și să alegi umbrirea și ușa de intrare.',
      steps: [
        { type: 'choice', question: 'Pe ce latură îți supraîncălzește cel mai ușor un geam mare casa, vara?', options: [
          { text: 'Pe sud, pentru că acolo e cel mai puternic soarele la amiază, vara', correct: false, why: 'Vara, la prânz, soarele e sus. Pe sud lovește geamul aproape razant și o copertină scurtă îl oprește.' },
          { text: 'Pe nord, pentru că geamul pierde căldură', correct: false, why: 'Pe nord ai pierderi iarna, dar vara lumina e blândă. Riscul de supraîncălzire e mic.' },
          { text: 'Pe vest, pentru că soarele de după-amiază vine jos, direct în geam', correct: true, why: 'Razele intră adânc în cameră exact când afară e cel mai cald. O copertină orizontală nu ajută, ai nevoie de ecran vertical.' },
        ] },
        { type: 'house', title: 'Uită-te la casă ca soarele', layer: 'ferestre', body: [
          'Rotește casa și privește-o pe rând din sud, vest și nord. Imaginează-ți soarele jos iarna și sus vara.',
          'Pe sud vrei geam mai mult, cu copertină sau rulou. Pe est și vest, geam cu măsură și umbrire verticală. Pe nord, doar cât îți trebuie pentru lumină și aerisire.',
        ] },
        { type: 'estimate', question: 'Un living are 30 mp de pardoseală. Câți metri pătrați de fereastră sunt un punct de pornire bun?', min: 1, max: 16, step: 0.5, unit: 'mp', answer: 5, tolerance: 1.5, why: 'O regulă orientativă este 15-20% din pardoseală, adică 4,5-6 mp. Sub 10% camera e întunecată. La o cameră cu peste 30% ai nevoie de umbrire și de un calcul de confort.' },
        { type: 'text', title: 'Umbrirea bună stă afară', body: [
          'O jaluzea interioară oprește lumina, dar căldura a trecut deja prin geam. Rămâne în cameră, prinsă între geam și jaluzea.',
          'Măsurătorile arată diferența clar: cu umbrire exterioară intră, în medie, cam 30% din căldura soarelui. Cu cea interioară, cam 60%. De aceea caseta de rulou sau jaluzeaua exterioară se decide **în proiect**, nu după ce fațada e gata.',
        ], figure: { kind: 'bars', title: 'Căldură solară care intră, valori medii măsurate', unit: '%', best: 'low', rows: [
          { label: 'Umbrire exterioară', value: 30 }, { label: 'Între foile de geam', value: 50 }, { label: 'Umbrire interioară', value: 60 },
        ] } },
        { type: 'match', question: 'Ce umbrire se potrivește?', pairs: [
          { left: 'Geam mare pe sud', right: 'Copertină sau streașină' },
          { left: 'Dormitor pe vest', right: 'Rulou exterior' },
          { left: 'Living cu vedere pe est', right: 'Jaluzele exterioare orientabile' },
          { left: 'Baie pe nord', right: 'Fără umbrire, doar intimitate' },
        ], why: 'Forma umbririi urmează poziția soarelui: orizontală când e sus, verticală când e jos.' },
        { type: 'text', title: 'Ușa de intrare și cea de terasă', body: [
          'Ușa de exterior e și ea parte din anvelopă, adică din învelișul care ține căldura. Cere valoarea **Ud**, pentru ușa întreagă, garnituri pe tot conturul și un prag cu ruptură termică. O ușă metalică subțire poate fi solidă la spargere și totuși rece.',
          'La interior, lasă sub uși un spațiu de cam 1 cm dacă aerul circulă spre baie și bucătărie. Fără el, ventilatorul din baie trage degeaba.',
        ], figure: { kind: 'layers', direction: 'vertical', from: 'Pardoseala interioară', to: 'Beton', layers: [
          { name: 'Prag cu ruptură termică', mm: 20, texture: 'metal' },
          { name: 'Bandă de etanșare', mm: 3, texture: 'membrane', note: 'legată de hidroizolația terasei' },
          { name: 'Bloc izolator rigid', mm: 100, texture: 'xps', note: 'duce greutatea ușii' },
          { name: 'Placă de beton', mm: 130, texture: 'reinforced' },
        ] } },
        { type: 'choice', question: 'Vrei terasă la același nivel cu livingul, fără prag. Ce e obligatoriu?', options: [
          { text: 'Rigolă în fața ușii și terasă în pantă spre exterior', correct: true, why: 'Fără treaptă, apa și zăpada nu mai au ce să le oprească. Rigola și hidroizolația ridicată la prag fac asta în locul treptei.' },
          { text: 'O garnitură mai groasă la ușă', correct: false, why: 'Garnitura nu ține apa care stă în fața ușii. Problema trebuie rezolvată în pardoseală.' },
          { text: 'Gresie antiderapantă pe terasă', correct: false, why: 'E bună pentru siguranță, dar nu oprește apa să intre.' },
        ] },
        { type: 'scenario', situation: 'În proiect ai o vitrare de 8 mp pe vest, la living, pentru apus. Bugetul nu ajunge pentru tot ce ai dori.', question: 'Ce ajustezi?',
          options: [
            { text: 'Reduc la 4-5 mp și pun screen sau rulou exterior', result: 'bun', outcome: 'Păstrezi priveliștea și scapi de cuptorul de la ora 18. Economia la geam plătește o parte din umbrire.' },
            { text: 'Păstrez tot și pun aer condiționat mai puternic', result: 'merge', outcome: 'Funcționează, dar plătești în fiecare vară și tot stai cu soarele în ochi. Aparatul răcește aerul, nu oprește radiația.' },
            { text: 'Păstrez tot și pun draperii groase', result: 'gresit', outcome: 'Draperiile închid priveliștea pentru care ai plătit, iar căldura e deja în cameră.' },
          ] },
      ],
      remember: [
        'Geam mai mult pe sud, cu măsură pe vest, puțin pe nord.',
        'Umbrirea exterioară oprește cam de două ori mai multă căldură decât cea interioară.',
        'Casetele, pragurile și rigolele se decid în proiect, nu la final.',
      ],
      sources: [S.aivc, S.psu, S.selfbuild],
    },
  ],
  glossary: [
    { term: 'Toc', def: 'Partea fixă a ferestrei, prinsă de zid.' },
    { term: 'Cercevea', def: 'Partea mobilă, foaia care se deschide și ține geamul.' },
    { term: 'Uw', def: 'Cât pierde fereastra întreagă, cu ramă și geam. Mic e bine.' },
    { term: 'Low-e', def: 'Peliculă metalică invizibilă pe sticlă, care întoarce căldura în cameră.' },
    { term: 'Distanțier cald', def: 'Bara dintre foile de geam, din material care conduce slab căldura.' },
    { term: 'Falț', def: 'Treapta din profil în care se închide foaia sau stă geamul.' },
    { term: 'Glaf', def: 'Placa de la baza ferestrei, interioară sau exterioară.' },
    { term: 'Lăcrimar', def: 'Șanț sub glaful exterior, care face apa să picure departe de perete.' },
    { term: 'Oscilobatant', def: 'Fereastră care se deschide normal sau se rabatează de sus.' },
    { term: 'Montaj RAL', def: 'Montaj cu rost în trei straturi: etanș la interior, izolat la mijloc, protejat de ploaie la exterior.' },
    { term: 'Punte termică', def: 'Loc unde căldura ocolește izolația și suprafața interioară se răcește.' },
  ],
}

export default m
