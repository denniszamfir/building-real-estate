import type { Module } from '../types.ts'

const m: Module = {
  id: 'fundatie',
  title: 'Fundația',
  summary: 'De ce stă o casă pe loc, ce tip de fundație i se potrivește, cum se face un beton bun și cum ții apa departe de ziduri.',
  layer: 'fundatie',
  lessons: [
    {
      id: 'fundatie-de-ce-sta-casa',
      title: 'De ce stă o casă pe loc?',
      minutes: 9,
      goal: 'La final știi să explici ce face o fundație, de ce contează adâncimea de îngheț și ce întrebări pui după un studiu geotehnic.',
      steps: [
        {
          type: 'estimate',
          question: 'O casă din cărămidă cu etaj, 120 mp construiți, cu planșee de beton. Cât crezi că apasă pe teren, cu tot cu fundație?',
          min: 20, max: 400, step: 10, unit: 'tone', answer: 180, tolerance: 50,
          why: 'La o casă din zidărie, un calcul grosier pornește de la circa 1,5 tone pe metru pătrat construit. Ies vreo 180 de tone, cât peste 100 de mașini. Fundația nu ține casa „în sus”, ci împarte greutatea asta pe destul teren.',
        },
        {
          type: 'text',
          title: 'Fundația e o talpă de zăpadă',
          body: [
            'Pe zăpadă, bocancul se afundă, racheta de zăpadă nu. Greutatea ta e aceeași, dar suprafața de sprijin e mai mare. Fundația face același lucru: ia greutatea din pereți și o împarte pe o suprafață pe care **terenul o poate duce**.',
            'De aceea talpa fundației e mai lată decât zidul de deasupra. Cât de lată o spune inginerul de structură, după ce află ce pământ ai.',
          ],
          figure: {
            kind: 'sequence',
            steps: [
              { title: 'Acoperișul', detail: 'Duce zăpada, vântul și greutatea proprie până în pereți.' },
              { title: 'Planșeele', detail: 'Adună oameni, mobilă, șape și le trimit spre pereții portanți.' },
              { title: 'Pereții portanți', detail: 'Coboară totul, etaj cu etaj.' },
              { title: 'Fundația', detail: 'Lățește drumul forței, ca presiunea să scadă.' },
              { title: 'Terenul bun', detail: 'Preia sarcina și se tasează puțin, cât mai uniform.' },
            ],
          },
        },
        {
          type: 'choice',
          question: 'Toate casele coboară câțiva milimetri după construire. Ce anume crapă pereții?',
          options: [
            { text: 'Orice coborâre, oricât de mică', correct: false, why: 'O tasare mică și egală trece neobservată. Terenul se comprimă sub orice construcție.' },
            { text: 'Greutatea mare a casei', correct: false, why: 'Și clădirile foarte grele stau bine dacă terenul e verificat, iar talpa e dimensionată corect.' },
            { text: 'Coborârea mai mare într-o parte decât în alta', correct: true, why: 'Se numește tasare diferențiată. Casa se încovoaie, iar zidăria, care nu știe să se îndoaie, crapă în diagonală.' },
          ],
        },
        {
          type: 'text',
          title: 'De ce sapi mai jos decât îngheață pământul',
          body: [
            'Apa din pământ își mărește volumul când îngheață. În pământurile fine, cum sunt argila și praful, se strânge și în lentile de gheață care ridică terenul. Primăvara se topesc, iar terenul se înmoaie. Fenomenul se numește **umflare la îngheț**.',
            'Dacă talpa stă în zona care îngheață, casa e ridicată și lăsată în fiecare iarnă, inegal. Așa că talpa coboară sub **adâncimea de îngheț**, până în pământ curat, nederanjat.',
          ],
          figure: {
            kind: 'layers', direction: 'vertical', from: 'Suprafața terenului', to: 'Teren bun de fundare',
            layers: [
              { name: 'Pământ vegetal', mm: 300, texture: 'soil', note: 'Se decapează. Nu se fundează niciodată pe el.' },
              { name: 'Zona care îngheață', mm: 600, texture: 'soil', note: 'Se umflă iarna și se înmoaie primăvara.' },
              { name: 'Talpa fundației', mm: 400, texture: 'reinforced', note: 'Baza ei ajunge sub limita de îngheț.' },
              { name: 'Teren natural nederanjat', mm: 700, texture: 'soil', note: 'Aici se transmite greutatea casei.' },
            ],
          },
        },
        {
          type: 'facts',
          title: 'Repere pentru România',
          rows: [
            { label: 'Harta de îngheț', value: 'STAS 6054/77', note: 'Standard din 1977, încă reperul folosit pentru adâncimile maxime de îngheț.' },
            { label: 'Ordin de mărime', value: 'circa 70-110 cm', note: 'Mai puțin în vest, în sud și pe litoral, mai mult în Moldova și spre munte. În pământ fin sau cu apă aproape, talpa coboară cu încă 10-20 cm.' },
            { label: 'Exemplu real', value: '80-90 cm', note: 'Valoare dintr-un studiu geotehnic pentru o comună din Sălaj.' },
            { label: 'Cine decide cota', value: 'geotehnicianul și inginerul de structură', note: 'Uneori terenul bun e mai jos decât limita de îngheț.' },
          ],
        },
        {
          type: 'match',
          question: 'Ce problemă aduce fiecare teren?',
          pairs: [
            { left: 'Umplutură veche', right: 'Se tasează inegal, nu știi ce ascunde' },
            { left: 'Argilă activă', right: 'Se umflă la ploaie, se strânge la secetă' },
            { left: 'Loess', right: 'Poate ceda brusc când se udă' },
            { left: 'Pietriș îndesat', right: 'Puține probleme, drenează bine' },
          ],
          why: 'Același proiect de casă poate cere fundații complet diferite pe două parcele vecine. De aceea copiatul fundației de la vecin e o idee proastă.',
        },
        {
          type: 'house',
          title: 'Vezi ce nu se mai vede după',
          layer: 'fundatie',
          body: [
            'Rotește casa și urmărește traseul fundației. Observă că merge pe sub toți pereții portanți, nu doar pe contur.',
            'Fundația e partea pe care nu o mai poți schimba ieftin. O fereastră greșită o înlocuiești într-o zi, o talpă greșită nu.',
          ],
        },
        {
          type: 'choice',
          question: 'Ai cumpărat terenul. Care e primul lucru care merită banii, înainte de proiectul structurii?',
          options: [
            { text: 'Studiul geotehnic, cu foraj pe amplasament', correct: true, why: 'Costă de regulă între vreo 800 și 5.000 de lei și îți spune cota de fundare, apa subterană și cât duce terenul. Fără el, inginerul proiectează pe presupuneri.' },
            { text: 'Împrejmuirea completă, ca să nu intre nimeni', correct: false, why: 'E utilă pe șantier, dar nu îți spune nimic despre pământ.' },
            { text: 'Câteva autobasculante cu pământ de nivelare', correct: false, why: 'Ai crea chiar tu o umplutură pe care nu ai voie să fundezi. Nivelarea vine după ce știi cotele.' },
            { text: 'Un proiect de casă gata făcut, luat de pe internet', correct: false, why: 'Un proiect-tip tot trebuie adaptat la terenul tău, iar partea de fundație se reface.' },
          ],
        },
        {
          type: 'scenario',
          situation: 'Excavatorul a ajuns la cota din proiect: 100 cm. Pe un colț al șanțului apar moloz și pământ negru, moale. În rest e argilă galbenă, tare.',
          question: 'Betonul e comandat pentru mâine. Ce faci?',
          options: [
            { text: 'Torn mâine, dar pun mai mult fier în colțul acela', result: 'gresit', outcome: 'Fierul nu face pământul mai tare. Colțul se va lăsa mai mult decât restul și fisura pornește exact de acolo.' },
            { text: 'Amân turnarea și chem geotehnicianul și inginerul de structură', result: 'bun', outcome: 'O zi pierdută acum e ieftină. De obicei se sapă până la terenul bun și se umple cu beton simplu, dar decizia o iau ei, în scris.' },
            { text: 'Curăț molozul și mai sap acolo până dau de argilă', result: 'merge', outcome: 'Direcția e bună, dar groapa mai adâncă schimbă cota și poate cere trepte în talpă. Fără confirmarea specialistului nu știi dacă ajunge. Și nu cobori într-un șanț adânc cu pereți nesprijiniți: malul se poate surpa.' },
          ],
        },
      ],
      remember: [
        'Fundația împarte greutatea casei pe destul teren, iar terenul decide tipul fundației.',
        'Talpa coboară sub adâncimea de îngheț și stă pe pământ natural, nu pe umplutură.',
        'Tasarea inegală crapă casa, nu tasarea în sine.',
      ],
      sources: [
        { title: 'Studiu despre adâncimea de îngheț și umflarea la îngheț în România (Applied Sciences, 2024)', url: 'https://mdpi.com/2076-3417/14/7/3086' },
        { title: 'Metodic: adâncimea de îngheț și rezerva sub ea, după NP 112-2014', url: 'https://metodic.ro/calculatoare/adancime-inghet' },
        { title: 'Assessment of Frost Depth in Romania (E3S Web of Conferences, 2025)', url: 'https://www.e3s-conferences.org/10.1051/e3sconf/202560805006' },
        { title: 'Studiu geotehnic, comuna Cristolț (exemplu cu STAS 6054/77)', url: 'https://comunacristolt.ro/download/3Oeh26GYrdT1Pt8xWCR23GNBYJgwvw7CW3V41auy.pdf' },
        { title: 'Ce află proprietarul din studiul geotehnic', url: 'https://spotmedia.ro/stiri/casa-si-gradina/ce-afla-proprietarul-din-studiul-geotehnic-si-ce-nu-poate-spune-documentul-de-unul-singur' },
      ],
    },
    {
      id: 'fundatie-talpi-radier-piloti',
      title: 'Tălpi continue, radier sau piloți?',
      minutes: 10,
      goal: 'La final știi să recunoști cele trei tipuri de fundații și să explici de ce inginerul a ales una dintre ele.',
      steps: [
        {
          type: 'scenario',
          situation: 'Doi frați construiesc aceeași casă, fără subsol. Unul are teren tare și uscat la 1 m. Celălalt are pământ moale și apă la 1,2 m adâncime.',
          question: 'Ce le recomanzi înainte de calcul?',
          options: [
            { text: 'Tălpi continue la primul, radier de luat în calcul la al doilea', result: 'bun', outcome: 'Pe teren bun, tălpile consumă mai puțin beton. Pe teren slab, radierul împarte greutatea pe toată amprenta și te scutește de șanțuri adânci în apă.' },
            { text: 'Aceeași fundație la amândoi, casa e identică', result: 'gresit', outcome: 'Casa e identică, terenul nu. Pe pământ moale, aceeași talpă îngustă apasă prea tare și se lasă inegal.' },
            { text: 'Radier la amândoi, e mai sigur', result: 'merge', outcome: 'Casa ar sta bine, dar primul frate plătește beton și armătură de care nu are nevoie. „Mai mult beton” nu înseamnă automat „mai bine”.' },
          ],
        },
        {
          type: 'text',
          title: 'Tălpile continue: fâșii sub pereți',
          body: [
            '**Talpa continuă** e o fâșie de beton care urmează pereții portanți. Peste ea vine peretele de fundație, numit și elevație, care urcă până la soclu.',
            'E soluția obișnuită pentru case pe teren bun: folosește betonul doar unde apasă pereții. Cere în schimb șanțuri, cofraje sau bolțari și mai multe etape de lucru.',
          ],
          figure: {
            kind: 'layers', direction: 'vertical', from: 'Peretele parterului', to: 'Teren bun',
            layers: [
              { name: 'Strat orizontal contra umezelii', mm: 5, texture: 'membrane', note: 'Oprește apa care urcă prin capilaritate.' },
              { name: 'Centură din beton armat', mm: 250, texture: 'reinforced', note: 'Leagă fundația de jur împrejur.' },
              { name: 'Elevație', mm: 700, texture: 'concrete', note: 'Din beton turnat sau bolțari umpluți.' },
              { name: 'Talpă armată', mm: 400, texture: 'reinforced', note: 'Mai lată decât peretele.' },
              { name: 'Beton de egalizare', mm: 50, texture: 'concrete', note: 'Pat curat, ca armătura să nu stea în noroi.' },
            ],
          },
        },
        {
          type: 'text',
          title: 'Radierul: casa pe o placă',
          body: [
            '**Radierul** e o placă groasă de beton armat sub toată casa. Greutatea se împarte pe întreaga suprafață, deci presiunea pe teren scade mult. Dacă pământul e puțin neuniform, placa trece peste punctele slabe.',
            'La case moderne se toarnă des peste polistiren extrudat, așa că izolația de sub pardoseală e rezolvată dintr-un foc. În schimb, țevile de scurgere trebuie așezate **înainte** de turnare, la centimetru.',
          ],
          figure: {
            kind: 'layers', direction: 'vertical', from: 'Interiorul casei', to: 'Teren compactat',
            layers: [
              { name: 'Radier din beton armat', mm: 250, texture: 'reinforced', note: 'Grosimea o dă calculul. Aici e un exemplu.' },
              { name: 'Folie', mm: 1, texture: 'membrane', note: 'Desparte betonul proaspăt de izolație.' },
              { name: 'Polistiren extrudat', mm: 150, texture: 'xps', note: 'Doar plăci cu rezistența la compresiune cerută în proiect.' },
              { name: 'Hidroizolație', mm: 4, texture: 'membrane' },
              { name: 'Beton de egalizare', mm: 80, texture: 'concrete' },
              { name: 'Balast compactat', mm: 300, texture: 'gravel', note: 'Se compactează în straturi, nu dintr-o dată.' },
            ],
          },
        },
        {
          type: 'estimate',
          question: 'Radier pentru o casă de 10 x 8 m, gros de 25 cm. Câți metri cubi de beton intră, fără pierderi?',
          min: 5, max: 40, step: 1, unit: 'mc', answer: 20, tolerance: 2,
          why: '10 x 8 x 0,25 = 20 mc, adică vreo 3 autobetoniere. Tălpile aceleiași case, circa 44 m de fâșie cu 50 x 40 cm, cer aproape 9 mc. La tălpi mai adaugi însă elevația, centura și placa de pardoseală, deci diferența reală e mai mică.',
        },
        {
          type: 'text',
          title: 'Piloții: când terenul bun e departe',
          body: [
            'Uneori primii metri sunt turbă, mâl sau umplutură, iar stratul bun e prea jos ca să sapi până la el. Atunci greutatea coboară prin **piloți**: coloane de beton sau de oțel care ajung la stratul tare sau se țin prin frecare cu pământul.',
            'Peste piloți vin grinzi sau un radier. La o casă obișnuită piloții sunt excepția: cer utilaj special, calcul geotehnic serios și un buget pe măsură.',
          ],
        },
        {
          type: 'match',
          question: 'Potrivește situația cu soluția de la care pornești discuția.',
          pairs: [
            { left: 'Argilă tare la 1 m, uscat', right: 'Tălpi continue' },
            { left: 'Pământ slab, dar uniform', right: 'Radier' },
            { left: '5 m de umplutură sau turbă', right: 'Piloți' },
            { left: 'Pergolă ușoară în curte', right: 'Fundații izolate' },
          ],
          why: 'Sunt puncte de plecare, nu verdicte. Calculul și studiul geotehnic pot răsturna oricare dintre ele, mai ales în panta unui deal sau lângă o casă existentă.',
        },
        {
          type: 'choice',
          question: 'Constructorul spune: „Facem radier, e mai rapid”. Care e întrebarea cea mai utilă pentru el și pentru inginer?',
          options: [
            { text: 'Cât timp câștigăm față de tălpi?', correct: false, why: 'Bună de știut, dar câteva zile câștigate nu compensează o țeavă pusă greșit.' },
            { text: 'Putem renunța la armătură dacă îl facem mai gros?', correct: false, why: 'Betonul simplu crapă la întindere, iar radierul se încovoaie. Armătura nu se negociază.' },
            { text: 'Unde sunt trecute în plan scurgerile și trecerile prin placă?', correct: true, why: 'După turnare, o scurgere uitată înseamnă carotaj printr-o placă armată. Planul de instalații trebuie să existe înaintea radierului.' },
          ],
        },
        {
          type: 'facts',
          title: 'Bani și cantități, orientativ',
          rows: [
            { label: 'Radier complet', value: 'estimare, 400-600 lei/mp', note: 'O singură sursă de presă, din 2025. Cu săpătură, izolație, regia firmei și TVA poate trece de 1.000 lei/mp. Cere ofertă actuală.' },
            { label: 'Autobetonieră', value: 'cam 6-9 mc pe cursă' },
            { label: 'Rezervă de beton', value: '5-10% peste calcul', note: 'Șanțurile nu sunt niciodată perfect drepte.' },
            { label: 'Surpriză frecventă', value: 'apa în săpătură', note: 'Pompele, drenajul și betonul special pot ridica mult costul.' },
          ],
        },
        {
          type: 'order',
          question: 'Pune în ordine lucrările pentru o fundație cu tălpi continue.',
          items: [
            'Trasarea casei pe teren cu topograful',
            'Săpătura până la cota de fundare',
            'Verificarea terenului de către geotehnician',
            'Betonul de egalizare și montarea armăturii',
            'Turnarea tălpii, apoi a elevației și a centurii',
          ],
          why: 'Verificarea terenului stă între săpătură și beton pentru că doar atunci se vede pământul real. După turnare nu mai verifică nimeni nimic.',
        },
        {
          type: 'scenario',
          situation: 'Ai teren bun și uscat, casă parter de 110 mp. Inginerul propune tălpi continue. Un prieten insistă pe radier, „că așa se face acum”.',
          question: 'Cum decizi?',
          options: [
            { text: 'Trec pe radier fără recalcul, e mai modern', result: 'gresit', outcome: 'Radierul are altă armătură și altă pregătire a terenului. Fără proiect refăcut construiești altceva decât ce e autorizat.' },
            { text: 'Rămân la tălpi, dar cer o comparație de cost cu tot cu pardoseala', result: 'bun', outcome: 'Pe teren bun, tălpile sunt alegerea firească. Comparația corectă include placa de la parter și izolația ei, pentru că radierul le conține deja.' },
            { text: 'Rămân la tălpi și nu mai întreb nimic', result: 'merge', outcome: 'Soluția tehnică e bună. Pierzi doar șansa să afli dacă un radier izolat ar fi ieșit la un preț apropiat, cu mai puține etape.' },
          ],
        },
      ],
      remember: [
        'Teren bun la mică adâncime: tălpi continue. Teren slab, dar uniform: radier. Strat bun foarte jos: piloți.',
        'La radier, scurgerile se așază înainte de turnare și se verifică de două ori.',
        'Compară costul complet, cu placa parterului și izolația incluse.',
      ],
      sources: [
        { title: 'Cât costă fundația unei case de 100 mp', url: 'https://playtech.ro/2025/cat-costa-sa-faci-fundatia-unei-case-de-100-mp-in-2025-detalii-despre-materiale-si-etape/' },
        { title: 'Tipuri de sol și costuri de construcție', url: 'https://brig.ro/blog/tipuri-sol-costuri-constructie' },
        { title: 'Îndrumar de proiectare: fundații pe piloți (Universitatea Tehnică Iași)', url: 'https://florinbejan.ce.tuiasi.ro/wp-content/uploads/2020/05/TEMA-7_INDRUMAR.pdf' },
        { title: 'Îndrumar de proiectare: radiere (Universitatea Tehnică Iași)', url: 'https://florinbejan.ce.tuiasi.ro/wp-content/uploads/2020/04/TEMA-6-INDRUMAR.pdf' },
      ],
    },
    {
      id: 'fundatie-beton-bun',
      title: 'Cum recunoști un beton bun?',
      minutes: 11,
      goal: 'La final știi să citești o clasă de beton, să explici de ce apa în plus strică rezistența și să urmărești o turnare pe șantier.',
      steps: [
        {
          type: 'scenario',
          situation: 'Autobetoniera a venit cu C20/25 pentru centuri. Muncitorii spun că e prea vârtos și cer șoferului să bage vreo 100 de litri de apă în 5 mc.',
          question: 'Ce le spui?',
          options: [
            { text: 'E în regulă dacă îl amestecă bine după aceea', result: 'gresit', outcome: 'Sunt 20 de litri în plus pe metru cub. Producătorii estimează o pierdere de circa 2,5-3 N/mm² la fiecare 10 litri, deci pierzi cam o cincime din rezistență.' },
            { text: 'Sunăm la stație și întrebăm dacă pot trimite un aditiv', result: 'merge', outcome: 'Corect ca principiu, dar durează, iar betonul se întărește în cuvă. Merge doar dacă stația confirmă și răspunde repede.' },
            { text: 'Fără apă. Îl vibrăm corect și data viitoare comandăm o consistență mai fluidă', result: 'bun', outcome: 'Betonul se comandă cu lucrabilitatea potrivită. Stația o obține cu aditivi, fără să schimbe raportul dintre apă și ciment.' },
          ],
        },
        {
          type: 'text',
          title: 'Ce e betonul, de fapt',
          body: [
            'Betonul e piatră artificială: pietriș și nisip lipite cu o pastă de ciment și apă. Cimentul nu „se usucă”, ci reacționează chimic cu apa. Reacția se numește **hidratare**.',
            'Apa care nu intră în reacție rămâne în masă, apoi se evaporă și lasă pori. Mai mulți pori înseamnă mai puțină rezistență și drum deschis pentru umezeală și îngheț.',
          ],
        },
        {
          type: 'facts',
          title: 'Cum citești eticheta',
          rows: [
            { label: 'C20/25', value: '20 și 25 N/mm²', note: 'Rezistența la compresiune după 28 de zile, măsurată pe cilindru, respectiv pe cub.' },
            { label: 'C8/10 sau C12/15', value: 'egalizare, umpluturi', note: 'Nu ține structura.' },
            { label: 'C16/20, C20/25, C25/30', value: 'fundații, centuri, plăci', note: 'Clasa exactă e scrisă în proiect.' },
            { label: 'XC2', value: 'clasă de expunere', note: 'Beton umed, rareori uscat, cum e fundația îngropată. NE 012-1 cere aici raport de cel mult 0,60.' },
            { label: 'Raport apă/ciment', value: 'kg apă împărțit la kg ciment', note: '180 l la 300 kg înseamnă 0,60.' },
          ],
        },
        {
          type: 'choice',
          question: 'Rețeta are 300 kg de ciment și 180 de litri de apă pe metru cub, deci raport 0,60. Cineva mai toarnă 30 de litri. Cât devine raportul?',
          options: [
            { text: '0,60, pentru că betonul e tot atât', correct: false, why: 'Cimentul a rămas același, dar apa a crescut. Raportul se schimbă imediat.' },
            { text: '0,63', correct: false, why: 'Ai adăugat 30 de litri, nu 10. Calculează 210 împărțit la 300.' },
            { text: '0,70', correct: true, why: '210 / 300 = 0,70. Betonul curge frumos și se întărește mai slab, mai poros. De pe margine nu se vede nimic.' },
          ],
        },
        {
          type: 'lab',
          title: 'Laboratorul de beton',
          lab: 'beton',
          mission: 'Calculează talpa unei case: 44 m lungime, 50 cm lățime, 40 cm înălțime. Vezi câți metri cubi ies, apoi crește apa puțin câte puțin și urmărește ce se întâmplă cu raportul apă/ciment.',
        },
        {
          type: 'text',
          title: 'De ce îi trebuie armătură',
          body: [
            'Betonul e excelent la apăsare și slab la **întindere**, cam de zece ori mai slab. Când o placă se încovoaie, partea de jos se întinde. Acolo stă oțelul, care preia întinderea.',
            'Oțelul trebuie îmbrăcat complet în beton. Stratul acesta, numit **acoperire**, îl ferește de rugină și de foc. De aceea armătura stă pe distanțieri, nu direct pe pământ și nici ridicată cu mâna în timpul turnării.',
          ],
          figure: {
            kind: 'layers', direction: 'vertical', from: 'Fața de sus a tălpii', to: 'Pământ',
            layers: [
              { name: 'Beton', mm: 340, texture: 'concrete' },
              { name: 'Bare de oțel', mm: 14, texture: 'metal', note: 'Jos, unde talpa se întinde.' },
              { name: 'Acoperire cu beton', mm: 45, texture: 'concrete', note: 'Asigurată cu distanțieri. Valoarea o dă proiectul.' },
              { name: 'Beton de egalizare', mm: 50, texture: 'concrete' },
            ],
          },
        },
        {
          type: 'text',
          title: 'Betonul crește în rezistență săptămâni întregi',
          body: [
            'La 20 °C, un beton cu ciment obișnuit ajunge în prima săptămână la vreo trei sferturi din rezistența de la 28 de zile. La frig, reacția încetinește mult. Sub 5 °C și peste 30 °C se toarnă doar cu măsuri speciale.',
            'Dacă suprafața se usucă în primele zile, cimentul de acolo rămâne fără apă și betonul face praf și fisuri. De aceea se acoperă și, pe vreme caldă, se stropește. E singurul moment când **apa e bună: după întărire, nu înainte**.',
          ],
          figure: {
            kind: 'bars', title: 'Rezistența atinsă la 20 °C, calcul cu formula din Eurocod 2', unit: '% din valoarea la 28 de zile', best: 'high',
            rows: [
              { label: '3 zile', value: 60 },
              { label: '7 zile', value: 78 },
              { label: '14 zile', value: 90 },
              { label: '28 de zile', value: 100 },
            ],
          },
        },
        {
          type: 'order',
          question: 'Ziua turnării. Care e ordinea bună?',
          items: [
            'Verifici armătura, distanțierii și curățenia cofrajului',
            'Citești bonul de livrare: clasă, expunere, oră de plecare',
            'Torni în straturi, de la mică înălțime',
            'Vibrezi fiecare strat, ca să iasă aerul',
            'Nivelezi și acoperi suprafața',
            'O ții umedă în zilele următoare',
          ],
          why: 'Armătura se verifică prima, cu dirigintele de șantier de față, pentru că devine lucrare ascunsă. Bonul se citește înainte să curgă betonul, altfel îl poți doar regreta.',
        },
        {
          type: 'choice',
          question: 'De ce se vibrează betonul?',
          options: [
            { text: 'Ca să iasă aerul prins și să îmbrace complet barele', correct: true, why: 'Fără vibrare rămân goluri, numite segregări sau „cuiburi de pietriș”. Pe acolo intră apa și ruginește oțelul.' },
            { text: 'Ca să facă priză mai repede', correct: false, why: 'Viteza prizei ține de ciment, aditivi și temperatură. Vibrarea nu o grăbește.' },
            { text: 'Ca să urce apa la suprafață', correct: false, why: 'Apa urcă atunci când vibrezi prea mult, iar pietrișul cade la fund. E o greșeală, nu un scop.' },
          ],
        },
        {
          type: 'scenario',
          situation: 'E noiembrie. Placa peste parter s-a turnat acum 7 zile, cu nopți de 2-3 °C. Echipa vrea popii de sub placă pentru alt șantier.',
          question: 'Ce răspunzi?',
          options: [
            { text: 'Îi pot lua, au trecut 7 zile', result: 'gresit', outcome: 'Cele 7 zile sunt pentru vreme caldă. Normativul adaugă la termen zilele petrecute sub 5 °C. Scoasă prea devreme de pe popi, placa se poate îndoi definitiv sau ceda.' },
            { text: 'Luați jumătate, din loc în loc', result: 'gresit', outcome: 'O placă pe jumătate sprijinită lucrează altfel decât în proiect. Eșafodajul se scoate doar în ordinea aprobată.' },
            { text: 'Rămân până confirmă inginerul că s-a atins rezistența', result: 'bun', outcome: 'Decofrarea se decide după rezistența reală, cu probe sau după temperaturile măsurate, nu după calendar.' },
          ],
        },
      ],
      remember: [
        'Apa adăugată pe șantier face betonul mai comod și mai slab. Lucrabilitatea se comandă de la stație.',
        'Oțelul lucrează la întindere, dar numai dacă e îmbrăcat bine în beton.',
        'Betonul se ține umed după turnare, iar la frig are nevoie de mai mult timp.',
      ],
      sources: [
        { title: 'Excess water in concrete (Holcim)', url: 'https://www.holcim.com.au/products-and-services/tools-faqs-and-resources/do-it-yourself-diy/excess-water-in-concrete' },
        { title: 'Adding more water to ready-mixed concrete (Heidelberg Materials)', url: 'https://www.heidelbergmaterials.co.uk/en/ready-mixed-concrete/technical-information/adding-more-water' },
        { title: 'Betonul armat, curs (Universitatea Politehnica Timișoara)', url: 'https://www.ct.upt.ro/studenti/cursuri/dan/Beton_si_structuri_din_beton/4_Betonul%20armat.pdf' },
        { title: 'NE 012-1:2022, normativ pentru producerea betonului (Portal Legislativ)', url: 'https://legislatie.just.ro/Public/DetaliiDocumentAfis/264439' },
        { title: 'La cât timp după îngheț poți turna beton', url: 'https://newsweek.ro/timp-liber/la-cat-timp-dupa-inghet-poti-turna-beton-in-curte-ce-temperatura-trebuie-sa-fie-afara' },
      ],
    },
    {
      id: 'fundatie-apa-si-soclu',
      title: 'Cum ții apa departe de fundație?',
      minutes: 10,
      goal: 'La final știi să explici cele trei drumuri ale apei spre zid și să verifici hidroizolația, drenajul și soclul înainte să fie îngropate.',
      steps: [
        {
          type: 'choice',
          question: 'Într-o casă veche, peretele de la parter e ud până la vreo 80 cm de pardoseală, pe tot conturul. De unde vine apa cel mai probabil?',
          options: [
            { text: 'Din pământ, urcând prin zid', correct: true, why: 'Se numește igrasie, adică umezeală capilară. Zidul poros trage apa ca o cârpă cu un colț în găleată, dacă lipsește bariera orizontală.' },
            { text: 'De la acoperiș', correct: false, why: 'Apa din acoperiș lasă pete sus sau dâre pe verticală, nu o bandă egală jos.' },
            { text: 'Din aerul din cameră', correct: false, why: 'Condensul apare mai ales în colțuri reci și în spatele mobilei, rareori ca bandă continuă pe tot conturul.' },
          ],
        },
        {
          type: 'text',
          title: 'Trei drumuri, trei apărări',
          body: [
            'Apa ajunge la casă în trei feluri. **Urcă** din teren prin porii zidului. **Împinge lateral**, din pământul ud de lângă fundație. **Sare** de pe trotuar când plouă și udă baza peretelui.',
            'Fiecare drum are apărarea lui: bariera orizontală sub zid, hidroizolația verticală cu drenaj și soclul rezistent la apă. Una nu ține locul celeilalte.',
          ],
        },
        {
          type: 'match',
          question: 'Ce oprește fiecare?',
          pairs: [
            { left: 'Membrană orizontală sub zid', right: 'Apa care urcă prin capilaritate' },
            { left: 'Hidroizolație verticală', right: 'Umezeala laterală din pământ' },
            { left: 'Tub de drenaj', right: 'Apa care se adună la talpă' },
            { left: 'Soclu și trotuar în pantă', right: 'Stropii de ploaie' },
          ],
          why: 'Dacă știi ce drum are apa, știi și ce lipsește. Multe reparații eșuează pentru că tratează peretele pe interior, deși apa intră din altă parte.',
        },
        {
          type: 'text',
          title: 'Straturile pe fața îngropată',
          body: [
            'Pe beton vine întâi amorsa, care doar ajută aderența. Etanșarea o face membrana sau mortarul hidroizolant. Peste ea stă polistirenul extrudat, **XPS**, care nu se îmbibă și apără membrana de pietre.',
            'Polistirenul alb obișnuit nu e potrivit în pământ: absoarbe apă și își pierde din izolare. Folia cu crampoane merge spre exterior, ca strat de protecție. Singură, nu e hidroizolație.',
          ],
          figure: {
            kind: 'layers', direction: 'horizontal', from: 'Pământ', to: 'Interior',
            layers: [
              { name: 'Pietriș de drenaj', mm: 300, texture: 'gravel', note: 'Învelit în geotextil, ca să nu se înfunde.' },
              { name: 'Folie cu crampoane', mm: 8, texture: 'membrane', note: 'Protecție la umplere.' },
              { name: 'Polistiren extrudat', mm: 100, texture: 'xps', note: 'Lipit punctual, fără să străpungă membrana.' },
              { name: 'Hidroizolație', mm: 4, texture: 'membrane', note: 'Stratul care chiar oprește apa.' },
              { name: 'Perete de fundație', mm: 300, texture: 'reinforced' },
            ],
          },
        },
        {
          type: 'order',
          question: 'Pune în ordine lucrările pe exteriorul fundației, după decofrare.',
          items: [
            'Cureți betonul și repari golurile',
            'Aplici amorsa și o lași să se usuce',
            'Montezi hidroizolația, întărită la colțuri',
            'Lipești XPS-ul și pui folia de protecție',
            'Așezi tubul de drenaj în pietriș și geotextil',
            'Umpli cu pământ în straturi compactate',
          ],
          why: 'Umplutura vine ultima și se face pe rând, nu răsturnată din benă. O piatră care lovește membrana strică într-o secundă munca de o săptămână.',
        },
        {
          type: 'text',
          title: 'Drenajul: un drum mai ușor pentru apă',
          body: [
            'Tubul de drenaj e perforat și stă în pietriș, lângă talpă, niciodată săpat sub ea. Apa alege drumul ușor: intră în tub și pleacă, în loc să apese pe perete.',
            'Are nevoie de pantă continuă, **în jur de 1%**, și de un loc unde să se verse: cămin, șanț, puț. Un tub fără ieșire e doar o găleată lungă. Pe nisip uscat, drenajul poate lipsi. Pe argilă, unde apa stă, contează mult.',
          ],
        },
        {
          type: 'estimate',
          question: 'Tubul de drenaj merge 25 m de la un colț la căminul de evacuare, cu o pantă de 1%. Cu câți centimetri coboară?',
          min: 5, max: 100, step: 5, unit: 'cm', answer: 25, tolerance: 5,
          why: '1% înseamnă 1 cm la fiecare metru, deci 25 cm. De aici se vede de ce cota căminului se stabilește înainte de săpătură, nu după.',
        },
        {
          type: 'text',
          title: 'Soclul, zona cea mai lovită',
          body: [
            '**Soclul** e fâșia de perete imediat deasupra terenului. Primește stropi, zăpadă, noroi și lovituri. De aceea are izolație XPS și o tencuială sau placare care suportă apa.',
            'Un reper bun este să ții pardoseala și baza zidăriei cam la 30 cm deasupra terenului finit. Trotuarul coboară dinspre casă spre curte, cam 2 cm la fiecare metru.',
          ],
          figure: {
            kind: 'layers', direction: 'horizontal', from: 'Exterior', to: 'Interior',
            layers: [
              { name: 'Tencuială de soclu', mm: 8, texture: 'plaster', note: 'Rezistentă la stropi.' },
              { name: 'Polistiren extrudat', mm: 120, texture: 'xps', note: 'Se continuă cu izolația peretelui, fără întrerupere.' },
              { name: 'Hidroizolație ridicată din pământ', mm: 4, texture: 'membrane', note: 'Urcă peste nivelul terenului.' },
              { name: 'Centură și elevație', mm: 250, texture: 'reinforced' },
            ],
          },
        },
        {
          type: 'choice',
          question: 'Vrei terasa la același nivel cu livingul, fără prag. Ce trebuie rezolvat în primul rând?',
          options: [
            { text: 'Culoarea plăcilor, ca să pară un singur spațiu', correct: false, why: 'Frumos, dar apa nu ține cont de culoare. Întâi rezolvi scurgerea.' },
            { text: 'O rigolă în fața ușii și panta terasei spre curte', correct: true, why: 'Când renunți la diferența de nivel, pierzi apărarea naturală. O înlocuiești cu rigolă, pantă și etanșare racordată la tocul ușii.' },
            { text: 'Un covoraș absorbant la interior', correct: false, why: 'La o ploaie cu vânt, apa ajunge sub pardoseală, unde nu o mai vezi.' },
          ],
        },
        {
          type: 'scenario',
          situation: 'Hidroizolația e gata și arată bine. Mâine vine excavatorul să umple cu pământul din săpătură, plin de moloz și bolovani.',
          question: 'Ce faci azi?',
          options: [
            { text: 'Fotografiez fiecare latură, pun protecția și cer umplere în straturi, fără moloz lângă perete', result: 'bun', outcome: 'Pozele cu ruleta în cadru îți arată peste zece ani unde sunt tubul și căminul. Protecția și umplerea atentă salvează membrana.' },
            { text: 'Nimic, membrana e groasă', result: 'gresit', outcome: 'Un colț de beton o taie ușor. Afli peste câțiva ani, când repararea înseamnă să sapi din nou lângă casă.' },
            { text: 'Rog excavatoristul să aibă grijă', result: 'merge', outcome: 'Ajută, dar grija nu ține loc de XPS și folie de protecție. Bolovanul alunecă și cu cel mai atent operator.' },
          ],
        },
      ],
      remember: [
        'Apa urcă, împinge și sare. Fiecare drum cere altă apărare.',
        'Amorsa și folia cu crampoane nu sunt hidroizolație.',
        'Fotografiază tot ce urmează să fie îngropat.',
      ],
      sources: [
        { title: 'Tipuri de drenaj pentru siguranța fundației (Hornbach)', url: 'https://www.hornbach.ro/proiecte/solutii-eficiente-de-drenaj-pentru-fundatia-casei/' },
        { title: 'Hidroizolații la subsol și fundații', url: 'https://spotmedia.ro/stiri/magazin-si-stiinta/hidroizolatii-la-subsol-si-fundatii-solutii-reale-impotriva-infiltratiilor-si-mucegaiului' },
        { title: 'Hidroizolația fundației casei: tipuri și metode (Hornbach)', url: 'https://www.hornbach.ro/proiecte/hidroizolatia-fundatiei-casei-tipuri-metode/' },
        { title: 'Sigilarea peretelui exterior al subsolului (Hornbach)', url: 'https://www.hornbach.ro/proiecte/sigilarea-peretelui-exterior-al-subsolului/' },
      ],
    },
  ],
  glossary: [
    { term: 'Talpă continuă', def: 'Fâșie de beton sub pereții portanți, mai lată decât peretele.' },
    { term: 'Elevație', def: 'Peretele de fundație dintre talpă și parter.' },
    { term: 'Radier', def: 'Placă groasă de beton armat sub toată casa.' },
    { term: 'Pilot', def: 'Coloană îngropată care duce greutatea la un strat adânc sau o ține prin frecare.' },
    { term: 'Beton de egalizare', def: 'Strat subțire de beton simplu, pat curat pentru armătură. I se spune și beton de curățare.' },
    { term: 'Adâncime de îngheț', def: 'Până unde îngheață terenul în iernile grele. Talpa stă mai jos.' },
    { term: 'Tasare', def: 'Coborârea terenului sub greutatea casei. E periculoasă când e inegală.' },
    { term: 'Raport apă/ciment', def: 'Kilogramele de apă împărțite la kilogramele de ciment. Mai mic înseamnă beton mai rezistent.' },
    { term: 'Priză', def: 'Momentul în care betonul proaspăt își pierde lucrabilitatea și începe să se întărească.' },
    { term: 'Distanțier', def: 'Piesă mică ce ține armătura la distanță de cofraj sau de pământ.' },
    { term: 'Soclu', def: 'Partea de jos a peretelui exterior, imediat deasupra terenului.' },
    { term: 'Lucrare ascunsă', def: 'Lucrare care se acoperă, de exemplu armătura. Se verifică și se consemnează înainte.' },
  ],
}

export default m
