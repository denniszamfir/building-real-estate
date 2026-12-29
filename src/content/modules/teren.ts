import type { Module } from '../types.ts'

const m: Module = {
  id: 'teren',
  title: 'Terenul, actele și banii',
  summary: 'Tot ce se decide înainte de prima cupă de excavator: ce teren cumperi, ce acte ceri și în ce ordine, cine răspunde de ce și câți bani pregătești pe fiecare etapă.',
  layer: 'teren',
  lessons: [
    {
      id: 'teren-alegere-si-geotehnic',
      title: 'Ce verifici înainte să cumperi un teren?',
      minutes: 12,
      goal: 'La final știi ce acte să ceri înainte să cumperi un teren, cum afli ce e sub iarbă și cât din lot poate ocupa casa.',
      steps: [
        {
          type: 'scenario',
          situation: 'Găsești 500 mp la marginea orașului, cu 20% sub prețul zonei. Vânzătorul spune că e intravilan, are curentul la gard și „se construiește fără probleme”. Vrea avans până vineri.',
          question: 'Ce faci?',
          options: [
            { text: 'Dai avansul. Intravilan înseamnă că se poate construi.', result: 'gresit', outcome: 'Intravilan înseamnă doar că terenul e în limita localității. Poate avea interdicție de construire, drum prea îngust sau o zonă de protecție. Avansul se recuperează greu.' },
            { text: 'Ceri extrasul de carte funciară și cumperi dacă proprietarul e cel corect.', result: 'merge', outcome: 'E un pas obligatoriu, dar răspunde la o singură întrebare: al cui e și ce sarcini are. Nu îți spune ce ai voie să construiești și nici ce e sub iarbă.' },
            { text: 'Propui un antecontract condiționat de certificatul de urbanism și de studiul geotehnic.', result: 'bun', outcome: 'Așa afli ce permite primăria și cum e pământul înainte să plătești tot. Un vânzător corect acceptă de obicei, iar un notar știe să scrie condiția.' },
          ],
        },
        {
          type: 'text',
          title: 'Trei filtre, în ordinea costului',
          body: [
            'Începi cu verificarea cea mai ieftină. **Extrasul de carte funciară** arată proprietarul, suprafața și sarcinile: ipoteci, litigii, servituți (de exemplu dreptul vecinului de a trece pe la tine).',
            '**Certificatul de urbanism** vine de la primărie și spune ce se poate construi. **Studiul geotehnic** vine de la un inginer geotehnician și spune ce ține pământul. Dacă un filtru pică, nu mai plătești pentru următorul.',
          ],
          figure: { kind: 'sequence', steps: [
            { title: 'Mergi pe teren după ploaie', detail: 'Vezi unde băltește apa, cât de lat e drumul, ce fac vecinii și pe unde trec stâlpii.' },
            { title: 'Extras de carte funciară', detail: 'Proprietar, suprafață, sarcini. Compari cu planul cadastral și cu gardurile reale.' },
            { title: 'Certificat de urbanism', detail: 'POT, CUT, înălțime, retrageri, utilități, avize, restricții.' },
            { title: 'Costul utilităților', detail: 'Ceri în scris distanța și condițiile de racordare la curent, apă, canal, gaz.' },
            { title: 'Studiu geotehnic', detail: 'Foraj, probe, nivelul apei, recomandare de fundare.' },
          ] },
        },
        {
          type: 'facts',
          title: 'Cuvintele din certificatul de urbanism',
          rows: [
            { label: 'POT', value: 'Procentul de ocupare a terenului', note: 'Cât din teren poate acoperi casa, văzută de sus.' },
            { label: 'CUT', value: 'Coeficientul de utilizare', note: 'Suma suprafețelor tuturor nivelurilor împărțită la suprafața terenului.' },
            { label: 'Regim de înălțime', value: 'P, P+M, P+1E', note: 'Parter, parter cu mansardă, parter cu un etaj.' },
            { label: 'Retrageri', value: 'Distanțe față de stradă și vecini', note: 'Codul civil cere minimum 60 cm la perete fără ferestre și 2 m la ferestre cu vedere spre vecin. Regulamentul local cere des mai mult.' },
          ],
        },
        {
          type: 'estimate',
          question: 'Terenul are 500 mp, iar certificatul spune POT maxim 35%. Câți metri pătrați poate ocupa casa la sol, cu tot cu pereți?',
          min: 50, max: 400, step: 5, unit: 'mp', answer: 175, tolerance: 10,
          why: '500 × 0,35 = 175 mp amprentă construită. O casă doar pe parter ar avea cam 140-145 mp utili, fiindcă pereții ocupă și ei loc. Garajul și terasa acoperită intră de regulă tot aici.',
        },
        {
          type: 'text',
          title: 'Ce caută forajul în pământ',
          body: [
            'Casa nu stă pe iarbă, ci pe un strat bun de sub ea. Geotehnicianul forează, ia probe și notează straturile și apa subterană. Pentru o casă mică, un foraj de 5-6 m e adesea suficient, iar pe teren dificil se fac două sau trei. Numărul îl stabilește specialistul.',
            'Două pământuri cer atenție: **argila care se umflă și se contractă** cu umezeala și **loessul**, un praf gălbui care se tasează brusc când se udă. Nu fac terenul inutil, dar schimbă fundația și bugetul.',
          ],
          figure: { kind: 'layers', direction: 'vertical', from: 'Suprafața terenului', to: 'Capătul forajului, 6 m', layers: [
            { name: 'Pământ vegetal', mm: 400, texture: 'soil', note: 'Se îndepărtează. Conține rădăcini și putrezește, deci se tasează.' },
            { name: 'Argilă prăfoasă', mm: 1800, texture: 'soil', note: 'Aici ajunge de obicei talpa fundației, sub adâncimea de îngheț.' },
            { name: 'Nisip fin', mm: 1600, texture: 'sand' },
            { name: 'Pietriș cu nisip și apă', mm: 2200, texture: 'gravel', note: 'Apa apare la 3,8 m în acest exemplu.' },
          ] },
        },
        {
          type: 'text',
          title: 'De ce fundația coboară sub îngheț',
          body: [
            'Apa din pământ îngheață, își mărește volumul și împinge în sus. Dacă talpa fundației stă în zona care îngheață, casa e ridicată și lăsată inegal în fiecare iarnă, iar pereții crapă.',
            'Standardul STAS 6054-77 împarte România în zone de îngheț, de la 70 până la 110 cm. Valorile de mai jos sunt marginea adâncă a zonei, luate din studii locale. Cifra pentru lotul tău o dau studiul geotehnic și proiectantul, nu tabelele de pe internet.',
          ],
          figure: { kind: 'bars', title: 'Adâncime de îngheț orientativă', unit: 'cm', best: 'none', rows: [
            { label: 'Arad', value: 80 }, { label: 'București', value: 90 }, { label: 'Cluj', value: 90 }, { label: 'Iași', value: 90 }, { label: 'Bucecea, lângă Botoșani', value: 110 },
          ] },
        },
        {
          type: 'choice',
          question: 'Studiul arată apă subterană la 1,2 m. Ce se schimbă cel mai mult în proiect?',
          options: [
            { text: 'Nimic, apa se scoate cu pompa când sapi.', correct: false, why: 'Pompa te ajută în ziua săpăturii. Apa revine după aceea și rămâne lângă casă zeci de ani.' },
            { text: 'Casa trebuie făcută din lemn, ca să fie ușoară.', correct: false, why: 'Greutatea contează la capacitatea terenului, dar problema aici este umezeala și presiunea apei, indiferent de pereți.' },
            { text: 'Renunți la subsol, iar hidroizolația și drenajul devin decizii importante.', correct: true, why: 'Un subsol sub nivelul apei cere cuvă etanșă, scumpă și greu de reparat. Într-o casă obișnuită, varianta sănătoasă este parterul ridicat față de teren.' },
            { text: 'Terenul nu mai poate primi autorizație.', correct: false, why: 'Apa ridicată nu interzice construcția. O face mai scumpă și cere o soluție de fundare potrivită.' },
          ],
        },
        {
          type: 'house',
          title: 'Unde stă casa pe lot',
          layer: 'teren',
          body: [
            'Casa nu e încă aici. Sforile întinse între țăruși arată unde vin zidurile, iar pe marginea tăiată se văd straturile de pământ de sub iarbă.',
            'Lotul din imagine e plat. Pe unul în pantă, diferența de nivel se plătește în beton, ziduri de sprijin și pământ cărat. La două loturi asemănătoare, cel aproape plat, cu front lat la stradă, e de obicei cel mai ieftin de construit.',
          ],
        },
        {
          type: 'match',
          question: 'Ce document răspunde la fiecare întrebare?',
          pairs: [
            { left: 'Are terenul ipotecă?', right: 'Extras de carte funciară' },
            { left: 'Pot face etaj?', right: 'Certificat de urbanism' },
            { left: 'La ce adâncime fundez?', right: 'Studiu geotehnic' },
            { left: 'Unde e exact limita?', right: 'Plan topografic' },
          ],
          why: 'Fiecare document acoperă un singur risc. Un teren cu acte perfecte poate avea umplutură de 3 m, iar un pământ excelent poate avea interdicție de construire.',
        },
        {
          type: 'scenario',
          situation: 'Ai două variante la preț egal. A: 600 mp, front de 11 m, toate utilitățile la gard. B: 500 mp, front de 20 m, curent la gard, iar apa și canalizarea la 150 m.',
          question: 'Regulamentul cere 3 m față de ambele limite laterale. Cum alegi?',
          options: [
            { text: 'A, pentru că are mai mulți metri și utilități.', result: 'gresit', outcome: 'Scazi 3 + 3 m din 11 și rămâi cu o casă lată de 5 m la exterior, deci cam 4 m în interior. Metrii mulți sunt în spate, unde nu te ajută la plan.' },
            { text: 'B, după ce afli în scris costul racordurilor.', result: 'bun', outcome: 'Un front de 20 m lasă 14 m pentru casă, adică libertate la plan și la lumină. Costul racordurilor poate fi mare, dar îl poți afla înainte și îl negociezi din preț.' },
            { text: 'B imediat, fiindcă puțul și fosa rezolvă tot.', result: 'merge', outcome: 'Pot fi soluții, dar au și ele condiții și distanțe de respectat, iar primăria poate cere racordarea la rețea. Verifici înainte, nu după.' },
          ],
        },
      ],
      remember: [
        'Verifici în ordinea costului: vizită, carte funciară, certificat de urbanism, geotehnic.',
        'POT îți dă amprenta la sol, iar lățimea lotului minus retrageri îți dă casa reală.',
        'Studiul geotehnic costă puțin față de o fundație greșită, deci îl faci înainte de proiect, ideal înainte de cumpărare.',
      ],
      sources: [
        { title: 'Kehaiyan: ce verifici când cumperi teren', url: 'https://kehaiyan.ro/ce-verifici-cand-cumperi-teren/' },
        { title: 'Brig: studiu geotehnic, prețuri și foraje', url: 'https://brig.ro/studiu-geotehnic/timisoara' },
        { title: 'Metodic: adâncimea de îngheț după STAS 6054', url: 'https://metodic.ro/calculatoare/adancime-inghet' },
        { title: 'Applied Sciences, 2024: îngheț de 70-80 cm la Arad, după STAS 6054/77', url: 'https://www.mdpi.com/2076-3417/14/7/3086' },
        { title: 'Primăria Iași, memoriu PUZ: îngheț de 90 cm', url: 'https://www.primaria-iasi.ro/dm_iasi/hotarari.nsf/201AA3A67F230CC7C2258AEF004A4B62/$FILE/MEMORIU%20PUZ%20Obregia.pdf' },
        { title: 'București, documentație publică: îngheț de 80-90 cm', url: 'https://doc.pmb.ro/monitorul_oficial/2025/11/CLS_6/HCLS6_232.pdf' },
        { title: 'UTCN, articol: îngheț de 80-90 cm la Cluj-Napoca', url: 'https://oldconstructii.utcluj.ro/ActaCivilEng/download/atn/ATN2014(2)_7.pdf' },
        { title: 'Primăria Bucecea: îngheț de 100-110 cm', url: 'https://primariabucecea.ro/wp-content/uploads/2024/09/PRIMARIE-BUCECEA-R01-A3.pdf' },
        { title: 'Codul civil, art. 612: 60 cm față de hotar', url: 'https://lege5.ro/gratuit/gi2tsmbqhe/distanta-si-lucrarile-intermediare-cerute-pentru-anumite-constructii-lucrari-si-plantatii-codul-civil?dp=gu3dmnbyhaytg' },
        { title: 'Codul civil, art. 615: 2 m la fereastra de vedere', url: 'https://lege5.ro/Gratuit/gi2tsmbqhe/art-615-distanta-minima-pentru-fereastra-de-vedere-codul-civil?dp=gu3dmnbyhazdo' },
      ],
    },
    {
      id: 'teren-acte-in-ordine',
      title: 'În ce ordine obții actele pentru o casă?',
      minutes: 12,
      goal: 'La final știi să pui în ordine actele, de la certificatul de urbanism la intabulare, după regulile de la finalul lui 2026.',
      steps: [
        {
          type: 'estimate',
          question: 'Ai depus dosarul complet pentru autorizația de construire. În cel mult câte zile calendaristice trebuie să primești răspunsul, în procedura normală?',
          min: 5, max: 120, step: 5, unit: 'zile', answer: 30, tolerance: 5,
          why: 'Termenul e de cel mult 30 de zile calendaristice de la dosarul complet. „Complet” e cuvântul greu: avizele, studiile și proiectul se întind de obicei pe câteva luni înainte de depunere.',
        },
        {
          type: 'text',
          title: 'Legea s-a schimbat în august 2026',
          body: [
            'Pe multe site-uri vei citi despre Legea 50/1991. Din 25 august 2026 ea a fost înlocuită de **Codul amenajării teritoriului, urbanismului și construcțiilor** (Legea 169/2026). Certificatele de urbanism emise înainte rămân valabile, iar autorizația se dă în baza avizelor cerute prin ele (art. 582).',
            'S-au schimbat și numele. Vechiul **DTAC**, dosarul tehnic pentru autorizație, se numește acum **PAC**, proiectul pentru autorizarea construirii. Constructorii vor spune DTAC încă mult timp, deci e bine să le știi pe ambele. Legea e nouă și se poate modifica, așa că verifici forma la zi la primărie.',
          ],
        },
        {
          type: 'text',
          title: 'Drumul întreg, dintr-o privire',
          body: ['Fiecare act îl pregătește pe următorul. Certificatul de urbanism îți spune ce avize îți trebuie, avizele se cer pe baza proiectului, dosarul complet aduce autorizația, iar autorizația face posibilă recepția. Dacă sari un pas, te întorci la el mai târziu, pe bani mai mulți.'],
          figure: { kind: 'sequence', steps: [
            { title: 'Certificat de urbanism', detail: 'Cel mult 15 zile lucrătoare pentru construire. Valabil 12-36 de luni, cât scrie primăria.' },
            { title: 'Studii de teren', detail: 'Topografic și geotehnic, pe care se sprijină proiectul.' },
            { title: 'PAC și avize', detail: 'Proiectul pentru autorizare, fostul DTAC. Pe baza lui ceri avizele din certificat.' },
            { title: 'Autorizație de construire', detail: 'Cel mult 30 de zile de la dosarul complet. Ai 3 ani să începi, iar termenul nu se prelungește.' },
            { title: 'Proiect tehnic și anunț de începere', detail: 'Fără proiect tehnic nu ai voie să începi. Apoi anunți primăria și Inspectoratul de Stat în Construcții.' },
            { title: 'Execuție cu diriginte', detail: 'Controale pe faze și procese-verbale pentru ce se acoperă.' },
            { title: 'Recepție și intabulare', detail: 'Proces-verbal cu reprezentantul primăriei, apoi înscriere în cartea funciară.' },
          ] },
        },
        {
          type: 'choice',
          question: 'Ai certificatul de urbanism în mână, iar vecinul zice că poți turna fundația. Are dreptate?',
          options: [
            { text: 'Da, dacă respecți retragerile scrise în el.', correct: false, why: 'Certificatul doar te informează ce reguli are terenul. Fundația turnată acum este construcție fără autorizație.' },
            { text: 'Nu, certificatul informează, dar nu dă drept de construire.', correct: true, why: 'Dreptul de a executa lucrări vine din autorizație sau, în câteva cazuri limitate, din procedura de notificare.' },
            { text: 'Da, dar numai fundația, nu și pereții.', correct: false, why: 'Nu există „doar fundația”. Lucrările fără autorizație se amendează cu 50.000-1.000.000 de lei (art. 357).' },
          ],
        },
        {
          type: 'facts',
          title: 'Cazul special: casa pe notificare',
          rows: [
            { label: 'Unde', value: 'Intravilan rural, în afara zonelor protejate', note: 'Nu în oraș.' },
            { label: 'Ce casă', value: 'O singură locuință, parter, fără subsol, cel mult 150 mp desfășurați', note: 'Legea admite și demisol cu parter. Mansarda sau etajul din proiect te trimit la autorizație.' },
            { label: 'Ce proiect', value: 'Proiect-tip oficial sau proiect individual avizat', note: 'Avizul e al arhitectului-șef al județului, iar proiectul respectă ghidul de arhitectură rurală al zonei (art. 294).' },
            { label: 'Când începi', value: '15 zile lucrătoare, apoi încă 15 zile calendaristice', note: 'Primăria poate cere clarificări sau autorizație. Notificarea e valabilă 3 ani.' },
            { label: 'Ce rămâne', value: 'Studiu geotehnic, topografic și recepție', note: 'Pământul și cutremurul nu știu că ai doar notificare.' },
          ],
        },
        {
          type: 'scenario',
          situation: 'Familia ta vrea o casă de 130 mp pe un teren din sat: parter și mansardă locuibilă. Cineva din familie a auzit că „la țară nu mai trebuie autorizație”.',
          question: 'Pe ce drum mergi?',
          options: [
            { text: 'Autorizație de construire, întrebând primăria ce documentație simplificată acceptă.', result: 'bun', outcome: 'Mansarda te scoate din procedura de notificare. Pentru unele case rurale există documentație simplificată, dar tot cu autorizație.' },
            { text: 'Notificare, pentru că ai sub 150 mp.', result: 'gresit', outcome: 'Suprafața e doar una dintre condiții. Casa trebuie să fie pe parter. Riști o construcție fără acte, greu de vândut și de intabulat.' },
            { text: 'Notificare pentru parter, iar mansarda o amenajezi mai târziu.', result: 'gresit', outcome: 'Legea permite pe notificare amenajarea unui pod existent, fără volum nou și fără consolidare. Dar dacă o plănuiești de la început, ocolești regula, iar scara și planșeul nu vor fi gândite pentru ea.' },
          ],
        },
        {
          type: 'order',
          question: 'Pune în ordine actele unei case cu autorizație.',
          items: ['Certificat de urbanism', 'Studiu geotehnic și topografic', 'PAC, cu avizele cerute', 'Autorizație de construire', 'Anunț de începere a lucrărilor', 'Recepție la terminarea lucrărilor'],
          why: 'Certificatul stabilește regulile, studiile intră în proiect, avizele se dau pe proiect, iar dosarul aduce autorizația. Anunțul de începere contează mult: de la el, autorizația rămâne valabilă pe toată durata de execuție înscrisă în ea.',
        },
        {
          type: 'text',
          title: 'Ce semnezi la final',
          body: [
            '**Recepția la terminarea lucrărilor** e vizita în care o comisie, cu un reprezentant al primăriei, compară casa cu proiectul autorizat. La procesul-verbal se atașează și certificatul de performanță energetică. O construcție fără autorizație nu poate fi recepționată.',
            'Cu procesul-verbal ceri certificatul de atestare a edificării, iar cadastristul înscrie casa în cartea funciară. Fără acest pas, pentru bancă și notar ai doar un teren.',
          ],
          figure: { kind: 'bars', title: 'Termene maxime ale primăriei', unit: 'zile', best: 'low', rows: [
            { label: 'Autorizație în regim de urgență (lucrătoare)', value: 7 }, { label: 'Certificat pentru construire (lucrătoare)', value: 15 }, { label: 'Autorizație, normal (calendaristice)', value: 30 },
          ] },
        },
        {
          type: 'match',
          question: 'Ce rol are fiecare?',
          pairs: [
            { left: 'Certificat de urbanism', right: 'Te informează' },
            { left: 'PAC', right: 'Descrie casa pentru aprobare' },
            { left: 'Autorizație', right: 'Îți dă voie să construiești' },
            { left: 'Proiect tehnic', right: 'Spune cum se execută' },
            { left: 'Recepție', right: 'Confirmă că e gata' },
          ],
          why: 'Greșeala clasică e să ceri ofertă de la constructor doar pe planurile de autorizare. Ele arată ce casă iese, dar nu toate detaliile de armare și montaj. Oferta serioasă se face pe proiectul tehnic.',
        },
      ],
      remember: [
        'Din 25 august 2026 se aplică Legea 169/2026, iar DTAC a devenit PAC.',
        'Certificatul de urbanism informează. Doar autorizația sau notificarea acceptată îți dă voie să începi.',
        'Casa se termină juridic la recepție și intabulare, nu când te muți în ea.',
      ],
      sources: [
        { title: 'Legea 169/2026, textul Codului (art. 253-310, 357, 582)', url: 'https://lege5.ro/Gratuit/ge4tanjtgazti/codul-amenajarii-teritoriului-urbanismului-si-constructiilor' },
        { title: 'Hauze: autorizație de construire casă 2026, pași și termene', url: 'https://hauze.ro/autorizatie-de-construire-casa' },
        { title: 'SmartAC: certificatul de urbanism în 2026', url: 'https://smartac.ro/certificat-de-urbanism.html' },
        { title: 'Academia de Construcții: casa de 150 mp în mediul rural', url: 'https://academiadeconstructii.ro/articole/casa-150-mp-mediul-rural-notificare/' },
        { title: 'Expert Intabulare: acte pentru o casă nouă', url: 'https://expert-intabulare.ro/ghid/acte-necesare-intabulare-casa.html' },
      ],
    },
    {
      id: 'teren-echipa',
      title: 'Cine răspunde de casa ta?',
      minutes: 10,
      goal: 'La final știi să alegi echipa și pe cine suni când apare o problemă pe șantier.',
      steps: [
        {
          type: 'scenario',
          situation: 'Betonul la planșeu se toarnă mâine la 8. Meșterul îți spune că a pus armătura mai rar decât în plan, „că e destul, așa am făcut la toate casele”.',
          question: 'Pe cine suni în seara asta?',
          options: [
            { text: 'Nu suni. Echipa are experiență și betonul e deja comandat.', result: 'gresit', outcome: 'După turnare nu mai vezi și nu mai repari ieftin. Un planșeu slab armat poate fisura, iar la cutremur devine un risc real.' },
            { text: 'Dirigintele de șantier, care verifică și îl contactează pe inginerul structurist.', result: 'bun', outcome: 'Dirigintele lucrează pentru tine și poate opri turnarea. Structuristul e cel care poate accepta sau respinge o schimbare de armare. Amânarea costă o zi, nu o casă.' },
            { text: 'Arhitectul, pentru că el a făcut proiectul.', result: 'merge', outcome: 'Arhitectul te va trimite la structurist. Nu greșești, dar pierzi timp exact când nu ai. Armătura ține de inginerul de structuri.' },
          ],
        },
        {
          type: 'text',
          title: 'Cine desenează casa',
          body: [
            '**Arhitectul** transformă viața ta în plan: camere, lumină, volum, acte. De obicei el coordonează proiectul. **Inginerul structurist** calculează ce ține casa în picioare: fundație, stâlpi, planșee, comportarea la cutremur.',
            '**Inginerii de instalații** dimensionează electricitatea, apa, canalizarea și încălzirea. Mulți proprietari sar peste ei și lasă meșterul „să le tragă cum știe”. Atunci țevile apar unde trebuia o grindă, iar centrala e aleasă din ochi.',
          ],
          figure: { kind: 'sequence', steps: [
            { title: 'Arhitect', detail: 'Plan, volum, lumină, coordonarea proiectului.' },
            { title: 'Geotehnician', detail: 'Descrie terenul, cu recomandare de fundare.' },
            { title: 'Structurist', detail: 'Calculează fundația, armarea și planșeele pe datele primite.' },
            { title: 'Instalatori proiectanți', detail: 'Dimensionează circuite, țevi și căldură pe planul final.' },
            { title: 'Verificator atestat', detail: 'Obligatoriu de la clasa CC2 în sus. La casa cu parter sau un etaj (CC1) îl poți cere tu.' },
          ] },
        },
        {
          type: 'match',
          question: 'Cui îi pui întrebarea?',
          pairs: [
            { left: 'Pot scoate peretele acesta?', right: 'Inginer structurist' },
            { left: 'Unde pun fereastra mare?', right: 'Arhitect' },
            { left: 'Ce putere are pompa de căldură?', right: 'Inginer de instalații' },
            { left: 'S-a pus izolația ca în proiect?', right: 'Diriginte de șantier' },
          ],
          why: 'Întrebarea pusă omului greșit primește totuși un răspuns. Aici e pericolul: zidarul îți va spune și el dacă se poate scoate peretele.',
        },
        {
          type: 'text',
          title: 'Doi oameni care par la fel, dar nu sunt',
          body: [
            '**Dirigintele de șantier** e autorizat de Inspectoratul de Stat în Construcții și lucrează pentru tine. Verifică materialele, lucrările care se acoperă și respectarea proiectului. **Responsabilul tehnic cu execuția** (RTE) lucrează pentru constructor și răspunde de calitate din partea lui.',
            'Aceeași persoană nu poate avea ambele roluri pe șantierul tău, fiindcă s-ar controla singură. Pentru casele cu autorizație, dirigintele este obligatoriu. În Codul din august 2026 nu apare o excepție pentru casele simple de la sat.',
          ],
        },
        {
          type: 'choice',
          question: 'Constructorul îți oferă „diriginte inclus în preț, băiatul nostru”. Ce e greșit?',
          options: [
            { text: 'Nimic, plătești o dată și scapi de o grijă.', correct: false, why: 'Un diriginte plătit de constructor are motive să închidă ochii. Tu ai nevoie de cineva care să îi deschidă.' },
            { text: 'E prea scump față de unul găsit de tine.', correct: false, why: 'Prețul nu e problema principală. Dependența față de cel controlat este.' },
            { text: 'Dirigintele trebuie să fie independent de constructor și ales de tine.', correct: true, why: 'Îl contractezi și îl plătești separat, apoi verifici autorizația lui și domeniul. Ceri să îți raporteze direct ție, cu poze.' },
          ],
        },
        {
          type: 'facts',
          title: 'Cât costă și ce ceri în contract',
          rows: [
            { label: 'Proiect complet', value: 'Aproximativ 50-190 lei/mp construit', note: 'Media ofertelor e pe la 130 lei/mp. Întrebi dacă include structura, instalațiile și proiectul tehnic.' },
            { label: 'Studiu geotehnic', value: 'De obicei 800-2.500 lei', note: 'Pentru o casă obișnuită. Pe teren dificil poate ajunge la 5.000 lei.' },
            { label: 'Diriginte', value: 'De obicei 1-3% din valoarea lucrărilor', note: 'Alții cer tarif lunar sau pe vizită. Ceri ofertă, cu numărul de vizite scris în contract.' },
            { label: 'Vizite obligatorii în contract', value: 'La fazele care se acoperă', note: 'Fundație, armături, hidroizolație, instalații înainte de tencuială.' },
          ],
        },
        {
          type: 'house',
          title: 'Partea pe care nu o decizi tu',
          layer: 'structura',
          body: ['Stâlpii, grinzile, centurile și pereții portanți sunt calculați de structurist. Tu poți cere o deschidere mai mare sau o fereastră pe colț, iar inginerul îți spune cu ce preț se poate. Poți muta mobila singur, dar nu și un perete.'],
        },
        {
          type: 'text',
          title: 'Garanția: cât răspund după ce pleacă',
          body: [
            'Procesul-verbal de recepție pornește ceasul. Pentru o casă cu parter sau cu un etaj (clasa CC1), legea cere garanție de minimum **1 an**. La clasa CC2, unde intră blocurile, minimul e de 3 ani. Poți negocia mai mult în contract, și merită.',
            'Pentru vicii ascunse răspunderea merge la 10 ani, iar pentru structura de rezistență pe toată durata de existență a construcției. De aceea păstrezi **cartea tehnică**: proiect, certificate de materiale, procese-verbale, poze.',
          ],
          figure: { kind: 'bars', title: 'Cât timp poți cere socoteală', unit: 'ani', best: 'high', rows: [
            { label: 'Garanție minimă legală, casă P sau P+1', value: 1 }, { label: 'Vicii ascunse', value: 10 }, { label: 'Structura (durata casei, aici 50 de ani)', value: 50 },
          ] },
        },
        {
          type: 'order',
          question: 'În ce ordine îți construiești echipa?',
          items: ['Arhitect', 'Geotehnician și topograf', 'Structurist și ingineri de instalații', 'Diriginte de șantier', 'Constructor'],
          why: 'Arhitectul te ajută încă de la alegerea terenului. Dirigintele vine înaintea constructorului, ca să citească ofertele și contractul alături de tine. Mulți fac invers și îl caută după primul conflict.',
        },
        {
          type: 'scenario',
          situation: 'Vrei să economisești și te gândești ce poți face cu mâna ta la casa nouă.',
          question: 'Ce variantă e sănătoasă?',
          options: [
            { text: 'Zugrăveli, parchet, montat mobilă, curățenie, amenajarea curții.', result: 'bun', outcome: 'Greșelile aici se văd și se repară. Economisești manoperă fără să atingi siguranța.' },
            { text: 'Tabloul electric, după un tutorial bun.', result: 'gresit', outcome: 'Un electrician autorizat ANRE face și verifică instalația, altfel riști incendiu, electrocutare și refuzul racordării.' },
            { text: 'Zidăria pereților interiori neportanți, cu un zidar care te supraveghează.', result: 'merge', outcome: 'Întrebi întâi ce ai voie: în regie proprie legea permite numai case pe parter în mediul rural, garaje și anexe pe parter. În rest, zidăria intră în contractul firmei, iar un perete strâmb se plătește apoi în tencuială.' },
          ],
        },
      ],
      remember: [
        'Structuristul decide orice ține casa în picioare, inclusiv „doar un perete”.',
        'Dirigintele lucrează pentru tine, RTE pentru constructor. Nu pot fi aceeași persoană.',
        'Ce se acoperă se verifică și se fotografiază înainte de a fi acoperit.',
      ],
      sources: [
        { title: 'Legea 169/2026, textul Codului (art. 279, 440-459, 531, anexa 6)', url: 'https://lege5.ro/Gratuit/ge4tanjtgazti/codul-amenajarii-teritoriului-urbanismului-si-constructiilor' },
        { title: 'Verificatori.ro: dirigintele de șantier și obligativitatea', url: 'https://verificatori.ro/ghid/diriginte-de-santier-rol-si-obligativitate' },
        { title: 'Verificatori.ro: roluri și responsabilități în construcții', url: 'https://verificatori.ro/ghid/roluri-si-responsabilitati-in-constructii-catuc' },
        { title: 'Safesite: cât costă un diriginte de șantier', url: 'https://www.safesite.ro/post/cat-costa-diriginte-de-santier/' },
        { title: 'Brig: cât costă proiectarea în 2026', url: 'https://brig.ro/cat-costa/proiectare' },
        { title: 'Hauze: tarife de proiectare', url: 'https://hauze.ro/tarife-si-servicii-proiecte-casa' },
      ],
    },
    {
      id: 'teren-buget-pe-etape',
      title: 'Câți bani pregătești și în ce ordine îi dai?',
      minutes: 11,
      goal: 'La final știi să faci un buget pe etape și să compari oferte la roșu, la gri și la cheie.',
      steps: [
        {
          type: 'estimate',
          question: 'O casă de 120 mp construiți, la cheie, la 6.500 lei/mp, plus o rezervă de 15%. Cât pregătești, fără teren?',
          min: 400, max: 1400, step: 1, unit: 'mii lei', answer: 897, tolerance: 60,
          why: '120 × 6.500 = 780.000 lei. Cu 15% rezervă ajungi la 897.000 lei. Rezerva nu e pesimism: terenul, prețurile și răzgândirile apar la aproape orice casă.',
        },
        {
          type: 'text',
          title: 'La roșu, la gri, la cheie',
          body: [
            '**La roșu** ai structura: fundație, pereți, planșee, acoperiș. **La gri** se adaugă de obicei ferestrele, tencuielile, șapele și instalațiile trase. **La cheie** poți intra cu mobila.',
            'Termenii nu sunt definiți la fel de toată lumea. Un constructor pune ferestrele la roșu, altul nici la gri. Prețurile din reclame sunt adesea mai mici decât cele de mai jos, fiindcă lasă deoparte TVA-ul sau socotesc doar metrii utili. De aceea compari liste de lucrări, niciodată doar numele etapei.',
          ],
          figure: { kind: 'bars', title: 'Estimare 2026, cu manoperă și TVA, mijloc de interval', unit: 'lei/mp construit', best: 'none', rows: [
            { label: 'La roșu (2.000-4.000)', value: 3000 }, { label: 'La gri (3.000-6.000)', value: 4500 }, { label: 'La cheie (5.300-8.000)', value: 6650 },
          ] },
        },
        {
          type: 'choice',
          question: 'Oferta A: la gri, 4.200 lei/mp. Oferta B: la gri, 4.900 lei/mp. Care e mai ieftină?',
          options: [
            { text: 'Nu poți spune până nu vezi ce lucrări include fiecare și dacă au TVA.', correct: true, why: 'Diferența de 700 lei/mp poate fi exact costul ferestrelor și al șapei lăsate pe dinafară. Pui ofertele pe aceleași rânduri și ceri să fie completate toate.' },
            { text: 'A, diferența e de 84.000 lei la 120 mp.', correct: false, why: 'Calculul e corect, comparația nu. Dacă A nu are instalațiile, le plătești separat și depășești B.' },
            { text: 'B, fiindcă prețul mai mare înseamnă calitate.', correct: false, why: 'Prețul mare poate însemna doar adaos mare. Calitatea o vezi în specificații, în lucrări vizitate și în contract.' },
          ],
        },
        {
          type: 'text',
          title: 'Unde se duc banii',
          body: [
            'Structura impresionează, dar instalațiile și finisajele iau peste 40% din buget. Aici se rup bugetele, pentru că se aleg târziu, când banii sunt pe terminate și magazinul are gresie la orice preț.',
            'Cifrele de mai jos sunt o împărțire orientativă. Ghidurile diferă mult între ele, iar terenul prost sau finisajele scumpe schimbă ordinea.',
          ],
          figure: { kind: 'bars', title: 'Împărțire orientativă a costului la cheie', unit: '%', best: 'none', rows: [
            { label: 'Fundație', value: 14 }, { label: 'Pereți, stâlpi și planșee', value: 24 }, { label: 'Acoperiș', value: 12 }, { label: 'Ferestre și uși exterioare', value: 7 }, { label: 'Instalații', value: 18 }, { label: 'Finisaje și fațadă', value: 25 },
          ] },
        },
        {
          type: 'order',
          question: 'Pune lucrările în ordinea lor firească.',
          items: ['Fundație și placă', 'Pereți și planșee', 'Acoperiș', 'Ferestre și uși exterioare', 'Instalații îngropate', 'Tencuieli și șapă'],
          why: 'Întâi casa se închide împotriva apei, apoi se lucrează în interior. Instalațiile intră înaintea tencuielii și a șapei, altfel spargi ce tocmai ai plătit.',
        },
        {
          type: 'text',
          title: 'Plătești în urma lucrării, nu înaintea ei',
          body: [
            'Leagă fiecare tranșă de ceva ce se poate vedea și verifica: fundație turnată, planșeu decofrat, acoperiș închis. Un avans mic pentru materiale e normal. Un avans cât jumătate de casă te lasă fără pârghie.',
            'Păstrează o sumă mică până la remedierea defectelor de la recepție și scrie asta în contract. Dirigintele confirmă cantitățile înainte de fiecare plată.',
          ],
          figure: { kind: 'sequence', steps: [
            { title: 'Etapa e gata', detail: 'Constructorul anunță și prezintă cantitățile.' },
            { title: 'Dirigintele verifică', detail: 'Compară cu proiectul și face poze.' },
            { title: 'Se corectează defectele', detail: 'Înainte de plată, nu „la final”.' },
            { title: 'Plătești tranșa', detail: 'Pe factură, cu rest reținut conform contractului.' },
          ] },
        },
        {
          type: 'facts',
          title: 'Costurile uitate cel mai des',
          rows: [
            { label: 'Racorduri', value: 'Curent, apă, canal, gaz', note: 'Depind de distanță. Ceri estimare în scris înainte de cumpărarea terenului.' },
            { label: 'Proiect, avize, taxe', value: 'Estimare, 3-8% din buget', note: 'Cu diriginte cu tot. Proiectul și avizele se plătesc devreme, adesea înainte de credit. Include și cota de 0,5% din lucrări către Inspectoratul de Stat în Construcții.' },
            { label: 'Exteriorul', value: 'Gard, alei, terasă, scurgerea apei', note: 'Rar apar în prețul la cheie.' },
            { label: 'Mobilier fix și aparate', value: 'Bucătărie, dulapuri, electrocasnice', note: '„La cheie” se oprește de regulă înaintea lor.' },
          ],
        },
        {
          type: 'scenario',
          situation: 'Casa e la roșu, acoperită, iar banii ajung doar pentru o parte din următoarele lucrări. Vine iarna.',
          question: 'Pe ce pui banii?',
          options: [
            { text: 'Pe baie și pe bucătărie, ca să te poți muta repede.', result: 'gresit', outcome: 'Finisajele într-o casă deschisă se strică din umezeală și frig. Le vei plăti a doua oară.' },
            { text: 'Pe ferestre, uși și scurgerea apei de pe acoperiș.', result: 'bun', outcome: 'O casă închisă și uscată poate aștepta un an. Restul lucrărilor se reiau de unde au rămas, fără refaceri.' },
            { text: 'Pe instalații, cât timp echipa e disponibilă.', result: 'merge', outcome: 'Sunt utile, dar într-o casă fără ferestre cuprul se fură, iar țevile cu apă pot îngheța. Întâi închizi.' },
          ],
        },
        {
          type: 'choice',
          question: 'Bugetul depășește planul cu 12%. Ce tai prima dată?',
          options: [
            { text: 'Izolația și hidroizolația, că nu se văd.', correct: false, why: 'Exact pentru că nu se văd sunt scumpe de refăcut. Le plătești apoi la facturi și la reparații.' },
            { text: 'Dirigintele, dacă totul a mers bine până acum.', correct: false, why: 'Economisești 1-3% și pierzi singurul control independent, chiar înainte de lucrările care se acoperă.' },
            { text: 'Armătura, cu acordul echipei.', correct: false, why: 'Echipa nu are dreptul să dea acest acord. Structura se schimbă doar prin inginer.' },
            { text: 'Metri pătrați din plan sau finisaje care se pot schimba ușor mai târziu.', correct: true, why: 'Un metru în minus economisește la toate etapele. Un parchet simplu îl poți înlocui peste zece ani, o fundație nu.' },
          ],
        },
      ],
      remember: [
        'Compari liste de lucrări, nu cuvintele „la roșu” sau „la gri”.',
        'Pui deoparte 10-20% rezervă și plătești doar etape verificate.',
        'Când banii nu ajung, tai suprafață și finisaje, niciodată structură sau protecție la apă.',
      ],
      sources: [
        { title: 'Facetotibanii: cât costă să construiești o casă în 2026', url: 'https://facetotibanii.ro/cat-costa-sa-construiesti-o-casa/' },
        { title: 'Sigromid: preț construcție casă 2026 și costuri ascunse', url: 'https://sigromid-construct.ro/pret-constructie-casa-2026-calculator-costuri-ghid/' },
        { title: 'Financiarul: costul pe etape al unei case de 100 mp, 2026', url: 'https://financiarul.ro/economie/construirea-unei-case-de-100-mp-in-2026-costa-pana-la-120-000-de-euro/' },
        { title: 'Brig: cât costă construcțiile în 2026', url: 'https://brig.ro/cat-costa/constructii' },
        { title: 'Materiale.online: costul unui metru pătrat în iunie 2026', url: 'https://www.materiale.online/blog/piata-materialelor-de-constructii/cat-costa-un-metru-patrat-de-constructie-in-iunie-2026' },
        { title: 'TVR Info: casă la roșu și casă la gri', url: 'https://tvrinfo.ro/p-casa-la-rosu-vs-casa-la-gri-care-sunt-principalele-diferente/' },
      ],
    },
  ],
  glossary: [
    { term: 'Intravilan', def: 'Zona din interiorul limitei localității, unde construirea e în principiu posibilă, cu respectarea regulilor locale.' },
    { term: 'POT', def: 'Procentul de ocupare a terenului: amprenta la sol a construcțiilor împărțită la suprafața terenului.' },
    { term: 'CUT', def: 'Coeficientul de utilizare a terenului: suma suprafețelor nivelurilor împărțită la suprafața terenului.' },
    { term: 'Certificat de urbanism', def: 'Actul primăriei care spune ce reguli și ce avize se aplică terenului. Nu dă drept de construire.' },
    { term: 'PAC', def: 'Proiectul pentru autorizarea construirii, numele din 2026 al vechiului DTAC.' },
    { term: 'Extras de carte funciară', def: 'Documentul oficial care arată al cui e terenul, ce suprafață are și ce sarcini apasă pe el: ipoteci, litigii, servituți.' },
    { term: 'Antecontract', def: 'Promisiunea scrisă de a vinde și de a cumpăra mai târziu. Fixează prețul, termenul și condițiile, dar nu te face încă proprietar.' },
    { term: 'Studiu geotehnic', def: 'Raportul inginerului geotehnician, făcut după foraje și probe. Spune ce straturi sunt sub casă, unde e apa și cum se poate funda.' },
    { term: 'Plan topografic', def: 'Desenul la scară al terenului, făcut din măsurătorile unui topograf: limite, diferențe de nivel, construcții și rețele.' },
    { term: 'Servitute', def: 'Un drept al altcuiva asupra terenului tău, de exemplu dreptul de trecere.' },
    { term: 'Adâncime de îngheț', def: 'Cât de adânc poate îngheța pământul iarna. Fundația coboară sub ea.' },
    { term: 'Teren de umplutură', def: 'Pământ adus sau moloz, afânat și neuniform, pe care nu fundezi fără soluție de la inginer.' },
    { term: 'Diriginte de șantier', def: 'Specialistul autorizat care verifică execuția în numele tău.' },
    { term: 'RTE', def: 'Responsabilul tehnic cu execuția, omul constructorului care răspunde de calitatea lucrărilor.' },
    { term: 'Lucrări ascunse', def: 'Tot ce se acoperă și nu mai poate fi văzut: armături, hidroizolații, țevi. Se verifică înainte de acoperire.' },
    { term: 'Cartea tehnică', def: 'Dosarul complet al casei: proiect, certificate, procese-verbale, poze.' },
  ],
}

export default m
