import type { Module } from '../types.ts'

const m: Module = {
  id: 'structura',
  title: 'Structura',
  summary: 'Scheletul casei: cum duce greutatea și cutremurul, din ce se poate face și ce nu ai voie să tai niciodată.',
  layer: 'structura',
  lessons: [
    {
      id: 'structura-cutremur-si-forte',
      title: 'Ce face un cutremur unei case?',
      minutes: 11,
      goal: 'La final știi să urmărești drumul forțelor într-o casă și să recunoști o formă bună pentru cutremur.',
      steps: [
        {
          type: 'choice',
          question: 'Stai în picioare într-un autobuz care frânează brusc. Ce seamănă cel mai bine cu ce simte o casă la cutremur?',
          options: [
            { text: 'Greutatea ta apasă mai tare în podea', correct: false, why: 'Există și mișcare verticală, dar casa e deja făcută să ducă apăsarea. Problema mare e alta.' },
            { text: 'Te lovește ceva din față', correct: false, why: 'Nimic nu lovește casa. Forța se naște chiar în masa ei, cu cât e mai grea, cu atât mai mare.' },
            { text: 'Corpul tău e tras în lateral, iar picioarele rămân pe loc', correct: true, why: 'La cutremur fuge pământul de sub casă, iar masa casei rămâne în urmă din inerție. Apar forțe orizontale, pe care pereții trebuie să le ducă până jos.' },
          ],
        },
        {
          type: 'text',
          title: 'Două drumuri ale forței',
          body: [
            '**Pe verticală**, greutatea coboară zi de zi: acoperiș, planșeu, pereți, fundație. **Pe orizontală**, cutremurul și vântul împing din lateral, rar, dar brutal.',
            'Planșeul de beton lucrează atunci ca un capac rigid: leagă pereții și împarte împingerea între ei. Inginerii îi spun **șaibă rigidă**. Fără el, fiecare perete se clatină pe cont propriu.',
          ],
          figure: {
            kind: 'sequence',
            steps: [
              { title: 'Terenul se mișcă', detail: 'Fundația pleacă odată cu el.' },
              { title: 'Masa rămâne în urmă', detail: 'Planșeele și acoperișul „trag” în sens opus.' },
              { title: 'Planșeul împarte forța', detail: 'O trimite spre pereții așezați pe direcția mișcării.' },
              { title: 'Pereții o duc jos', detail: 'Se încarcă în plan, ca niște cărți de joc puse pe cant.' },
              { title: 'Fundația o dă înapoi terenului', detail: 'Dacă legăturile au rezistat, casa rămâne întreagă.' },
            ],
          },
        },
        {
          type: 'facts',
          title: 'De ce contează atât în România',
          rows: [
            { label: '4 martie 1977', value: 'magnitudine Mw 7,4', note: 'Vrancea, la 94 km adâncime, după Institutul pentru Fizica Pământului.' },
            { label: 'Urmări', value: 'peste 1.500 de morți', note: 'Presa vorbește de peste 30.000 de locuințe prăbușite sau avariate.' },
            { label: 'Cutremurele din Vrancea', value: 'se simt pe suprafețe uriașe', note: 'Sunt adânci, deci zguduie puternic și la sute de kilometri, mai ales în sud și est.' },
            { label: 'Alte zone', value: 'Banat, Făgăraș, nord-vest', note: 'Cutremure de suprafață, mai locale. Nicio regiune nu e complet scutită.' },
          ],
        },
        {
          type: 'text',
          title: 'Ce înseamnă „zonă seismică”',
          body: [
            'Codul P100-1 dă fiecărei localități o valoare **ag**: accelerația terenului pentru care se proiectează, scrisă ca fracțiune din g. La 0,30 forța luată în calcul e cam de trei ori cât la 0,10, pentru aceeași casă pe același fel de teren.',
            'Codul tocmai se schimbă. Potrivit presei, **P100-1/2025** a apărut în Monitorul Oficial pe 21 decembrie 2026 și devine obligatoriu din 21 decembrie 2028. Până atunci ediția 2013 rămâne în uz, iar cea nouă se poate cere prin tema de proiectare.',
          ],
          figure: {
            kind: 'bars', title: 'Valori ag după P100-1/2013, trei exemple', unit: 'g', best: 'low',
            rows: [
              { label: 'Cluj-Napoca', value: 0.1 },
              { label: 'Botoșani', value: 0.2 },
              { label: 'București', value: 0.3 },
            ],
          },
        },
        {
          type: 'scenario',
          situation: 'Îți plac trei schițe pentru aceeași parcelă, într-o zonă cu seismicitate mare.',
          question: 'De la care pornești?',
          options: [
            { text: 'Casa în L, cu tot parterul din sticlă spre stradă', result: 'gresit', outcome: 'Un parter aproape fără pereți pe o latură se deformează mai mult decât etajul și răsucește casa. Se poate face doar cu o structură specială, mult mai scumpă.' },
            { text: 'Dreptunghi compact, cu pereții etajului peste cei de la parter', result: 'bun', outcome: 'Forma simplă, cu pereți echilibrați pe ambele direcții și continui pe verticală, e cea mai ieftină protecție. O obții din creion, nu din fier.' },
            { text: 'Casa în L, tratată ca două corpuri separate printr-un rost', result: 'merge', outcome: 'Rostul lasă fiecare corp să se miște singur. E corect, dar adaugă pereți dubli și detalii de etanșat la acoperiș și fațadă.' },
          ],
        },
        {
          type: 'text',
          title: 'Rama din beton care ține zidul',
          body: [
            'Zidăria duce bine apăsarea, dar se desface la întindere. De aceea se îmbracă în beton armat: **stâlpișori** pe verticală, la colțuri, la intersecții și lângă golurile mari, și **centuri** pe orizontală, la fiecare planșeu.',
            'Ordinea contează: întâi se zidește, apoi se toarnă stâlpișorul lipit de zid. Legătura se face cu dinți sau cu bare lăsate în rosturi, cum cere proiectul. Se numește **zidărie confinată**.',
          ],
          figure: {
            kind: 'sequence',
            steps: [
              { title: 'Mustăți din fundație', detail: 'Barele stâlpișorilor pornesc din centura fundației.' },
              { title: 'Zidul', detail: 'Se ridică nivelul, cu legăturile din proiect spre stâlpișori.' },
              { title: 'Stâlpișorii', detail: 'Se cofrează pe două fețe și se toarnă lipiți de zid.' },
              { title: 'Centura și placa', detail: 'Leagă tot nivelul de jur împrejur.' },
            ],
          },
        },
        {
          type: 'house',
          title: 'Caută rama de beton',
          layer: 'structura',
          body: [
            'Rotește casa și urmărește colțurile. Vezi cum verticalele și orizontalele formează cadre închise în jurul zidăriei?',
            'Verifică și golurile: un stâlpișor lângă o deschidere mare ține marginea zidului, care altfel ar fi primul loc care cedează.',
          ],
        },
        {
          type: 'match',
          question: 'Ce rol are fiecare piesă?',
          pairs: [
            { left: 'Stâlpișor', right: 'Ține zidul la colțuri și lângă goluri' },
            { left: 'Centură', right: 'Leagă pereții orizontal, la planșeu' },
            { left: 'Planșeu de beton', right: 'Împarte împingerea între pereți' },
            { left: 'Rost seismic', right: 'Lasă două corpuri să se miște separat' },
          ],
          why: 'Fiecare piesă e utilă doar legată de celelalte. O centură întreruptă de o scară sau de o fereastră înaltă e ca o curea cu catarama ruptă.',
        },
        {
          type: 'scenario',
          situation: 'Pe șantier, la un colț, stâlpișorul din planșă lipsește. Meșterul spune: „Zidul are 30 de centimetri, nu pică el”.',
          question: 'Cum reacționezi?',
          options: [
            { text: 'Accept, dacă pune plasă în tencuială', result: 'gresit', outcome: 'Plasa din tencuială ține tencuiala. Nu leagă pereții și nu poate înlocui o piesă din proiectul de structură.' },
            { text: 'Notez și întreb la următoarea vizită a dirigintelui', result: 'merge', outcome: 'Bine că ai observat, dar între timp zidul urcă și reparația se scumpește. Sună în aceeași zi.' },
            { text: 'Opresc zidăria acolo și cer dirigintelui și inginerului o soluție scrisă', result: 'bun', outcome: 'Colțul e punctul cel mai solicitat. Refacerea unui metru de zid acum costă puțin față de o consolidare.' },
          ],
        },
      ],
      remember: [
        'Cutremurul împinge din lateral, iar o casă mai grea atrage forțe mai mari.',
        'Formă simplă, pereți pe ambele direcții și continuitate pe verticală: cea mai ieftină siguranță.',
        'Stâlpișorii și centurile formează o ramă. Nu se sare peste niciunul.',
      ],
      sources: [
        { title: 'Codul de proiectare seismică P100-1/2013 (copie INFP)', url: 'https://mobee.infp.ro/images/content-images/Despre-cutremure/Efectele-cutremurelor/P100-1-2013.pdf' },
        { title: 'A fost aprobat noul cod de proiectare seismică (Alba24)', url: 'https://alba24.ro/noi-reguli-pentru-constructia-cladirilor-in-romania-a-fost-aprobat-noul-cod-de-proiectare-seismica-cand-devine-obligatoriu-1173934.html' },
        { title: 'Tabel cu valori ag pe localități (SCIA)', url: 'https://kc.scia.net/Help/rb/dynamics/seismic_spectrum/spectrum_rom/spectrum_rom.htm' },
        { title: 'Seismic Design Guide for Low-Rise Confined Masonry Buildings', url: 'https://www.world-housing.net/wp-content/uploads/2011/08/ConfinedMasonryDesignGuide82011.pdf' },
        { title: '49 de ani de la cutremurul din 4 martie 1977 (Digi24)', url: 'https://www.digi24.ro/stiri/actualitate/evenimente/49-de-ani-de-la-cutremurul-din-4-martie-1977-ce-s-a-schimbat-in-romania-in-aproape-cinci-decenii-3657351' },
      ],
    },
    {
      id: 'structura-ce-sistem-alegi',
      title: 'Zidărie, beton, lemn sau metal?',
      minutes: 10,
      goal: 'La final știi să compari patru sisteme de structură și să alegi unul pentru casa ta, cu motive.',
      steps: [
        {
          type: 'scenario',
          situation: 'Vrei o casă parter cu mansardă, 130 mp, într-un sat unde lucrează trei echipe bune de zidari și niciuna de lemn. Nu te grăbești.',
          question: 'Ce sistem pui primul pe listă?',
          options: [
            { text: 'Zidărie confinată', result: 'bun', outcome: 'Materialele și meseriașii sunt lângă tine, iar banca și cumpărătorii o cunosc. Calitatea depinde mult de echipă, iar tu ai de unde alege.' },
            { text: 'Panouri din lemn, cu firmă din alt județ', result: 'merge', outcome: 'Poate ieși o casă excelentă și rapidă. Verifici însă transportul, garanția și cine vine când ai o problemă peste doi ani.' },
            { text: 'Structură metalică, montată de o echipă de hale', result: 'gresit', outcome: 'O locuință nu e o hală. Punțile termice, vaporii și zgomotul cer detalii pe care o echipă de hale nu le face de obicei.' },
          ],
        },
        {
          type: 'text',
          title: 'Cine duce greutatea?',
          body: [
            'La **zidăria confinată**, pereții sunt structura. La **cadre din beton**, greutatea merge prin stâlpi și grinzi, iar cărămida doar închide. La **timber frame** o duc montanți subțiri din lemn, desi, întăriți cu plăci. La **CLT** o duc panouri masive din lemn încleiat.',
            'Structura metalică ușoară seamănă cu cea din lemn, dar montanții sunt profile din tablă zincată.',
          ],
        },
        {
          type: 'match',
          question: 'Cum recunoști sistemul pe șantier?',
          pairs: [
            { left: 'Zidărie confinată', right: 'Zid întâi, stâlpișori turnați după' },
            { left: 'Cadre din beton', right: 'Stâlpi și grinzi întâi, zid la urmă' },
            { left: 'Timber frame', right: 'Montanți deși și plăci OSB' },
            { left: 'CLT', right: 'Panouri mari de lemn, aduse cu macaraua' },
            { left: 'Metal ușor', right: 'Profile zincate prinse cu șuruburi' },
          ],
          why: 'Primele două arată la fel după tencuire, dar au reguli diferite. La cadre poți muta uneori un perete, la zidărie portantă aproape niciodată.',
        },
        {
          type: 'text',
          title: 'Lemnul: ușor, rapid, pretențios cu apa',
          body: [
            'O casă ușoară primește forțe mai mici la cutremur, iar peretele din lemn are izolația chiar în grosimea lui. Montajul durează săptămâni, nu luni.',
            'Dușmanul e umezeala închisă în perete. Pe interior stă o folie care frânează vaporii, lipită atent, iar pe exterior straturi care lasă peretele să se usuce. O folie găurită la prize strică tot calculul.',
          ],
          figure: {
            kind: 'layers', direction: 'horizontal', from: 'Exterior', to: 'Interior',
            layers: [
              { name: 'Tencuială subțire', mm: 8, texture: 'plaster' },
              { name: 'Izolație continuă', mm: 60, texture: 'mineralwool', note: 'Acoperă montanții și taie punțile termice.' },
              { name: 'OSB sau altă placă de contravântuire', mm: 15, texture: 'osb', note: 'Împiedică peretele să se strâmbe. Poziția ei o decide proiectul.' },
              { name: 'Montanți cu vată între ei', mm: 160, texture: 'mineralwool' },
              { name: 'Barieră de vapori', mm: 1, texture: 'membrane', note: 'Lipită la îmbinări și la treceri.' },
              { name: 'Spațiu pentru cabluri', mm: 50, texture: 'air', note: 'Ca prizele să nu găurească folia.' },
              { name: 'Gips-carton', mm: 13, texture: 'gypsum' },
            ],
          },
        },
        {
          type: 'text',
          title: 'Metalul ușor: precis, dar rece',
          body: [
            'Profilele zincate sunt drepte, ușoare și nu putrezesc. În schimb, oțelul conduce căldura de sute de ori mai bine decât lemnul. Fiecare montant devine un drum pentru frig, numit **punte termică**.',
            'De aceea izolația continuă pe exterior e obligatorie, nu opțională. Fără ea, pe pereți apar dungi reci și condens.',
          ],
          figure: {
            kind: 'bars', title: 'Cât de ușor trece căldura (lambda)', unit: 'W/mK', best: 'low',
            rows: [
              { label: 'Lemn', value: 0.13 },
              { label: 'Cărămidă cu goluri', value: 0.2 },
              { label: 'Beton armat', value: 1.74 },
              { label: 'Oțel', value: 50 },
            ],
          },
        },
        {
          type: 'choice',
          question: 'Un vânzător spune: „Casa din lemn e cu 30% mai ieftină la cheie”. Ce verifici prima dată?',
          options: [
            { text: 'Dacă modelul din poză are garaj', correct: false, why: 'Contează pentru suprafață, dar nu explică o diferență de 30% la același tip de casă.' },
            { text: 'Dacă lemnul e tratat împotriva focului', correct: false, why: 'Întrebare corectă pentru calitate, nu pentru comparația de preț.' },
            { text: 'Ce include oferta: fundație, instalații, finisaje, izolație', correct: true, why: 'Ofertele la roșu, semifinisat și la cheie se amestecă des. În presă, lemnul apare de la câteva sute la peste 1.000 de euro pe mp, tocmai din cauza asta.' },
          ],
        },
        {
          type: 'facts',
          title: 'Repere de cost și timp',
          rows: [
            { label: 'Casă la cheie, din zidărie', value: 'circa 1.000-1.550 euro/mp construit', note: 'Estimare 2026, cu firmă și TVA, ca în lecția despre buget. Presa dă și sume mai mici, de la 650 euro, adesea fără TVA sau cu lucrări lipsă.' },
            { label: 'Structură metalică ușoară', value: 'estimare, 300-600 lei/mp', note: 'Doar scheletul, după o singură platformă de oferte. Cere preț pe proiectul tău.' },
            { label: 'Panouri din lemn', value: 'zile sau săptămâni la montaj', note: 'Fabricarea și proiectul durează separat, uneori luni.' },
            { label: 'Fundația', value: 'aproape la fel la toate', note: 'Și casa ușoară coboară sub îngheț. Economia e mai mică decât pare.' },
          ],
        },
        {
          type: 'choice',
          question: 'Ce sistem îți dă cea mai mare libertate să muți pereți interiori peste zece ani?',
          options: [
            { text: 'Cadrele din beton cu pereți de compartimentare ușori', correct: true, why: 'Greutatea trece prin stâlpi și grinzi, deci pereții ușori se pot muta. Zidăria dintre stâlpi participă totuși la cutremur, așa că întrebi inginerul înainte.' },
            { text: 'Zidăria confinată cu pereți portanți deși', correct: false, why: 'Aici pereții sunt structura. Aproape orice mutare cere expertiză și consolidare.' },
            { text: 'Panourile CLT pe toți pereții', correct: false, why: 'Multe panouri interioare țin planșeul. Se pot decupa doar cu calcul.' },
          ],
        },
        {
          type: 'scenario',
          situation: 'Ai ales lemn. Firma are preț bun, dar când ceri detaliul barierei de vapori la prize și la ferestre, răspunsul e: „Le știu băieții”.',
          question: 'Ce faci?',
          options: [
            { text: 'Semnez, au referințe multe', result: 'gresit', outcome: 'Referințele arată case noi. Putregaiul din perete apare după câțiva ani, când lucrarea nu mai e proaspătă în memoria nimănui.' },
            { text: 'Cer detaliile desenate și un test de etanșeitate la aer', result: 'bun', outcome: 'Testul, numit Blower Door, măsoară pe unde scapă aerul cât timp mai poți repara. O firmă bună îl acceptă fără discuții.' },
            { text: 'Vizitez un șantier de-al lor aflat în lucru', result: 'merge', outcome: 'Vezi multe despre ordine și lipirea foliilor. Completează vizita cu detalii trecute în contract.' },
          ],
        },
      ],
      remember: [
        'Alege sistemul pentru care ai o echipă bună, nu doar materialul care îți place.',
        'Lemnul cere control strict al umezelii, metalul cere izolație continuă la exterior.',
        'Compară ofertele numai dacă au același stadiu și aceleași lucrări incluse.',
      ],
      sources: [
        { title: 'Cât costă o casă din lemn de 90 mp în 2026', url: 'https://playtech.ro/2026/cat-costa-sa-construiesti-o-casa-din-lemn-de-90-mp-in-2026-factorii-care-pot-ridica-pretul-final/' },
        { title: 'Cât costă să ridici o casă de 90 mp în 2026', url: 'https://playtech.ro/2026/cat-costa-sa-ridici-o-casa-de-90-de-mp-in-2026-costuri-complete/' },
        { title: 'Ce nu știi despre casele pe structură metalică', url: 'https://www.capital.ro/ce-nu-stii-despre-casele-pe-structura-metalica-adevarul-dincolo-de-mituri-si-reclame.html' },
        { title: 'Structuri metalice ușoare, prețuri orientative', url: 'https://brig.ro/structuri-metalice-usoare/deva' },
        { title: 'Casă pe structură de lemn: avantaje și dezavantaje', url: 'https://www.storia.ro/blog/ghid-amenajare/proiecte/casa-pe-structura-de-lemn-avantaje-dezavantaje' },
      ],
    },
    {
      id: 'structura-plansee-si-scari',
      title: 'Ce ține etajul și cum urci la el?',
      minutes: 9,
      goal: 'La final știi să alegi între planșeu din beton și din lemn și să verifici dacă o scară va fi comodă.',
      steps: [
        {
          type: 'estimate',
          question: 'De la pardoseala parterului la cea a etajului sunt 289 cm. Dacă fiecare treaptă urcă 17 cm, câte urcări ai?',
          min: 10, max: 25, step: 1, unit: 'urcări', answer: 17, tolerance: 1,
          why: '289 / 17 = 17. Numărul trebuie să iasă întreg, pentru că toate urcările trebuie să fie egale. Piciorul învață ritmul din primele trepte și se împiedică la cea diferită.',
        },
        {
          type: 'text',
          title: 'Scara comodă are o formulă',
          body: [
            'Regula veche: **două înălțimi plus o adâncime de treaptă fac un pas**, adică 62-64 cm. Cu înălțimea de 17 cm, adâncimea iese 63 - 34 = 29 cm. Urci fără să te gândești.',
            'Dacă micșorezi scara ca să câștigi loc, treptele ajung înalte și înguste. La urcare e obositor, la coborâre e periculos.',
          ],
          figure: {
            kind: 'bars', title: 'Lungimea pe orizontală a unei scări drepte, pentru 289 cm', unit: 'cm', best: 'none',
            rows: [
              { label: '17 urcări, trepte de 29 cm', value: 464 },
              { label: '16 urcări, trepte de 27 cm', value: 405 },
              { label: '15 urcări, trepte de 25 cm', value: 350 },
            ],
          },
        },
        {
          type: 'choice',
          question: 'Scara e gata turnată în beton, cu trepte perfect egale. Vin 2 cm de finisaj pe parter și pe trepte, dar 8 cm de șapă și parchet la etaj. Ce se întâmplă?',
          options: [
            { text: 'Ultima treaptă iese mai înaltă cu 6 cm', correct: true, why: 'Celelalte urcări rămân egale, pentru că fiecare treaptă crește cu 2 cm. Pardoseala etajului crește însă cu 8, deci ultima urcare are 6 cm în plus. Scara se calculează de la finisaj la finisaj.' },
            { text: 'Nimic, finisajul acoperă diferențele', correct: false, why: 'Finisajul nu acoperă, ci adaugă. Fiecare strat schimbă înălțimea.' },
            { text: 'Toate treptele devin mai joase', correct: false, why: 'Diferența nu se împarte singură la toate treptele. Se strânge la capete.' },
          ],
        },
        {
          type: 'text',
          title: 'Planșeul din beton',
          body: [
            'E o placă armată, sprijinită pe pereți și legată de centuri. Leagă casa la cutremur, oprește bine vocile și nu putrezește. E și grea: la 15 cm grosime, cam **375 kg pe metru pătrat**.',
            'Cere cofraj, popi și săptămâni de întărire. Pașii pe el se aud totuși jos. De aceea șapa se toarnă peste un strat elastic și nu atinge pereții. Se numește **șapă flotantă**.',
          ],
          figure: {
            kind: 'layers', direction: 'vertical', from: 'Etaj', to: 'Tavanul parterului',
            layers: [
              { name: 'Parchet', mm: 14, texture: 'parquet' },
              { name: 'Șapă', mm: 55, texture: 'screed', note: 'Nu atinge pereții: are bandă elastică pe contur.' },
              { name: 'Izolație la zgomot de pași', mm: 30, texture: 'mineralwool' },
              { name: 'Placă din beton armat', mm: 150, texture: 'reinforced', note: 'Exemplu. Grosimea vine din calcul.' },
              { name: 'Tencuială', mm: 10, texture: 'plaster' },
            ],
          },
        },
        {
          type: 'text',
          title: 'Planșeul din lemn',
          body: [
            'Grinzile stau la distanțe mici, cu placă rigidă deasupra și vată între ele. E ușor, se montează repede și uscat, bun la mansarde și case vechi unde pereții nu suportă o placă grea.',
            'Slăbiciunea lui e sunetul: e ușor, deci vibrează. Ajută tavanul prins elastic și greutate adăugată sus. La cutremur, trebuie prins serios de pereți, altfel grinzile alunecă de pe reazem.',
          ],
        },
        {
          type: 'match',
          question: 'Ce planșeu se potrivește?',
          pairs: [
            { left: 'Casă nouă din zidărie, cu etaj', right: 'Placă din beton armat' },
            { left: 'Casă timber frame', right: 'Grinzi de lemn cu placă rigidă' },
            { left: 'Pod nelocuit peste parter', right: 'Lemn, dacă îl acceptă calculul seismic' },
            { left: 'Clădire veche, pereți slabi', right: 'Soluție ușoară, după expertiză' },
          ],
          why: 'Planșeul trebuie să vorbească aceeași limbă cu pereții. O placă grea pe pereți slabi crește exact forța pe care vrei să o eviți.',
        },
        {
          type: 'house',
          title: 'Planșeele, din profil',
          layer: 'plansee',
          body: [
            'Evidențiază planșeele și caută golul scării. Golul întrerupe placa, de aceea marginile lui au armături sau grinzi în plus.',
            'Vezi și pe ce pereți se sprijină. Aceia sunt pereții pe care nu îi muți.',
          ],
        },
        {
          type: 'choice',
          question: 'Placa peste parter e turnată. Instalatorul vrea să treacă o scurgere de 11 cm chiar lângă un stâlp. Cine decide?',
          options: [
            { text: 'Instalatorul, știe pe unde merge țeava', correct: false, why: 'Știe traseul, dar nu știe ce bare taie. Lângă stâlp armătura e cea mai deasă și cea mai importantă.' },
            { text: 'Tu, dacă gaura e mai mică decât o palmă', correct: false, why: 'Mărimea nu spune totul. O gaură mică pusă prost poate fi mai rea decât una mare pusă bine.' },
            { text: 'Inginerul de structură, pe un desen cu armătura', correct: true, why: 'El poate muta trecerea cu câțiva centimetri sau prevede întărire. Ideal, golul se lasă înainte de turnare.' },
          ],
        },
        {
          type: 'scenario',
          situation: 'Casă din cărămidă cu etaj, zonă seismică puternică. Oferta cu planșeu de lemn e mai ieftină cu câteva mii de euro.',
          question: 'Ce alegi?',
          options: [
            { text: 'Lemn, fără să refac proiectul', result: 'gresit', outcome: 'Schimbi modul în care se împarte forța la cutremur. Proiectul de structură nu mai e valabil.' },
            { text: 'Beton, cum e în proiect', result: 'bun', outcome: 'La zidărie, placa rigidă leagă pereții și îi pune să lucreze împreună. Aici economia se plătește în siguranță și în zgomot.' },
            { text: 'Îl întreb pe inginer dacă lemnul se poate, cu recalcul', result: 'merge', outcome: 'Întrebarea e corectă. Pregătește-te să afli că legăturile și plăcile suplimentare consumă o bună parte din economie.' },
          ],
        },
      ],
      remember: [
        'Două înălțimi plus o adâncime de treaptă: 62-64 cm, toate urcările egale, măsurate la finisaj.',
        'La casele din zidărie, placa de beton leagă pereții. La casele din lemn, planșeul din lemn e firesc.',
        'Golurile prin placă se decid cu inginerul, de preferat înainte de turnare.',
      ],
      sources: [
        { title: 'Scări: înălțimea corectă a treptei (Hornbach)', url: 'https://www.hornbach.ro/proiecte/scari-flotante-inaltimea-corecta-a-treptei/' },
        { title: 'NP 063-2002, normativ pentru scări și rampe', url: 'https://arhitectura2tm2016.wordpress.com/wp-content/uploads/2015/10/normativ-privind-criteriile-de-performanta-specifice-rampelor-si-scarilor-pentru-circulatia-pietonala-in-constructii-indicativ-np-063-021.pdf' },
        { title: 'NP 057-02, normativul pentru locuințe: scări (Lege5)', url: 'https://lege5.ro/Gratuit/geztinrxgmya/siguranta-in-exploatare-normativ-3-cerinte-de-calitate-conditii-tehnice-criterii-si-niveluri-de-performanta-privind-proiectarea-constructiilor-de-locuinte?dp=geydsobugyytkmq' },
        { title: 'Izolația fonică pentru pardoseală (Hornbach)', url: 'https://www.hornbach.ro/proiecte/montajul-izolatiei-fonice-pentru-pardoseala/' },
        { title: 'Comparație între sistemele constructive', url: 'https://gadget.ro/comparatie-intre-sistemele-constructive-pentru-o-casa-zidarie-portanta-si-neportanta-lemn-si-structura-metalica-avantaje-si-dezavantaje/' },
      ],
    },
    {
      id: 'structura-ce-nu-tai',
      title: 'Ce nu ai voie să tai sau să spargi?',
      minutes: 9,
      goal: 'La final știi să recunoști elementele de structură, să oprești o lucrare periculoasă și să ceri actele potrivite.',
      steps: [
        {
          type: 'scenario',
          situation: 'Vrei bucătăria deschisă spre living. Între ele e un zid de 25 cm. Echipa de renovare zice că îl dă jos sâmbătă și pune o grindă metalică.',
          question: 'Ce răspunzi?',
          options: [
            { text: 'Sâmbătă e bine, dacă grinda e groasă', result: 'gresit', outcome: 'Grinda fără calcul, fără reazeme și fără sprijiniri e o speranță, nu o soluție. În plus, lucrarea e fără autorizație.' },
            { text: 'Facem doar un gol mai mic, cât o ușă', result: 'gresit', outcome: 'Și un gol mic scoate zid tocmai de unde se lucrează la cutremur. Dimensiunea nu te scutește de calcul.' },
            { text: 'Opresc tot până vine un inginer cu proiectul casei în mână', result: 'bun', outcome: 'El spune dacă zidul e portant și ce e posibil. Pe baza lui se fac expertiza, proiectul și autorizația.' },
          ],
        },
        {
          type: 'text',
          title: 'Semnele unui perete portant',
          body: [
            'Bănuiește-l dacă e gros de 20-25 cm sau mai mult, dacă e la fel la toate nivelurile, dacă pe el se sprijină planșeul sau dacă are grinzi care ajung la el.',
            'Niciun semn nu e dovadă. Un zid subțire poate susține ceva, iar unul gros poate doar să închidă. Răspunsul sigur vine din **planul de structură** și de la inginer.',
          ],
          figure: {
            kind: 'sequence',
            steps: [
              { title: 'Caută planurile', detail: 'Cartea tehnică a construcției, primăria sau vechiul proprietar.' },
              { title: 'Compară nivelurile', detail: 'Peretele continuă la etaj și în fundație?' },
              { title: 'Cheamă inginerul', detail: 'Poate cere un sondaj mic, ca să vadă din ce e făcut.' },
              { title: 'Aștepți verdictul scris', detail: 'Abia apoi vorbești cu echipa.' },
            ],
          },
        },
        {
          type: 'match',
          question: 'Ce cedează dacă tai piesa?',
          pairs: [
            { left: 'Stâlpișor', right: 'Zidul de la colț se desprinde' },
            { left: 'Centură', right: 'Pereții nu mai sunt legați' },
            { left: 'Buiandrug', right: 'Zidul de peste ușă cade' },
            { left: 'Partea de jos a unei grinzi', right: 'Planșeul se lasă' },
          ],
          why: 'Toate au ceva în comun: lucrează încordate și nu se vede. Casa poate sta ani întregi după o tăietură, până la primul cutremur mare.',
        },
        {
          type: 'choice',
          question: 'Electricianul face șanț orizontal, adânc, pe tot peretele portant, pentru cabluri. Care e problema?',
          options: [
            { text: 'Peretele devine mai subțire exact pe o linie', correct: true, why: 'Un șanț orizontal lung taie drumul forței verticale. La un zid de 25 cm, codul CR 6 lasă cel mult 1,5-2,5 cm pe orizontală. Traseele se fac pe verticală, frezate, puțin adânci, în limitele date de proiect.' },
            { text: 'Doar praful, se tencuiește la loc', correct: false, why: 'Tencuiala acoperă tăietura, dar nu reface secțiunea peretelui.' },
            { text: 'Cablurile nu au voie în pereți din cărămidă', correct: false, why: 'Au voie, în tub de protecție. Problema e cum și cât se taie.' },
          ],
        },
        {
          type: 'text',
          title: 'Găuri în grinzi și în placă',
          body: [
            'La o grindă, sus și jos sunt zonele cele mai solicitate. O crestătură în partea de jos a unei grinzi de lemn o slăbește mult mai mult decât pare. La beton, o gaură poate tăia armătura.',
            'Regula ta e simplă: **nu se taie nimic din grinzi, stâlpi, centuri și plăci fără acordul inginerului**. Nici pentru hotă, nici pentru scurgere, nici pentru aer condiționat.',
          ],
          figure: {
            kind: 'layers', direction: 'vertical', from: 'Pardoseala etajului', to: 'Tavanul parterului',
            layers: [
              { name: 'Beton', mm: 20, texture: 'concrete', note: 'Acoperirea barelor de sus.' },
              { name: 'Armătură sus', mm: 10, texture: 'metal', note: 'Lucrează mai ales peste reazeme și la console.' },
              { name: 'Beton', mm: 90, texture: 'concrete' },
              { name: 'Armătură jos', mm: 10, texture: 'metal', note: 'Ține mijlocul plăcii. Pe asta o taie carota pusă la întâmplare.' },
              { name: 'Beton', mm: 20, texture: 'concrete' },
            ],
          },
        },
        {
          type: 'facts',
          title: 'Legea, pe scurt',
          rows: [
            { label: 'Cadrul nou', value: 'Legea 169/2026', note: 'Codul amenajării teritoriului, urbanismului și construcțiilor, în vigoare din 25 august 2026. A înlocuit Legea 50/1991.' },
            { label: 'Pereți ușori, nestructurali', value: 'regim mai simplu', note: 'De regulă notificare la primărie. La bloc, doar pentru pereți ușori, demontabili. Un specialist confirmă întâi că peretele chiar nu e structural.' },
            { label: 'Structura', value: 'autorizație', note: 'Cu proiect și, la o clădire existentă, de regulă cu expertiză tehnică.' },
            { label: 'Fără autorizație', value: 'amendă de 50.000-1.000.000 de lei', note: 'Art. 357 din Cod. Dacă lucrarea nu poate fi regularizată, urmează desființarea ei.' },
          ],
        },
        {
          type: 'order',
          question: 'Vrei totuși un gol nou într-un perete portant. Care e ordinea corectă?',
          items: [
            'Expert tehnic atestat: se poate sau nu',
            'Proiect de consolidare de la inginer',
            'Autorizație de la primărie',
            'Sprijinirea provizorie a planșeului',
            'Desfacerea zidului și montarea întăririi',
            'Recepția și actele la cartea tehnică',
          ],
          why: 'Sprijinirea vine înaintea primei cărămizi scoase. Cele mai multe accidente se întâmplă când echipa sare de la idee direct la demolare.',
        },
        {
          type: 'choice',
          question: 'Pe un perete a apărut o fisură în diagonală, pornită din colțul ferestrei. E mai lată decât luna trecută. Ce faci întâi?',
          options: [
            { text: 'O umplu cu chit elastic și zugrăvesc', correct: false, why: 'Ascunzi singurul semn care îți arată că ceva se mișcă.' },
            { text: 'Pun plasă și retencuiesc camera', correct: false, why: 'Merge la fisuri fine de tencuială, care nu evoluează. Aici fisura crește, deci va reveni.' },
            { text: 'O fotografiez cu rigla, notez data și chem un inginer', correct: true, why: 'O fisură care crește înseamnă mișcare: tasare, structură slăbită sau altceva. Datele tale îl ajută să găsească motivul.' },
          ],
        },
        {
          type: 'scenario',
          situation: 'Vecinul de la etajul de sub tine a scos deja un perete. Tu locuiești deasupra și ai observat uși care se freacă de toc.',
          question: 'Care e pasul potrivit?',
          options: [
            { text: 'Anunț administrația și Inspectoratul în Construcții și cer verificarea unui inginer', result: 'bun', outcome: 'Structura e a tuturor. Dacă apar fisuri noi sau zgomote, ieșiți din zonă și sunați la 112.' },
            { text: 'Aștept, poate se așază', result: 'gresit', outcome: 'Ușile care se blochează brusc pot arăta că planșeul s-a lăsat. Timpul nu lucrează pentru tine.' },
            { text: 'Vorbesc cu el și îi cer actele', result: 'merge', outcome: 'Un început civilizat, dar nu suficient. Dacă nu are expertiză și autorizație, trebuie să anunți mai departe.' },
          ],
        },
      ],
      remember: [
        'Grosimea e un indiciu, planul de structură e dovada.',
        'Stâlpi, stâlpișori, centuri, grinzi, buiandrugi, plăci: nu se taie fără inginer.',
        'Expertiză, proiect, autorizație, sprijinire. Demolarea vine abia după.',
      ],
      sources: [
        { title: 'Legea 169/2026, textul Codului (art. 294, 301, 357)', url: 'https://lege5.ro/Gratuit/ge4tanjtgazti/codul-amenajarii-teritoriului-urbanismului-si-constructiilor' },
        { title: 'Lucrări la locuință fără autorizație și sancțiuni (Digi24)', url: 'https://www.digi24.ro/stiri/actualitate/social/ce-lucrari-pot-face-proprietarii-in-locuinta-fara-autorizatie-cand-devine-obligatorie-aprobarea-si-ce-sanctiuni-prevede-legea-3635215' },
        { title: 'Codul urbanismului a schimbat regulile', url: 'https://financiarul.ro/constructii/codul-urbanismului-a-schimbat-regulile-ce-trebuie-sa-stie-cine-vrea-sa-construiasca-in-2027/' },
        { title: 'Renovări fără autorizație în apartament (Alba24)', url: 'https://alba24.ro/renovari-fara-autorizatie-in-apartament-ce-interventii-pot-fi-realizate-legal-si-cand-este-nevoie-de-aprobarea-primariei-1153836.html' },
        { title: 'Ce pereți poți să spargi în apartament (Newsweek)', url: 'https://newsweek.ro/actualitate/ce-pereti-poti-sa-spargi-sau-sa-modifici-in-apartament-fara-sa-darami-blocul' },
      ],
    },
  ],
  glossary: [
    { term: 'Zidărie confinată', def: 'Zid portant prins într-o ramă de stâlpișori și centuri turnate după zidire.' },
    { term: 'Stâlpișor', def: 'Element vertical subțire din beton armat, lipit de zid, la colțuri, intersecții și goluri.' },
    { term: 'Centură', def: 'Bandă orizontală de beton armat care leagă pereții la nivelul planșeului.' },
    { term: 'Cadru', def: 'Stâlpi și grinzi legate rigid, care duc singure greutatea clădirii.' },
    { term: 'Șaibă rigidă', def: 'Planșeul care leagă pereții și împarte între ei forța cutremurului.' },
    { term: 'ag', def: 'Accelerația terenului folosită la proiectare, diferită de la o localitate la alta.' },
    { term: 'Rost seismic', def: 'Spațiu lăsat între două corpuri de clădire, ca să nu se lovească la cutremur.' },
    { term: 'Contravântuire', def: 'Piesă sau placă ce împiedică o structură din bare să se strâmbe lateral.' },
    { term: 'Popi', def: 'Stâlpi provizorii care țin cofrajul sau planșeul cât timp betonul se întărește.' },
    { term: 'Diriginte de șantier', def: 'Specialistul plătit de beneficiar, care verifică dacă se lucrează după proiect.' },
    { term: 'Expertiză tehnică', def: 'Document al unui expert atestat despre starea și siguranța unei clădiri existente.' },
  ],
}

export default m
