import type { Module } from '../types.ts'

const m: Module = {
  id: 'interior',
  title: 'Design interior',
  summary: 'Cum așezi mobila fără să te lovești de ea, cum luminezi o cameră, cum alegi culori și materiale care stau bine împreună și de ce prizele se decid odată cu bucătăria.',
  layer: 'mobilier',
  lessons: [
    {
      id: 'interior-spatiu-si-circulatie',
      title: 'De ce te lovești mereu de colțul patului?',
      minutes: 12,
      goal: 'La final știi să așezi mobila cu distanțe corecte de trecere și să verifici o bucătărie pe hârtie.',
      steps: [
        {
          type: 'estimate',
          question: 'Cât spațiu liber îți trebuie în spatele unui scaun de la masă, ca să îl tragi și să se poată strecura cineva pe lângă?',
          min: 20, max: 160, step: 5, unit: 'cm', answer: 90, tolerance: 10,
          why: 'La 70-80 cm te așezi și te ridici comod. Pe la 90 cm se strecoară cineva prin spate, iar pentru mers lejer vrei cam 110 cm. Măsoară de la marginea mesei, nu de la scaunul împins.',
        },
        {
          type: 'text',
          title: 'Întâi drumul, apoi mobila',
          body: [
            'O cameră bună începe cu locurile pe unde treci. Desenezi traseele de la ușă la fereastră, la canapea, la pat. Abia după aceea pui mobila în ce a rămas. Dacă faci invers, traseul devine un slalom.',
            'Pentru un drum folosit des, ținta e 80-90 cm. Pe un traseu secundar poți coborî la 60 cm. Sub asta mergi pe o parte, ca într-un avion.',
          ],
          figure: { kind: 'bars', title: 'Distanțe libere confortabile', unit: 'cm', best: 'none', rows: [
            { label: 'Canapea până la măsuța de cafea', value: 40 }, { label: 'Lângă pat', value: 70 }, { label: 'Trecere principală', value: 90 }, { label: 'În fața dulapului', value: 90 }, { label: 'Între două fronturi de bucătărie', value: 120 },
          ] },
        },
        {
          type: 'choice',
          question: 'Măsuța de cafea stă la 40 cm de canapea. De ce nu la 80, ca să ai loc?',
          options: [
            { text: 'Ba da, la 80 cm e mai bine pentru curățenie.', correct: false, why: 'Aspiratorul e mulțumit, dar tu te ridici la fiecare înghițitură. Măsuța are sens doar dacă ajungi la ea.' },
            { text: 'Fiindcă trebuie să ajungi la cană fără să te ridici.', correct: true, why: 'La 35-45 cm ajungi cu mâna și încap și picioarele. Distanța corectă nu e mereu cea mai mare, ci cea potrivită gestului.' },
            { text: 'Pentru că așa se potrivește covorul.', correct: false, why: 'Covorul se alege după mobilier. Bun la vedere este ca picioarele din față ale canapelei să stea pe el.' },
          ],
        },
        {
          type: 'lab',
          title: 'Mobilează o cameră',
          lab: 'camera',
          mission: 'Încearcă întâi varianta comodă: toată mobila lipită de pereți. Apoi găsește o variantă în care drumul de la ușă la fereastră are cel puțin 80 cm, iar lângă pat rămân 60 cm. Ce piesă a trebuit să fie mai mică?',
        },
        {
          type: 'text',
          title: 'Triunghiul din bucătărie',
          body: [
            'Gătitul înseamnă drumuri între **frigider, chiuvetă și plită**. Ghidurile americane NKBA recomandă ca fiecare latură a triunghiului să aibă între 1,2 și 2,7 m, iar suma să nu treacă de 7,9 m. Mai mic, te calci pe picioare. Mai mare, faci sport.',
            'La o bucătărie pe un singur perete nu ai triunghi, ci o linie. Acolo contează ordinea: frigider, chiuvetă, blat de lucru, plită. Zona cea mai lungă de blat o vrei între chiuvetă și plită.',
          ],
          figure: { kind: 'sequence', steps: [
            { title: 'Frigider', detail: 'Lângă el, cel puțin 38 cm de blat unde pui ce scoți.' },
            { title: 'Chiuvetă', detail: 'Cu 60 cm liberi pe o parte și 45 pe cealaltă, plus mașina de spălat vase alături.' },
            { title: 'Zona de tăiat', detail: 'Minimum 90 cm de blat neîntrerupt, luminat bine.' },
            { title: 'Plită', detail: 'Blat pe ambele părți, 30 și 38 cm cel puțin. Nu lângă ușă, nu sub fereastră.' },
          ] },
        },
        {
          type: 'facts',
          title: 'Înălțimi pe care le verifici cu ruleta',
          rows: [
            { label: 'Blat de bucătărie', value: '90 cm', note: 'Proba bună: blatul e cu 10-15 cm sub cotul îndoit. Îl ajustezi după cine gătește.' },
            { label: 'Corpuri suspendate', value: 'de la 140-150 cm de pardoseală', note: 'Adică 50-60 cm peste blat.' },
            { label: 'Masă', value: '72-75 cm', note: 'Cu șezutul la 41-45 cm. Între ele vrei cam 30 cm, ca să încapă genunchii.' },
            { label: 'Lavoar', value: '85-90 cm la marginea de sus' },
            { label: 'Pendul deasupra mesei', value: '50-75 cm peste blatul mesei', note: 'Ghidurile diferă. Te așezi la masă și îl cobori până nu îți mai ascunde omul din față.' },
          ],
        },
        {
          type: 'match',
          question: 'Potrivește problema cu distanța greșită.',
          pairs: [
            { left: 'Nu deschizi dulapul până la capăt', right: 'Sub 60 cm în față' },
            { left: 'Doi oameni nu gătesc împreună', right: 'Sub 120 cm între fronturi' },
            { left: 'Te lovești la WC de lavoar', right: 'Sub 60 cm în fața vasului' },
            { left: 'Îți ții cana în mână tot filmul', right: 'Peste 60 cm la măsuță' },
          ],
          why: 'Aproape orice cameră „mică” are de fapt o distanță greșită. Schimbi o piesă cu una mai îngustă și camera funcționează la aceeași suprafață.',
        },
        {
          type: 'scenario',
          situation: 'Ai o bucătărie de 11 mp, lată de 2,60 m, și vrei neapărat insulă. Mobila de pe perete are 60 cm adâncime, insula ar avea 90 cm.',
          question: 'Ce alegi?',
          options: [
            { text: 'Insula de 90 cm, și trecerile cât rămân.', result: 'gresit', outcome: '260 - 60 - 90 = 110 cm de împărțit pe ambele părți ale insulei. Ușa cuptorului și cea a mașinii de spălat vase nu se mai deschid ca lumea.' },
            { text: 'Mobilă în L și o masă îngustă, de 60 cm, pe roți.', result: 'bun', outcome: 'Rămân cam 140 cm liberi când lucrezi, iar masa o tragi când vin oaspeți. Insula cere în practică o cameră lată de cel puțin 3,5 m.' },
            { text: 'O peninsulă de 60 cm lipită de perete.', result: 'merge', outcome: 'Poate merge, dacă lași cel puțin 90-100 cm la capăt. Verifică dacă nu închizi drumul spre fereastră sau terasă.' },
          ],
        },
        {
          type: 'text',
          title: 'Trucul cu banda de hârtie',
          body: [
            'Înainte să comanzi o canapea, lipești pe podea conturul ei cu bandă de zugrav. Locuiești două zile cu el. Vei afla mai mult decât din orice randare, fiindcă picioarele tale fac verificarea.',
            'Desenează și ușile deschise, sertarele trase, scaunele ocupate. Mobila se mișcă, iar planul tău trebuie să arate mișcarea.',
          ],
        },
      ],
      remember: [
        'Trecerea principală 80-90 cm, lângă pat 60-70 cm, măsuța la 35-45 cm.',
        'În bucătărie, triunghiul dintre frigider, chiuvetă și plită are laturi de 1,2-2,7 m.',
        'Măsori mobila deschisă și folosită, nu închisă și goală.',
      ],
      sources: [
        { title: 'NKBA: Kitchen Planning Guidelines', url: 'https://kb.nkba.org/uploads/2022/05/Kitchen-Planning-Guidelines.pdf' },
        { title: 'Frida Ramstedt: The Interior Design Handbook', url: 'https://www.penguinrandomhouse.com/books/625470/the-interior-design-handbook-by-frida-ramstedt/9780593139318' },
        { title: 'Kera: dimensiunile mobilei de bucătărie', url: 'https://www.kera.ro/blog/dimensiuni-mobila-bucatarie' },
        { title: 'No Boring Design: distanțe și înălțimi pe camere', url: 'https://noboring.design/blog/distante-si-inaltimi-standard-camera-cu-camera/' },
        { title: 'John Lewis: măsurarea camerei și a mobilei', url: 'https://www.johnlewis.com/buying-guides/measuring-up-for-furniture-guide' },
        { title: 'Homes & Gardens: distanțe în living', url: 'https://www.homesandgardens.com/interior-design/living-rooms/a-guide-to-living-room-clearances-measurements-and-spacing' },
      ],
    },
    {
      id: 'interior-lumina',
      title: 'De ce o lustră în mijloc nu ajunge?',
      minutes: 11,
      goal: 'La final știi să combini trei straturi de lumină și să alegi becuri după lumeni, kelvin și CRI.',
      steps: [
        {
          type: 'scenario',
          situation: 'Ai o bucătărie nouă, frumoasă, cu un singur plafonier puternic în mijloc. Seara tai ceapă și nu vezi bine cuțitul.',
          question: 'Ce s-a întâmplat?',
          options: [
            { text: 'Becul e prea slab, pui unul de două ori mai puternic.', result: 'gresit', outcome: 'Umbra ta rămâne pe blat, doar că mai contrastantă. Stai între lampă și ce tai.' },
            { text: 'Lumina vine din spatele tău, deci ai nevoie de lumină sub corpurile suspendate.', result: 'bun', outcome: 'O bandă LED sub dulapuri luminează blatul din față. E ieftină dacă ai prevăzut cablul înainte de faianță.' },
            { text: 'Muți plafonierul mai aproape de blat.', result: 'merge', outcome: 'Reduce umbra, dar lasă restul camerei întunecat. Ai mutat problema, nu ai rezolvat-o.' },
          ],
        },
        {
          type: 'text',
          title: 'Trei straturi, trei roluri',
          body: [
            '**Lumina generală** te ajută să mergi fără să te împiedici. **Lumina de lucru** cade exact unde citești, tai sau te bărbierești. **Lumina de accent** scoate în evidență un perete, un raft, o plantă și dă adâncime camerei.',
            'O cameră cu un singur strat arată ca o sală de așteptare. Pune fiecare strat pe alt întrerupător, ca să poți trece de la curățenie la film fără să schimbi becuri.',
          ],
          figure: { kind: 'sequence', steps: [
            { title: 'De lucru', detail: 'Întâi: blat, oglindă, birou, fotoliu de citit.' },
            { title: 'Generală', detail: 'Plafoniere, spoturi sau lumină reflectată de tavan.' },
            { title: 'Accent', detail: 'Bandă în raft, aplică pe perete, veioză.' },
            { title: 'Control', detail: 'Întrerupătoare separate și variator unde stai seara.' },
          ] },
        },
        {
          type: 'facts',
          title: 'Ce scrie pe cutia becului',
          rows: [
            { label: 'Lumeni (lm)', value: 'Cât dă becul', note: 'Uită de wați: ei arată consumul, nu lumina.' },
            { label: 'Lux (lx)', value: 'Cât ajunge pe suprafață', note: 'Un lux înseamnă un lumen pe un metru pătrat.' },
            { label: 'Kelvin (K)', value: 'Culoarea luminii', note: '2.700 K e caldă, 4.000 K e neutră, peste 5.000 K e rece.' },
            { label: 'CRI sau Ra', value: 'Cât de corect se văd culorile', note: 'Maximul e 100. Sub 80, mâncarea și pielea arată obosite.' },
            { label: 'Dimabil', value: 'Se poate regla intensitatea', note: 'Becul și variatorul trebuie să fie compatibile, altfel pâlpâie.' },
          ],
        },
        {
          type: 'estimate',
          question: 'Ai un living de 25 mp și vrei 150 de lucși. Cam 60% din lumină ajunge unde trebuie. Câți lumeni însumează toate corpurile?',
          min: 1000, max: 15000, step: 250, unit: 'lm', answer: 6250, tolerance: 1000,
          why: '25 × 150 = 3.750 lumeni pe podea. Împarți la 0,6, fiindcă restul se pierde în abajururi și pereți, și ies 6.250. Îi distribui în 5-7 surse, nu într-una singură.',
        },
        {
          type: 'text',
          title: 'Câtă lumină, unde',
          body: [
            'Ochiul nu are nevoie de aceeași lumină peste tot. Pe canapea, prea multă obosește. Pe blat, prea puțină te taie la deget. Valorile de mai jos sunt repere, nu o normă pentru locuințe, iar sursele diferă între ele.',
            'Pereții închiși la culoare înghit lumina. Dacă vrei un living verde închis, prevezi mai multe surse decât la unul alb.',
          ],
          figure: { kind: 'bars', title: 'Lumină recomandată pe suprafață', unit: 'lx', best: 'none', rows: [
            { label: 'Baie, general', value: 100 }, { label: 'Living, relaxare', value: 150 }, { label: 'Bucătărie, general', value: 200 }, { label: 'Oglinda din baie', value: 300 }, { label: 'Blat de bucătărie', value: 500 },
          ] },
        },
        {
          type: 'choice',
          question: 'Living deschis spre bucătărie. Ce temperaturi de culoare pui?',
          options: [
            { text: '4.000 K peste tot, ca să pară curat și modern.', correct: false, why: 'E bună într-un atelier. Seara, acasă, lumina neutră spre rece face pielea palidă și camera distantă.' },
            { text: '2.700 K în living și 6.500 K la blat.', correct: false, why: 'Le vezi în același cadru și se bat cap în cap. O bucătărie albastră lângă o canapea galbenă pare o eroare.' },
            { text: '2.700-3.000 K în ambele, cu mai mulți lumeni la blat.', correct: true, why: 'În spațiile care se văd împreună păstrezi aceeași culoare a luminii. Diferența de lucru o faci din cantitate, nu din nuanță.' },
          ],
        },
        {
          type: 'match',
          question: 'Alege becul potrivit locului.',
          pairs: [
            { left: 'Oglinda din baie', right: 'CRI 90+, din lateral' },
            { left: 'Veioza de noptieră', right: '2.700 K, reglabilă' },
            { left: 'Camera tehnică', right: 'CRI 80, ieftin' },
            { left: 'Blatul de bucătărie', right: 'Bandă sub corpuri, CRI 90+' },
          ],
          why: 'CRI 90+ costă de obicei ceva mai mult. Îl plătești unde judeci culori: față, haine, mâncare. În debara nu aduce nimic. La oglindă, lumina din lateral evită umbrele de sub ochi.',
        },
        {
          type: 'scenario',
          situation: 'Electricianul te întreabă unde vrei lumina. Pereții sunt de cărămidă, netencuiți. Nu ai ales încă nicio lampă.',
          question: 'Ce îi spui?',
          options: [
            { text: '„Un punct în mijlocul fiecărei camere și mai vedem.”', result: 'gresit', outcome: '„Mai vedem” înseamnă șanțuri în tencuială nouă sau prelungitoare. Lămpile le poți alege mai târziu, locul lor nu.' },
            { text: '„Îți dau planul cu patul, canapeaua, blatul și oglinzile, apoi punem punctele.”', result: 'bun', outcome: 'Aplicele ajung lângă pat, pendulul cade pe masă, iar banda de sub dulapuri are cablul ei. Mobila decide lumina.' },
            { text: '„Spoturi peste tot, din metru în metru.”', result: 'merge', outcome: 'Vei avea lumină, dar plată, cu tavanul ca un aeroport. Mai puține spoturi, puse spre pereți și peste zonele de lucru, arată mai bine.' },
          ],
        },
        {
          type: 'house',
          title: 'Lumina care vine din pereți',
          layer: 'electric',
          body: ['Uită-te la traseele electrice. Fiecare strat de lumină are nevoie de propriul fir de la întrerupător. Tu decizi pozițiile și scenariile. Circuitele, protecțiile și tabloul le face un electrician autorizat ANRE, cu atenție specială în baie.'],
        },
      ],
      remember: [
        'Începi cu lumina de lucru, adaugi generală, apoi accent, pe întrerupătoare separate.',
        '2.700-3.000 K acasă, aceeași nuanță în spațiile deschise unul spre altul.',
        'CRI 90+ la oglindă, dressing și blat. În rest, 80 e destul.',
      ],
      sources: [
        { title: 'Frida Ramstedt: The Interior Design Handbook', url: 'https://www.penguinrandomhouse.com/books/625470/the-interior-design-handbook-by-frida-ramstedt/9780593139318' },
        { title: 'Ledkia: niveluri de iluminare recomandate în locuințe', url: 'https://www.ledkia.com/blog/uk/?p=905' },
        { title: 'Super Bright LEDs: niveluri de lumină rezidențiale', url: 'https://www.superbrightleds.com/blog/residential-recommended-lighting-levels.html' },
        { title: 'Penn State: câtă lumină este necesară', url: 'https://courses.ems.psu.edu/egee102/node/2363' },
        { title: 'Waveform Lighting: CRI 80, 90 și 95', url: 'https://www.waveformlighting.com/home-residential/does-color-rendering-matter-80-cri-vs-90-cri-vs-95-cri' },
      ],
    },
    {
      id: 'interior-culoare-si-stil',
      title: 'Cum alegi culori și materiale care se potrivesc?',
      minutes: 11,
      goal: 'La final știi să construiești o paletă cu proporții, să recunoști patru stiluri și să eviți casa care arată ca un catalog.',
      steps: [
        {
          type: 'choice',
          question: 'Ai găsit vopseaua perfectă pe telefon, un bej cald. Ce faci înainte să cumperi 15 litri?',
          options: [
            { text: 'Compari cu alte poze de pe internet cu aceeași nuanță.', correct: false, why: 'Fiecare poză are altă lumină și alt filtru. Ecranul tău adaugă și el culoarea lui.' },
            { text: 'Vopsești o placă mare, în două straturi, și o muți prin cameră, ziua și seara.', correct: true, why: 'Aceeași vopsea pare roz la apus și verzuie lângă o fereastră spre nord. O mostră de vreo 50 × 50 cm, ținută în picioare lângă perete, îți arată asta pentru câțiva lei.' },
            { text: 'Iei cu un ton mai închis, că pe perete se deschide.', correct: false, why: 'De regulă e invers: pe suprafețe mari culoarea pare mai intensă decât pe cartelă. De aceea contează mostra mare.' },
          ],
        },
        {
          type: 'text',
          title: 'Regula 60-30-10',
          body: [
            'O cameră se așază ușor când are o culoare dominantă, una de sprijin și un accent. **60%** e fundalul: pereți, pardoseală, piese mari. **30%** dă caracterul: lemn, perdele, canapea. **10%** e sarea: perne, lampă, tablou.',
            'Nu măsori cu ruleta. Regula te ajută când ceva nu merge și nu știi ce. De obicei ai trei culori la egalitate care se ceartă, sau niciun accent.',
          ],
          figure: { kind: 'bars', title: 'O paletă pentru living', unit: '%', best: 'none', rows: [
            { label: 'Alb cald și bej deschis', value: 60 }, { label: 'Stejar natural și in', value: 30 }, { label: 'Verde măsliniu și negru mat', value: 10 },
          ] },
        },
        {
          type: 'facts',
          title: 'Patru stiluri, pe scurt',
          rows: [
            { label: 'Scandinav', value: 'Alb, gri deschis, lemn deschis', note: 'Luminos și simplu. Riscă să pară rece fără textile și lumină caldă.' },
            { label: 'Japandi', value: 'Tonuri pământii, lemn mediu, accente închise', note: 'Mobilă joasă, puține obiecte, finisaje mate. Cere depozitare bună, altfel dispare în două săptămâni.' },
            { label: 'Modern cald', value: 'Bej, nuc sau stejar, piatră, metal discret', note: 'Linii simple cu materiale care îmbătrânesc frumos. Cel mai iertător pentru o familie.' },
            { label: 'Minimalist', value: 'Puține materiale, detalii ascunse', note: 'Pare ieftin și e scump: fără plinte și mânere, fiecare milimetru greșit se vede.' },
          ],
        },
        {
          type: 'match',
          question: 'Ce stil recunoști?',
          pairs: [
            { left: 'Pereți albi, brad deschis, pled gros', right: 'Scandinav' },
            { left: 'Masă joasă, lut, in, o ramură în vază', right: 'Japandi' },
            { left: 'Nuc, bej, travertin, canapea adâncă', right: 'Modern cald' },
            { left: 'Uși până în tavan, fără mânere vizibile', right: 'Minimalist' },
          ],
          why: 'Stilurile sunt puncte de pornire, nu uniforme. Alegi unul ca bază și împrumuți din altul cel mult o idee pe cameră.',
        },
        {
          type: 'text',
          title: 'Trei materiale, repetate',
          body: [
            'Casele care par liniștite folosesc puține materiale, de mai multe ori. Alegi un lemn, o suprafață minerală (piatră, ceramică, beton) și un metal. Apoi le repeți: stejarul din parchet apare și în rafturi, negrul de la baterie apare și la lampă.',
            'Contrastul îl faci din textură. Un perete mat, un blat ușor lucios și un covor gros, toate bej, sunt mai interesante decât cinci culori pe aceeași suprafață netedă.',
          ],
          figure: { kind: 'sequence', steps: [
            { title: 'Alegi lemnul', detail: 'Stejar la parchet, apoi același ton la rafturi sau la fronturi.' },
            { title: 'Alegi suprafața minerală', detail: 'Piatră sau ceramică la blat, reluată la o noptieră sau la o vază mare.' },
            { title: 'Alegi metalul', detail: 'Negru mat sau alamă la baterii, mânere și lămpi. Unul singur, repetat.' },
            { title: 'Verifici la un loc', detail: 'Pui mostrele una lângă alta, pe podea, la lumina camerei.' },
          ] },
        },
        {
          type: 'estimate',
          question: 'Living de 28 mp. Dacă ții regula, cam câte materiale și culori de bază, principale, are camera?',
          min: 1, max: 12, step: 1, unit: 'materiale', answer: 4, tolerance: 1,
          why: 'De la trei la cinci e suficient: vopseaua, lemnul, textilul mare, un metal, poate o piatră. E o regulă de gust, nu o normă: peste șapte, ochiul nu mai găsește unde să se oprească.',
        },
        {
          type: 'scenario',
          situation: 'Vrei neapărat verde smarald. Îți place mult, dar te temi că te vei plictisi în doi ani.',
          question: 'Unde îl pui?',
          options: [
            { text: 'Pe toate fronturile bucătăriei, făcute la comandă.', result: 'gresit', outcome: 'Sunt printre cele mai scumpe suprafețe din casă și greu de schimbat. O modă scurtă pe un obiect de 15 ani e o combinație proastă.' },
            { text: 'Pe un perete, pe fotoliu sau pe textile.', result: 'bun', outcome: 'Un perete se revopsește într-o zi, iar o husă se schimbă. Culoarea curajoasă merge pe ce se înlocuiește ușor.' },
            { text: 'Pe faianța din toată baia.', result: 'merge', outcome: 'Poate arată superb într-o baie mică de serviciu, unde curajul are farmec. În baia mare, folosită zilnic, îl pui pe o singură zonă.' },
          ],
        },
        {
          type: 'choice',
          question: 'Camera ta e la nord și primește lumină rece. Ce alb alegi?',
          options: [
            { text: 'Un alb cald, cu o urmă de roșu sau ocru.', correct: true, why: 'Compensează lumina albăstruie. Un alb pur la nord pare rece, iar unul prea galben poate da în verzui. De aceea îl testezi pe placă.' },
            { text: 'Albul cel mai pur, că reflectă mai mult.', correct: false, why: 'Reflectă mult, dar reflectă o lumină rece. Vei avea o cameră luminoasă și neprietenoasă.' },
            { text: 'Un gri deschis, modern.', correct: false, why: 'La nord, griul pare albastru sau murdar. Păstrează-l pentru camere cu soare.' },
          ],
        },
        {
          type: 'order',
          question: 'În ce ordine alegi finisajele unei camere?',
          items: ['Pardoseala', 'Mobila mare și fixă', 'Textilele mari: canapea, perdele', 'Culoarea pereților', 'Accentele mici'],
          why: 'Vopseaua există în mii de nuanțe, parchetul în câteva zeci. Întâi alegi ce are puține variante și costă mult, apoi potrivești vopseaua la el.',
        },
      ],
      remember: [
        '60% fundal, 30% caracter, 10% accent. Un singur lider pe cameră.',
        'Trei materiale repetate prin casă fac mai mult decât zece alese frumos.',
        'Culoarea curajoasă o pui pe ce se schimbă ieftin și o testezi pe mostră mare.',
      ],
      sources: [
        { title: 'Frida Ramstedt: The Interior Design Handbook', url: 'https://www.penguinrandomhouse.com/books/625470/the-interior-design-handbook-by-frida-ramstedt/9780593139318' },
        { title: 'Homes & Gardens: regula 60-30-10', url: 'https://www.homesandgardens.com/news/60-30-10-rule-design' },
        { title: 'Bob Vila: regula 60-30-10', url: 'https://bobvila.com/articles/60-30-10-rule' },
        { title: 'MasterClass: ce este japandi', url: 'https://www.masterclass.com/articles/japandi' },
        { title: 'Homestyler: japandi și scandinav, comparație', url: 'https://www.homestyler.com/article/collection/japandi-vs-scandinavian-which-one-defines-your-space' },
      ],
    },
    {
      id: 'interior-prize-mobila-buget',
      title: 'De ce decizi prizele odată cu mobila?',
      minutes: 13,
      goal: 'La final știi să legi mobilierul de planul electric, să verifici bucătăria și baia și să împarți bugetul de amenajare.',
      steps: [
        {
          type: 'scenario',
          situation: 'Casa e la stadiul de cărămidă. Electricianul vrea să înceapă luni. Bucătăria „o alegem la primăvară”.',
          question: 'Ce faci până luni?',
          options: [
            { text: 'Îl lași să înceapă, cu prize la 30 cm peste tot, din doi în doi metri.', result: 'gresit', outcome: 'Prizele vor cădea în spatele cuptorului și sub chiuvetă. Le muți mai târziu, cu praf și bani în plus, după faianță.' },
            { text: 'Îl amâni până alegi mobila completă și electrocasnicele.', result: 'merge', outcome: 'Eviți greșeala, dar blochezi tencuiala și poate toată casa. Nu ai nevoie de modelul exact, ai nevoie de poziții.' },
            { text: 'Faci un plan de bucătărie la scară, cu locul fiecărui aparat, și pornești cu restul casei.', result: 'bun', outcome: 'Un proiect de bucătărie, chiar și provizoriu, îți dă pozițiile de apă, scurgere și prize. Dormitoarele pot începe luni.' },
          ],
        },
        {
          type: 'text',
          title: 'Mobila scrie planul electric',
          body: [
            'O priză bună e lângă obiect, nu în spatele lui. Treci prin fiecare cameră și te întrebi: ce bag în priză aici, unde stau, cu ce mână ajung? Lângă noptieră, priza merge la 60-70 cm, altfel dispare după mobilă.',
            'Ca estimare, pornești de la 6-8 prize în dormitorul dublu, 6-8 în living și 8-10 în bucătărie, cam una dublă la fiecare 1,5 m de blat. Unele ghiduri cer mai multe. O priză în plus acum costă puțin. Una adăugată după zugrăvit costă un weekend.',
          ],
          figure: { kind: 'sequence', steps: [
            { title: 'Plan de mobilă la scară', detail: 'Pat, canapea, TV, birou, blat, aparate.' },
            { title: 'Lista de consumatori', detail: 'Ce, unde, câți wați. Cele peste circa 2 kW primesc de obicei circuit propriu.' },
            { title: 'Puncte și cote', detail: 'Prize, întrerupătoare, lumini, date, cu înălțimi scrise.' },
            { title: 'Proiect și execuție', detail: 'Proiectantul și electricianul autorizat ANRE dimensionează circuitele.' },
            { title: 'Poze înainte de tencuială', detail: 'Cu ruleta în cadru, ca să știi unde nu dai cu bormașina.' },
          ] },
        },
        {
          type: 'facts',
          title: 'Cote de pornire',
          rows: [
            { label: 'Prize generale', value: '30-40 cm de la pardoseala finită' },
            { label: 'Prize peste blat', value: '15-20 cm deasupra blatului', note: 'Adică la 105-110 cm, pentru un blat de 90 cm. Departe de chiuvetă și de plită.' },
            { label: 'Hotă', value: 'priză pe la 180-200 cm', note: 'Ascunsă în corp. Distanța până la plită o iei din manual: de obicei 65-75 cm la gaz, mai puțin la inducție.' },
            { label: 'WC', value: 'minimum 60 cm liberi în față, 40 cm din ax până la perete', note: 'Cu 70-75 cm în față e mai comod.' },
            { label: 'Duș', value: '90 × 90 cm confortabil, 80 × 80 minimum funcțional' },
            { label: 'Protecție', value: 'diferențial de 30 mA la prize și în baie', note: 'În baie există zone cu restricții. Pozițiile le confirmă electricianul autorizat.' },
          ],
        },
        {
          type: 'choice',
          question: 'Unde pui priza mașinii de spălat vase?',
          options: [
            { text: 'Exact în spatele ei, ca să nu se vadă.', correct: false, why: 'Mașina nu mai intră până la capăt, iar ca să o scoți din priză trebuie să o tragi afară.' },
            { text: 'În corpul alăturat, accesibilă, cu circuitul stabilit de electrician.', correct: true, why: 'Deschizi ușa și ai acces la priză și la robinet. Tot acolo stau de obicei apa și scurgerea.' },
            { text: 'Deasupra blatului, lângă celelalte.', correct: false, why: 'Ai un cablu care iese prin blat și o priză ocupată permanent din cele folosite zilnic.' },
          ],
        },
        {
          type: 'lab',
          title: 'Verifică planul de mobilă',
          lab: 'camera',
          mission: 'Așază mobila așa cum ai folosi camera timp de zece ani. După ce trecerile sunt bune, notează pe hârtie unde ai nevoie de prize: lângă pat, la birou, la televizor, la aspirator. Câte ai uitat la prima încercare?',
        },
        {
          type: 'text',
          title: 'Un corp de bucătărie, de la spate la față',
          body: [
            'Bucătăria e o combinație de materiale, fiecare unde rezistă. **Corpul** din PAL melaminat, fiindcă nu se vede și e ieftin. **Fronturile** din PAL sau MDF vopsit, după buget. **Blatul** din HPL sau piatră, fiindcă el suportă apa, cuțitul și oala.',
            'Banii buni se duc întâi în feronerie: balamale și glisiere pe care le folosești de zeci de ori pe zi. Un front simplu cu glisiere bune te bucură mai mult decât un front scump care atârnă.',
          ],
          figure: { kind: 'layers', direction: 'horizontal', from: 'Perete', to: 'Tu', layers: [
            { name: 'Gol pentru țevi și cabluri', mm: 50, texture: 'air' },
            { name: 'Spate din placă subțire', mm: 8, texture: 'wood' },
            { name: 'Interiorul corpului', mm: 484, texture: 'air', note: 'Corpul are de obicei circa 51-56 cm adâncime.' },
            { name: 'Front din MDF vopsit', mm: 18, texture: 'paint' },
            { name: 'Ieșirea blatului peste front', mm: 40, texture: 'stone', note: 'Total 600 mm. Picăturile cad pe jos, nu pe front.' },
          ] },
        },
        {
          type: 'estimate',
          question: 'Bucătărie de 4 metri liniari: corpuri cu fronturi MDF vopsit la 3.500 lei/ml și blat de cuarț la 1.000 lei/ml. Cât costă, fără aparate?',
          min: 5000, max: 40000, step: 500, unit: 'lei', answer: 18000, tolerance: 2500,
          why: '4 × 3.500 = 14.000 lei, plus 4 × 1.000 = 4.000 lei. Se adaugă decupaje, montaj, chiuvetă, baterie și electrocasnice. Întrebi mereu dacă metrul liniar include corpurile de sus, blatul și montajul.',
        },
        {
          type: 'text',
          title: 'Bugetul: gros pe ce atingi, subțire pe ce schimbi',
          body: [
            'Împarte lista în două. **Fixe și greu de schimbat**: blat, baterii, feronerie, saltea, pardoseală, prize. Aici cumperi calitate. **Ușor de schimbat**: veioze, perne, măsuțe, tablouri. Acolo începi simplu și înlocuiești în timp.',
            'Pune întâi banii pentru bucătărie și baie, fiindcă fără ele nu te poți muta. Lasă cam 10-15% neatinși până la capăt: perdelele, corpurile de iluminat și transportul sunt uitate aproape mereu.',
          ],
          figure: { kind: 'bars', title: 'Bucătărie la comandă, 2026, mijloc de interval', unit: 'lei/ml', best: 'low', rows: [
            { label: 'Fronturi PAL (1.500-2.800)', value: 2150 }, { label: 'Fronturi MDF vopsit (3.000-6.000)', value: 4500 }, { label: 'Blat HPL 38 mm (100-300)', value: 200 }, { label: 'Blat cuarț (500-2.300)', value: 1400 }, { label: 'Blat sinterizat (1.300-3.600)', value: 2450 },
          ] },
        },
        {
          type: 'match',
          question: 'Pe ce cheltuiești și pe ce economisești?',
          pairs: [
            { left: 'Glisierele sertarelor', right: 'Calitate: folosire zilnică' },
            { left: 'Corpurile din interior', right: 'PAL: nu se văd' },
            { left: 'Bateria îngropată', right: 'Calitate: e în perete' },
            { left: 'Măsuța de cafea', right: 'Simplu acum, altceva mai târziu' },
          ],
          why: 'Întrebarea bună e „cât mă costă dacă nu merge?”. O măsuță se înlocuiește într-o după-amiază. O baterie îngropată înseamnă faianță spartă.',
        },
        {
          type: 'scenario',
          situation: 'Au rămas 30.000 de lei. Lipsesc dulapul din dormitor, aparatele din bucătărie, saltelele și masa din living.',
          question: 'Cum îi împarți?',
          options: [
            { text: 'Saltele bune, plită, cuptor și frigider decente, un dulap simplu. Masa mai așteaptă.', result: 'bun', outcome: 'Dormi, gătești și îți pui hainele la loc. O masă veche cu o față de masă frumoasă trece liniștit un an.' },
            { text: 'O masă de stejar superbă, că acolo stă familia.', result: 'merge', outcome: 'E o piesă pe viață, dar momentul e greșit. Rămâi cu haine în cutii și cu o plită împrumutată.' },
            { text: 'Le iei pe toate în rate, la nivel maxim.', result: 'gresit', outcome: 'După o construcție, rezerva ta e deja mică. Prima reparație te prinde fără bani și cu o canapea pe care nu ți-o permiți.' },
          ],
        },
      ],
      remember: [
        'Planul de mobilă vine înaintea planului electric și a traseelor de apă.',
        'Prize lângă obiecte, accesibile, cu una-două de rezervă în fiecare cameră.',
        'Calitate la ce e fix și folosit zilnic, simplu la ce se poate schimba.',
      ],
      sources: [
        { title: 'Inestoria: înălțimea prizelor și întrerupătoarelor', url: 'https://www.inestoria.ro/inaltime-prize-intrerupatoare/' },
        { title: 'Simcointl: câte prize și circuite, pe camere', url: 'https://www.simcointl.ro/50-cate-prize-si-circuite-electrice-intr-o-casa-ghid-pe-camere/' },
        { title: 'Inestoria: cât costă o bucătărie la comandă', url: 'https://www.inestoria.ro/blog/cat-costa-o-bucatarie-la-comanda-in-2026/' },
        { title: 'Romstal: dimensiunile băii', url: 'https://blog.romstal.ro/dimensiunile-baii-ghid-complet-pentru-o-amenajare-optima-de-la-bai-mici-si-bai-de-serviciu-la-dimensiuni-ideale/' },
        { title: 'Prowest: prețul blatului pe metru, pe materiale', url: 'https://prowest.ro/en/blog/how-much-does-a-meter-of-kitchen-worktop-cost' },
      ],
    },
  ],
  glossary: [
    { term: 'Metru liniar (ml)', def: 'Un metru de lungime de mobilă sau blat, indiferent de adâncime. La bucătării, întrebi ce include.' },
    { term: 'Front', def: 'Fața vizibilă a unui sertar sau a unei uși de dulap.' },
    { term: 'Corp', def: 'Cutia mobilierului, fără uși și blat.' },
    { term: 'Cant', def: 'Banda lipită pe marginea plăcii, care o ferește de apă și lovituri. ABS e varianta uzuală bună.' },
    { term: 'Feronerie', def: 'Balamale, glisiere, amortizoare, mânere.' },
    { term: 'Triunghi de lucru', def: 'Traseul dintre frigider, chiuvetă și plită.' },
    { term: 'Lumen', def: 'Unitatea pentru cantitatea de lumină dată de un bec.' },
    { term: 'Kelvin', def: 'Unitatea pentru culoarea luminii. Valori mici înseamnă lumină caldă.' },
    { term: 'CRI', def: 'Indicele care arată cât de fidel se văd culorile sub o lampă, cu maximum 100.' },
    { term: 'Variator', def: 'Dispozitivul care reglează intensitatea luminii.' },
    { term: 'Antistropire', def: 'Placarea dintre blat și corpurile de sus, care protejează peretele.' },
    { term: 'Decupaj', def: 'Tăietura în blat pentru chiuvetă sau plită, de obicei plătită separat.' },
  ],
}

export default m
