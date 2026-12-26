import type { Module } from '../types.ts'

const m: Module = {
  id: 'acoperis',
  title: 'Acoperișul',
  summary: 'Cum stă în picioare un acoperiș, ce straturi are sub țiglă, ce învelitoare alegi și pe unde intră de fapt apa.',
  layer: 'acoperis',
  lessons: [
    {
      id: 'acoperis-sarpanta-sau-terasa',
      title: 'Acoperiș în pante sau terasă?',
      minutes: 9,
      goal: 'La final știi să citești o șarpantă, să lucrezi cu panta în grade și procente și să alegi între pante și terasă.',
      steps: [
        {
          type: 'choice',
          question: 'Care e diferența de principiu dintre un acoperiș cu țiglă și o terasă?',
          options: [
            { text: 'Terasa nu are pantă, deci apa stă și se evaporă', correct: false, why: 'O terasă bună are și ea pantă, mică, spre scurgeri. Apa care stă scurtează viața membranei.' },
            { text: 'Țigla grăbește apa la vale, terasa trebuie să fie etanșă ca o cadă', correct: true, why: 'Țiglele doar se suprapun, iar panta face restul. Pe terasă apa se mișcă încet, așa că fiecare îmbinare trebuie lipită sau sudată.' },
            { text: 'Țigla e pentru case vechi, terasa pentru case moderne', correct: false, why: 'E stil, nu principiu. Există case foarte moderne cu acoperiș în două ape.' },
          ],
        },
        {
          type: 'text',
          title: 'Scheletul acoperișului',
          body: [
            '**Șarpanta** e scheletul din lemn. **Căpriorii** sunt grinzile înclinate, de la streașină la coamă. Ei stau pe grinzi orizontale numite **pane**, iar panele pe **popi**, stâlpi care coboară pe pereți portanți sau pe placă.',
            'Jos, căpriorii se sprijină pe **cosoroabă**, o grindă culcată pe centură și ancorată de ea. Ancorajul ține acoperișul când vântul trage în sus, nu doar când zăpada apasă.',
          ],
          figure: {
            kind: 'sequence',
            steps: [
              { title: 'Învelitoarea și zăpada', detail: 'Apasă pe șipci.' },
              { title: 'Șipcile', detail: 'Trimit greutatea la căpriori.' },
              { title: 'Căpriorii', detail: 'O duc la pane și la cosoroabă.' },
              { title: 'Panele și popii', detail: 'O coboară pe pereți portanți sau pe placă.' },
              { title: 'Centura', detail: 'Ține cosoroaba ancorată și împarte sarcina în zid.' },
            ],
          },
        },
        {
          type: 'estimate',
          question: 'Casa are 8 m lățime și un acoperiș în două ape la 35°. Cât de sus e coama față de streașină, fără să socotești ieșirile?',
          min: 1, max: 6, step: 0.1, unit: 'm', answer: 2.8, tolerance: 0.4,
          why: 'Jumătate din lățime e 4 m, iar tangenta de 35° e 0,70. Deci 4 x 0,70 = 2,8 m. La 45° ar fi 4 m: loc mai bun la mansardă, dar mai mult lemn, mai multă țiglă și o casă mai înaltă.',
        },
        {
          type: 'facts',
          title: 'Grade și procente',
          rows: [
            { label: '2%', value: 'cam 1°', note: 'Terasă. Apa coboară 2 cm la fiecare metru.' },
            { label: '25%', value: 'cam 14°', note: 'Pantă mică, potrivită pentru unele table.' },
            { label: '58%', value: '30°', note: 'Pantă comodă pentru țiglă.' },
            { label: '100%', value: '45°', note: 'Urci un metru la fiecare metru.' },
          ],
        },
        {
          type: 'match',
          question: 'Cum se numește forma?',
          pairs: [
            { left: 'Două fețe înclinate', right: 'Acoperiș în două ape' },
            { left: 'Patru fețe, fără fronton', right: 'Acoperiș în patru ape' },
            { left: 'O singură față', right: 'Acoperiș într-o apă' },
            { left: 'Pantă de 2%, membrană', right: 'Terasă' },
          ],
          why: 'Două ape e varianta cea mai simplă și mai ieftină. Fiecare schimbare de direcție adaugă o dolie, adică un șanț unde se adună apa din două părți.',
        },
        {
          type: 'text',
          title: 'Ce are înăuntru o terasă',
          body: [
            'Pe placa de beton vin panta, bariera de vapori, izolația și membrana. **Bariera de vapori** stă sub izolație, pe partea caldă, ca umezeala din casă să nu ajungă în ea.',
            'Panta trebuie să fie de cel puțin **1,5-2%** spre scurgeri. Se prevăd minimum două scurgeri sau o scurgere și un preaplin în parapet. Dacă o frunză înfundă singura gură, terasa devine bazin.',
          ],
          figure: {
            kind: 'layers', direction: 'vertical', from: 'Cer', to: 'Camera de la etaj',
            layers: [
              { name: 'Pietriș sau dale, dacă proiectul le cere', mm: 50, texture: 'gravel', note: 'Protejează membrana. Adaugă greutate.' },
              { name: 'Membrană impermeabilă', mm: 2, texture: 'membrane', note: 'Urcă pe parapet, nu se oprește în colț.' },
              { name: 'Izolație termică rigidă', mm: 250, texture: 'eps' },
              { name: 'Barieră de vapori', mm: 4, texture: 'membrane' },
              { name: 'Strat de pantă', mm: 60, texture: 'screed', note: 'Grosime medie. Se poate face și din izolație tăiată în pantă.' },
              { name: 'Placă din beton armat', mm: 150, texture: 'reinforced' },
            ],
          },
        },
        {
          type: 'choice',
          question: 'Pentru aceeași casă de 120 mp, ce face acoperișul mai scump fără să aducă nimic în interior?',
          options: [
            { text: 'O streașină de 60 cm', correct: false, why: 'Costă puțin și apără pereții și ferestrele de ploaie și de soarele de vară.' },
            { text: 'O pantă de 35° în loc de 30°', correct: false, why: 'Suprafața crește cu circa 6%, dar câștigi înălțime la mansardă.' },
            { text: 'Trei lucarne decorative și patru dolii', correct: true, why: 'Fiecare colț înseamnă tăieri, tablă îndoită la comandă și încă un loc posibil de infiltrație. Banii merg în detalii, nu în spațiu.' },
          ],
        },
        {
          type: 'house',
          title: 'Privește casa de sus',
          layer: 'acoperis',
          body: [
            'Evidențiază acoperișul și urmărește drumul unei picături de la coamă până la burlan.',
            'Schimbă apoi forma casei, dacă poți, și numără locurile unde picătura e obligată să cotească.',
          ],
        },
        {
          type: 'scenario',
          situation: 'Vrei o casă modernă, cu acoperiș plat, într-o zonă de deal cu multă zăpadă. Bugetul e strâns.',
          question: 'Ce alegi?',
          options: [
            { text: 'Două ape simple, fără lucarne, cu streașină scurtă', result: 'bun', outcome: 'Arată modern dacă e curat desenat, iese mai ieftin și lucrează singur. Echipe bune găsești aproape oriunde.' },
            { text: 'Terasă, cu echipa care face și tencuielile', result: 'gresit', outcome: 'Terasa iartă cel mai puțin improvizația. O îmbinare prost sudată udă izolația, iar pata apare la metri distanță de gaură.' },
            { text: 'Terasă, cu firmă specializată, garanție scrisă și verificare anuală', result: 'merge', outcome: 'Funcționează bine dacă o proiectezi pentru zăpada zonei și o întreții. Pregătește buget mai mare și curăță scurgerile toamna.' },
          ],
        },
      ],
      remember: [
        'Țigla scurge apa, terasa o ține afară prin etanșare.',
        'Acoperișul simplu, în două ape, e cel mai ieftin și are cele mai puține locuri slabe.',
        'Terasa are și ea pantă, minimum 1,5-2%, și două căi de scurgere.',
      ],
      sources: [
        { title: 'Panta minimă pentru acoperiș', url: 'https://www.bzi.ro/care-este-panta-minima-pentru-acoperis-iata-cum-se-calculeaza-si-de-ce-este-importanta-5506787' },
        { title: 'Proiectarea izolației pe acoperișuri tip terasă (Knauf)', url: 'https://knauf.com/ro-RO/aplicatii/solutii-pentru-mansarde-si-acoperisuri-plate/acoperisuri-tip-terasa/proiectarea-izolatiei-pe-acoperisurile-tip-terasa' },
        { title: 'Hidroizolația terasei: provocări și soluții', url: 'https://financiarul.ro/constructii/hidroizolatia-terasei-la-bloc-6-provocari-si-solutii-eficiente/' },
        { title: 'Montarea acoperișului (Hornbach)', url: 'https://www.hornbach.ro/proiecte/montarea-acoperisului' },
      ],
    },
    {
      id: 'acoperis-straturi-ventilate',
      title: 'Ce se ascunde sub țiglă?',
      minutes: 10,
      goal: 'La final știi să citești straturile unui acoperiș de mansardă și să verifici dacă aerul circulă pe sub învelitoare.',
      steps: [
        {
          type: 'choice',
          question: 'Ai demontat câteva țigle și ai găsit dedesubt o folie. Ce rol are?',
          options: [
            { text: 'Oprește căldura să iasă din casă', correct: false, why: 'O folie subțire nu izolează. Căldura o ține vata de sub ea.' },
            { text: 'Ține țiglele să nu alunece', correct: false, why: 'Țiglele se agață de șipci și se prind mecanic unde panta o cere.' },
            { text: 'Prinde apa care trece de țiglă și o duce la streașină', correct: true, why: 'Vântul împinge zăpadă fină și stropi pe sub țigle. Folia e a doua linie de apărare. Se numește și **folie anticondens**.' },
          ],
        },
        {
          type: 'text',
          title: 'Straturile, de la ploaie la tavan',
          body: [
            'Un acoperiș de mansardă e un perete înclinat, cu o cerință în plus: tot ce se udă trebuie să se poată usca. De aceea sub învelitoare rămâne un spațiu prin care trece aerul.',
            'Spre exterior se pune o folie care oprește apa, dar lasă vaporii să iasă. Spre interior, una care frânează vaporii. **Regula: mai etanș la vapori înăuntru, mai permeabil afară.**',
          ],
          figure: {
            kind: 'layers', direction: 'vertical', from: 'Ploaie', to: 'Mansardă',
            layers: [
              { name: 'Țiglă', mm: 30, texture: 'rooftile' },
              { name: 'Șipci', mm: 40, texture: 'wood', note: 'Orizontale. Țin țigla.' },
              { name: 'Contrașipci și aer', mm: 50, texture: 'air', note: 'Verticale, pe căpriori. Fac canalul de aer.' },
              { name: 'Folie de difuzie', mm: 1, texture: 'membrane', note: 'Oprește apa, lasă vaporii.' },
              { name: 'Căpriori cu vată', mm: 180, texture: 'mineralwool' },
              { name: 'Vată pe sub căpriori', mm: 80, texture: 'mineralwool', note: 'Acoperă lemnul, care altfel e punte termică.' },
              { name: 'Barieră de vapori', mm: 1, texture: 'membrane', note: 'Lipită la îmbinări și la pereți.' },
              { name: 'Gips-carton', mm: 13, texture: 'gypsum' },
            ],
          },
        },
        {
          type: 'text',
          title: 'Contrașipca, bucata uitată',
          body: [
            '**Contrașipca** e bătută de-a lungul căpriorului, peste folie. Ridică șipcile și lasă loc apei să curgă pe folie, iar aerului să urce.',
            'Dacă bați șipcile direct pe folie, fiecare șipcă devine un baraj. Apa se adună în spatele ei, udă lemnul și intră prin găurile cuielor.',
          ],
        },
        {
          type: 'order',
          question: 'Pune straturile în ordinea montajului, din exterior, pe căpriorii deja ridicați.',
          items: [
            'Folia de difuzie, de la streașină spre coamă',
            'Contrașipcile, în lungul căpriorilor',
            'Șipcile, la distanța cerută de țiglă',
            'Doliile și celelalte piese din tablă',
            'Țigla, de jos în sus',
            'Coama ventilată',
          ],
          why: 'Totul se suprapune ca solzii: ce e mai sus acoperă ce e mai jos. O folie montată de sus în jos trimite apa pe sub ea.',
        },
        {
          type: 'text',
          title: 'Aerul intră jos și iese sus',
          body: [
            'Sub învelitoare aerul se încălzește și urcă. Intră pe la streașină, printr-un pieptene sau o grilă care oprește păsările, și iese pe la coamă.',
            'Iarna scoate umezeala, vara scoate o parte din căldură. Dacă intrarea e astupată cu spumă sau coama e betonată cu mortar, circuitul se oprește. Tabla e cea mai sensibilă: fără aer, picură pe dedesubt.',
          ],
          figure: {
            kind: 'sequence',
            steps: [
              { title: 'Streașina', detail: 'Aerul rece intră prin grilă.' },
              { title: 'Canalul dintre contrașipci', detail: 'Urcă pe sub învelitoare și ia umezeala.' },
              { title: 'Coama', detail: 'Iese pe sub elementul ventilat.' },
            ],
          },
        },
        {
          type: 'estimate',
          question: 'Pentru o mansardă nouă, câtă vată minerală, în total, e un reper bun la acoperiș?',
          min: 5, max: 60, step: 5, unit: 'cm', answer: 30, tolerance: 5,
          why: 'Cu 30 cm de vată bună ajungi, simplificat, la un U de 0,13-0,15, după cât lemn întrerupe izolația. Acoperișul merită cel mai gros strat, fiindcă aerul cald se strânge sus, iar vara soarele bate acolo toată ziua.',
        },
        {
          type: 'match',
          question: 'Ce greșeală produce problema?',
          pairs: [
            { left: 'Barieră de vapori găurită la spoturi', right: 'Vată udă iarna' },
            { left: 'Șipci bătute direct pe folie', right: 'Apa stă în spatele lor' },
            { left: 'Coamă închisă cu mortar', right: 'Aerul nu mai iese' },
            { left: 'Vată îndesată cu forța', right: 'Izolează mai slab, împinge folia' },
          ],
          why: 'Nicio greșeală nu se vede de jos. De aceea cere poze la fiecare strat, înainte să fie acoperit de următorul.',
        },
        {
          type: 'choice',
          question: 'Podul rămâne nelocuit, doar pentru depozitare. Unde pui izolația?',
          options: [
            { text: 'Pe planșeul peste ultimul nivel, iar podul rămâne rece și aerisit', correct: true, why: 'Izolezi suprafața cea mai mică și cel mai ușor de lucrat. Podul se aerisește singur, iar o infiltrație se vede din timp.' },
            { text: 'Între căpriori, ca la mansardă', correct: false, why: 'Izolezi o suprafață mai mare și încălzești un spațiu în care nu stă nimeni.' },
            { text: 'În ambele locuri, ca să fie sigur', correct: false, why: 'Plătești de două ori pentru un câștig mic și poți închide umezeala în pod.' },
          ],
        },
        {
          type: 'scenario',
          situation: 'E prima iarnă în mansardă. Apar pete la îmbinările tavanului, dar numai în zilele geroase, fără ploaie.',
          question: 'Ce bănuiești?',
          options: [
            { text: 'O țiglă spartă. Chem acoperișarul', result: 'merge', outcome: 'Merită verificat, dar o țiglă spartă lasă apă când plouă sau se topește zăpada, nu pe ger uscat.' },
            { text: 'Aer umed din casă scapă prin bariera de vapori și condensează', result: 'bun', outcome: 'Se verifică îmbinările foliei, spoturile și trecerile de țevi, ideal cu un test de etanșeitate. Între timp, aerisește și ține umiditatea sub control.' },
            { text: 'Umezeală din construcție. Zugrăvesc peste', result: 'gresit', outcome: 'Prima iarnă chiar aduce umezeală din șape și tencuieli, dar zugrăveala nu o scoate. Dacă pata revine, vata din spate se udă.' },
          ],
        },
      ],
      remember: [
        'Folia oprește apa care trece de țiglă, iar contrașipca îi face loc să curgă.',
        'Aerul intră la streașină și iese la coamă. Nu astupa niciunul dintre capete.',
        'Bariera de vapori stă pe partea caldă și valorează exact cât îmbinările ei.',
      ],
      sources: [
        { title: 'Fișă tehnică membrană de acoperiș, montaj cu contrașipci', url: 'https://media.hornbach.ro/hb/technicaldatasheet/as.145784725.pdf' },
        { title: 'Importanța foliei de protecție la acoperiș', url: 'https://www.cotidianul.ro/importanta-foliei-de-protectie-in-constructiile-moderne/' },
        { title: 'Țiglă ceramică de aerisire Tondach', url: 'https://www.hornbach.ro/p/tigla-ceramica-aerisire-solzi-tondach-maro-inchis/12025060/' },
        { title: 'De ce să izolați planșeul de la ultimul etaj (Hornbach)', url: 'https://www.hornbach.ro/proiecte/izolarea-tavanului-de-la-ultimul-etaj/' },
      ],
    },
    {
      id: 'acoperis-ce-invelitoare',
      title: 'Țiglă, tablă sau șindrilă?',
      minutes: 10,
      goal: 'La final știi să alegi învelitoarea după pantă, greutate, zgomot și buget și să ceri o ofertă completă.',
      steps: [
        {
          type: 'estimate',
          question: 'Pe un acoperiș de 150 mp pui țiglă ceramică în loc de țiglă metalică. Cu câte tone apasă în plus?',
          min: 0, max: 15, step: 0.5, unit: 'tone', answer: 5.5, tolerance: 1.5,
          why: 'Țigla ceramică are 35-50 kg/mp, tabla 4-7 kg/mp. La 42 față de 5 ies vreo 37 kg în plus pe fiecare metru, adică 5,5 tone. Șarpanta se calculează pentru una sau pentru alta, nu „pentru țiglă”.',
        },
        {
          type: 'text',
          title: 'Învelitorile grele: ceramică și beton',
          body: [
            'Țigla ceramică e argilă arsă. Țigla de beton e turnată și colorată. Ambele fac liniște la ploaie, nu ruginesc și se schimbă bucată cu bucată.',
            'Ceramica își păstrează mai bine culoarea. Betonul e de obicei mai ieftin, dar se decolorează și prinde mai repede mușchi pe partea umbrită. Ambele cer o șarpantă dimensionată pentru greutate.',
          ],
          figure: {
            kind: 'bars', title: 'Greutatea învelitorii, valori orientative', unit: 'kg/mp', best: 'low',
            rows: [
              { label: 'Tablă fălțuită', value: 4 },
              { label: 'Țiglă metalică', value: 5 },
              { label: 'Șindrilă bituminoasă', value: 10 },
              { label: 'Țiglă ceramică', value: 42 },
              { label: 'Țiglă de beton', value: 43 },
            ],
          },
        },
        {
          type: 'text',
          title: 'Învelitorile ușoare: tablă și șindrilă',
          body: [
            '**Țigla metalică** e tablă de oțel presată și vopsită. Se montează repede și e ieftină, dar șuruburile străpung foaia și au garnituri care îmbătrânesc. **Tabla fălțuită** are îmbinări ridicate, cu prinderi ascunse, deci mai puține găuri.',
            '**Șindrila bituminoasă** se bate pe un strat continuu de plăci. Urmează ușor forme rotunde și e silențioasă, dar are viață mai scurtă și suferă la soare puternic.',
          ],
          figure: {
            kind: 'layers', direction: 'vertical', from: 'Ploaie', to: 'Pod rece, ventilat',
            layers: [
              { name: 'Șindrilă bituminoasă', mm: 6, texture: 'membrane', note: 'Foi suprapuse, lipite și bătute în cuie.' },
              { name: 'Strat suport bituminos', mm: 2, texture: 'membrane', note: 'A doua barieră împotriva apei.' },
              { name: 'Astereală din OSB', mm: 22, texture: 'osb', note: 'Continuă, uscată, cu rosturi mici de dilatare.' },
              { name: 'Aer între căpriori', mm: 150, texture: 'air', note: 'Usucă plăcile pe dedesubt.' },
            ],
          },
        },
        {
          type: 'facts',
          title: 'Panta minimă, după producători',
          rows: [
            { label: 'Țiglă ceramică', value: 'de la 10-25°, după model', note: 'Comod de la 30°. La pante mici se cer astereală continuă și folie hidroizolantă.' },
            { label: 'Țiglă de beton', value: '15-22°', note: 'Depinde de model și de folia de dedesubt.' },
            { label: 'Țiglă metalică', value: '8-14°', note: 'Verifică fișa profilului ales.' },
            { label: 'Șindrilă bituminoasă', value: 'în general 15°', note: 'Există modele și metode speciale pentru mai puțin.' },
            { label: 'Tablă fălțuită', value: 'bună la pante mici', note: 'Limita exactă vine de la producător și de la tipul de falț.' },
          ],
        },
        {
          type: 'match',
          question: 'Ce învelitoare pornește cu avantaj?',
          pairs: [
            { left: 'Pantă de 35°, casă pentru decenii', right: 'Țiglă ceramică' },
            { left: 'Șarpantă veche și ușoară', right: 'Țiglă metalică' },
            { left: 'Pantă de 12°, linii moderne', right: 'Tablă fălțuită' },
            { left: 'Foișor rotund', right: 'Șindrilă bituminoasă' },
          ],
          why: 'Panta și structura elimină repede jumătate din opțiuni. Abia după ele intră în joc culoarea.',
        },
        {
          type: 'choice',
          question: 'Oferta A: 90 lei/mp, „țiglă metalică”. Oferta B: 200 lei/mp, „sistem complet montat”. Ce faci întâi?',
          options: [
            { text: 'Cer la ambele aceeași listă: folie, șipci, tinichigerie, opritori de zăpadă, manoperă', correct: true, why: 'Accesoriile fac o parte importantă din preț. Fără aceeași listă compari o piesă cu un acoperiș.' },
            { text: 'Aleg A, e la jumătate de preț', correct: false, why: 'Prețul mic poate fi doar tabla. Coamele, doliile, folia, șipcile, jgheaburile și manopera vin separat.' },
            { text: 'Aleg B, prețul mare înseamnă calitate', correct: false, why: 'Poate fi, dar numai fișele produselor și lista de lucrări îți pot arăta asta.' },
          ],
        },
        {
          type: 'facts',
          title: 'Prețuri orientative 2026',
          rows: [
            { label: 'Țiglă metalică montată', value: 'circa 170-250 lei/mp', note: 'Estimare de presă, material și manoperă, fără șarpantă.' },
            { label: 'Țiglă ceramică montată', value: 'circa 150-300 lei/mp', note: 'Depinde de model și de forma acoperișului.' },
            { label: 'Tablă fălțuită, material', value: 'de la circa 85 lei/mp', note: 'Doar foile, în magazin.' },
            { label: 'Șindrilă, material', value: 'circa 30-34 lei/mp', note: 'Fără plăcile suport și stratul de sub ea, care costă mai mult decât șindrila.' },
          ],
        },
        {
          type: 'choice',
          question: 'Montatorul taie țigla metalică cu flexul, chiar pe acoperiș. De ce îl oprești?',
          options: [
            { text: 'Face prea mult zgomot', correct: false, why: 'Neplăcut, dar trece. Paguba reală rămâne pe tablă.' },
            { text: 'Tabla se îndoaie de la căldură', correct: false, why: 'Se poate deforma puțin, dar problema gravă e stratul de protecție ars.' },
            { text: 'Arde vopseaua și zincul, iar scânteile lasă puncte de rugină', correct: true, why: 'Producătorii interzic flexul și cer foarfecă electrică. Rugina pornește de la margine și poți pierde și garanția.' },
          ],
        },
        {
          type: 'scenario',
          situation: 'Casă nouă, două ape la 35°, zonă liniștită. Vrei să stai acolo toată viața. Diferența dintre țiglă metalică și ceramică e de câteva mii de euro.',
          question: 'Ce alegi?',
          options: [
            { text: 'Metalică de calitate, cu strat fonic și ventilare corectă', result: 'merge', outcome: 'O alegere rezonabilă dacă bugetul strânge. Probabil o vei revopsi sau înlocui o dată în timpul vieții casei.' },
            { text: 'Ceramică, cu șarpanta calculată de la început pentru ea', result: 'bun', outcome: 'Pe termen lung e greu de bătut: tăcută, reparabilă, rezistentă la soare. Greutatea se rezolvă ieftin cât timp e doar în proiect.' },
            { text: 'Metalică acum, ceramică peste zece ani', result: 'gresit', outcome: 'Șarpanta calculată pentru tablă nu e pregătită pentru zeci de kilograme în plus pe metru. Plătești și întărirea, și al doilea acoperiș.' },
          ],
        },
      ],
      remember: [
        'Panta și greutatea aleg învelitoarea înaintea culorii.',
        'Pentru o casă obișnuită cu pantă bună, țigla ceramică e investiția lungă, iar cea metalică varianta de buget.',
        'Compară sisteme montate, cu toate accesoriile, nu prețul foii.',
      ],
      sources: [
        { title: 'Țiglă ceramică Tondach: pante minime și ventilare', url: 'https://www.wienerberger.ro/content/dam/wienerberger/romania/marketing/documents-magazines/brochures/Brosura%20produse%20Tondach.pdf' },
        { title: 'Acoperiș din tablă sau țiglă ceramică, prețuri (Newsweek)', url: 'https://newsweek.ro/timp-liber/acoperis-tabla-tigla-ceramica-pret-eficienta-energetica' },
        { title: 'Cât costă să schimbi acoperișul în 2026 (Capital)', url: 'https://www.capital.ro/cat-costa-sa-schimbi-acoperisul-casei-in-2026-proprietarii-trebuie-sa-deschida-portofelul-preturile-au-crescut-fata-de-anii-anteriori.html' },
        { title: 'Fișă de produs Bramac Skandia', url: 'https://cdn.dedeman.ro/media/catalog/product/fise-tehnice/6006841_Fisa-produs-Bramac-Tigla-Skandia.pdf' },
        { title: 'Ghid de montaj șindrile IKO', url: 'https://www.iko.eu/sites/default/files/public/2025-09/ghidul_de_montaj_sindrile_bituminoase_iko_gama_rezidential-v2.2025.pdf' },
        { title: 'Ghid de montaj țiglă metalică Bilka', url: 'https://www.bilka.ro/bilka/documentatie_files/Ghid_montaj_tigla.pdf' },
      ],
    },
    {
      id: 'acoperis-unde-intra-apa',
      title: 'Pe unde intră apa în acoperiș?',
      minutes: 9,
      goal: 'La final știi să verifici coșul, doliile, racordurile și jgheaburile, adică locurile unde apar cele mai multe infiltrații.',
      steps: [
        {
          type: 'estimate',
          question: 'Casa acoperă pe orizontală 120 mp. Vine o furtună cu 30 de litri pe metru pătrat. Câtă apă trebuie să ducă jgheaburile?',
          min: 500, max: 10000, step: 100, unit: 'litri', answer: 3600, tolerance: 600,
          why: '120 x 30 = 3.600 de litri, cât 24 de căzi de baie, uneori într-o jumătate de oră. Dacă ajunge lângă fundație, tot efortul de la hidroizolație e pus la încercare.',
        },
        {
          type: 'text',
          title: 'Câmpul e simplu, marginile sunt grele',
          body: [
            'În mijlocul unei fețe de acoperiș apa curge peste zeci de țigle identice. Rareori apar probleme acolo. Ele apar unde acoperișul **se întrerupe**: la coș, la fereastra de mansardă, la perete, în dolie.',
            'Acolo lucrează **tinichigeria**, adică tabla îndoită care face legătura. Un acoperiș bun se recunoaște după ea, nu după culoarea țiglei.',
          ],
        },
        {
          type: 'match',
          question: 'Cum se numește locul?',
          pairs: [
            { left: 'Șanțul dintre două fețe', right: 'Dolie' },
            { left: 'Linia de sus', right: 'Coamă' },
            { left: 'Marginea de jos', right: 'Streașină' },
            { left: 'Tabla dintre acoperiș și zid', right: 'Șorț sau racord la perete' },
          ],
          why: 'Cu aceste patru cuvinte poți pune întrebări precise acoperișarului și poți înțelege o ofertă de tinichigerie.',
        },
        {
          type: 'text',
          title: 'Coșul de fum: apă și foc',
          body: [
            'Tabla din jurul coșului urcă pe zidărie, iar marginea ei intră într-un șliț sau sub un profil etanșat. Doar siliconul pe cărămidă ține puțin: se desprinde după câteva ierni. În spatele coșului, spre coamă, apa și zăpada trebuie deviate.',
            'Lemnul șarpantei păstrează distanța cerută în fișa coșului. La un sistem ceramic, de exemplu, **minimum 5 cm**, umpluți cu vată bazaltică. La mai puțin de 1,50 m de coamă, coșul o depășește cu **cel puțin 50 cm**, iar la o învelitoare care arde, cu 1 m. Mai departe, urcă cel puțin 1 m peste învelitoare. Sistemul îl verifică un specialist, înainte de primul foc.',
          ],
          figure: {
            kind: 'sequence',
            steps: [
              { title: 'Șorțul din față', detail: 'Trimite apa peste țiglele de dedesubt.' },
              { title: 'Tablele laterale', detail: 'Se suprapun în trepte, ca solzii.' },
              { title: 'Tabla din spate', detail: 'Ridicată, ca să împartă apa în două părți.' },
              { title: 'Etanșarea la zidărie', detail: 'Intră în rost sau sub profil, nu stă doar lipită.' },
            ],
          },
        },
        {
          type: 'choice',
          question: 'După o ninsoare cu vânt, apare o pată pe tavan la doi metri mai jos de coș. Unde cauți întâi?',
          options: [
            { text: 'Exact deasupra petei', correct: false, why: 'Apa curge pe folie sau pe căprior și picură unde găsește o cusătură. Pata arată ieșirea, nu intrarea.' },
            { text: 'La jgheab', correct: false, why: 'Jgheabul e mai jos. Poate uda streașina și fațada, dar nu trimite apă în sus, decât dacă gheața face baraj la margine.' },
            { text: 'Mai sus pe pantă, la racordul coșului', correct: true, why: 'Apa merge numai la vale, deci sursa e mai sus. Coșul e primul suspect, mai ales partea dinspre coamă, unde se adună zăpada.' },
          ],
        },
        {
          type: 'text',
          title: 'Jgheaburi și burlane',
          body: [
            'Jgheabul are o pantă mică, de **2-5 mm la fiecare metru**, spre burlan. Dimensiunile obișnuite la case sunt jgheab de 125 sau 150 mm și burlan de 90 sau 100 mm, alese după suprafața de pe care vine apa.',
            'Capătul de jos contează la fel de mult: apa se duce într-un canal pluvial, un rezervor sau în grădină, departe de zid. Nu are ce căuta în canalizarea menajeră.',
          ],
          figure: {
            kind: 'sequence',
            steps: [
              { title: 'Jgheabul', detail: 'Adună apa de pe toată streașina.' },
              { title: 'Sita', detail: 'Oprește frunzele înainte de burlan.' },
              { title: 'Burlanul', detail: 'Coboară apa lângă zid, prins cu brățări.' },
              { title: 'Evacuarea', detail: 'O duce departe de fundație.' },
            ],
          },
        },
        {
          type: 'choice',
          question: 'Jgheabul are 10 m și un singur burlan la capăt. Cu cât trebuie să fie mai jos capătul cu burlanul?',
          options: [
            { text: 'Deloc, apa se împinge singură', correct: false, why: 'O parte curge, dar rămân frunze și bălți care îngheață și îndoaie jgheabul.' },
            { text: 'Cu 2-5 cm', correct: true, why: '10 m x 2-5 mm = 20-50 mm. Destul cât să se golească, prea puțin ca să se vadă din curte.' },
            { text: 'Cu 20-50 cm', correct: false, why: 'Ar fi de zece ori prea mult: capătul de jos ar ajunge departe de țiglă, iar apa ar sări peste el.' },
          ],
        },
        {
          type: 'order',
          question: 'Vrei să verifici acoperișul în fiecare toamnă. Care e ordinea sensibilă?',
          items: [
            'Te uiți din curte, cu binoclul sau telefonul',
            'Intri în pod și cauți urme de apă',
            'Cureți jgheaburile și doliile de frunze',
            'Verifici racordul la coș și la ferestre',
            'Notezi, faci poze și chemi acoperișarul',
          ],
          why: 'Primele două se fac fără să urci. Pentru lucrul la înălțime cheamă pe cineva cu ham și echipament: o frunză nu merită o cădere.',
        },
        {
          type: 'scenario',
          situation: 'Acoperișul e gata. La coș, tabla e lipită de cărămidă cu un cordon gros de silicon. Arată curat și echipa cere ultima plată.',
          question: 'Cum procedezi?',
          options: [
            { text: 'Rețin o parte din plată până refac racordul cu șliț sau profil', result: 'bun', outcome: 'Refacerea durează câteva ore cât timp echipa e acolo. Cere și poze cu detaliul terminat.' },
            { text: 'Plătesc, siliconul are garanție zece ani pe tub', result: 'gresit', outcome: 'Garanția de pe tub nu acoperă o aplicare greșită. Tabla se dilată, cordonul se desprinde și afli la prima ploaie cu vânt.' },
            { text: 'Plătesc, dar verific după fiecare ploaie', result: 'merge', outcome: 'Prinzi problema devreme, dar chemarea echipei înapoi va fi mult mai grea după ce a încasat tot.' },
          ],
        },
      ],
      remember: [
        'Apa intră la întreruperi: coș, dolie, perete, fereastră. Rareori în mijloc.',
        'Pata de pe tavan e mai jos decât gaura din acoperiș.',
        'Tabla la coș intră în zidărie sau sub profil. Siliconul singur nu e o soluție.',
      ],
      sources: [
        { title: 'Ghid de montaj sistem pluvial Bilka', url: 'https://www.bilka.ro/bilka/documentatie_files/Ghid_montaj_sistem_pluvial.pdf' },
        { title: 'Ghid de instalare pentru sistemul de coș de fum (Wienerberger)', url: 'https://www.wienerberger.ro/content/dam/wienerberger/romania/marketing/documents-magazines/documente-tondach-2024/accesorii-neceramice/Ghid%20de%20instalare%20sistem%20complet%20cos%20de%20fum.pdf' },
        { title: 'Ordinul 170/2023, normativul I 13-2015, pct. 7.139: înălțimea coșului (Lege5)', url: 'https://lege5.ro/Gratuit/geztgnbqhayto/ordinul-nr-170-2023-pentru-modificarea-si-completarea-reglementarii-tehnice-normativ-pentru-proiectarea-executarea-si-exploatarea-instalatiilor-de-incalzire-centrala-revizuire-si-comasare-normativele-' },
        { title: 'Normativul P118/1-2025, Portal legislativ', url: 'https://legislatie.just.ro/Public/DetaliiDocumentAfis/295705' },
        { title: 'Motive pentru scurgerile din acoperiș', url: 'https://www.puterea.ro/?p=207337' },
        { title: 'De ce se umezesc pereții casei', url: 'https://www.bzi.ro/de-ce-se-umezesc-peretii-casei-5122606' },
      ],
    },
  ],
  glossary: [
    { term: 'Șarpantă', def: 'Scheletul acoperișului, de obicei din lemn.' },
    { term: 'Căprior', def: 'Grindă înclinată, de la streașină la coamă.' },
    { term: 'Pană', def: 'Grindă orizontală pe care se sprijină căpriorii.' },
    { term: 'Cosoroabă', def: 'Grindă culcată pe marginea zidului, ancorată în centură.' },
    { term: 'Șipcă', def: 'Riglă orizontală de care se prinde țigla.' },
    { term: 'Contrașipcă', def: 'Riglă bătută în lungul căpriorului, care lasă loc de aer sub șipci.' },
    { term: 'Astereală', def: 'Strat continuu de scânduri sau plăci peste căpriori.' },
    { term: 'Dolie', def: 'Șanțul unde se întâlnesc două fețe de acoperiș și se adună apa.' },
    { term: 'Falț', def: 'Îmbinare ridicată între două foi de tablă, îndoite una peste alta.' },
    { term: 'Tinichigerie', def: 'Piesele din tablă de la margini, dolii, coșuri și racorduri.' },
    { term: 'Fronton', def: 'Peretele triunghiular de la capătul unui acoperiș în două ape.' },
    { term: 'Lucarnă', def: 'Fereastră verticală ieșită din acoperiș, cu acoperișul ei mic.' },
  ],
}

export default m
