import type { Module } from '../types.ts'

const S = {
  necesar: { title: 'Calculează necesarul termic, W/m² după anul construcției', url: 'https://meine-waermepumpe.at/ro/tools/heizlast' },
  dimensionare: { title: 'Cum dimensionezi corect o pompă de căldură?', url: 'https://www.greenlead.ro/learn/cum-dimensionezi-corect-o-pompa-de-caldura' },
  mc001: { title: 'Rezistențe termice minime Mc 001-2022', url: 'https://www.cpeproiect.ro/rezistente-termice-minime-mc-001-2022/' },
  nzeb: { title: 'Casa nZEB: praguri pe zone, acte, Mc 001-2022', url: 'https://economisi.ro/energie/solutii-casa/nzeb' },
  curent: { title: 'Preț curent electric decembrie 2026', url: 'https://furnizorienergie.ro/pret-curent-electric/' },
  gaz: { title: 'Preț gaze naturale 2026: media plătită, OUG 12/2026', url: 'https://economisi.ro/energie/pretul-energiei/pret-gaze-naturale' },
  gazOferte: { title: 'Preț gaze naturale decembrie 2026: oferte pe județe', url: 'https://furnizorienergie.ro/gaze-naturale/' },
  ieftina: { title: 'Cea mai ieftină încălzire: lei pe kWh de căldură', url: 'https://economisi.ro/energie/solutii-casa/cea-mai-ieftina-incalzire-casa' },
  iscir: { title: 'ISCIR la centrala termică: punere în funcțiune și verificare la 2 ani', url: 'https://economisi.ro/energie/solutii-casa/iscir' },
  bransament: { title: 'Branșament de gaz: pași, acte și costuri 2026', url: 'https://energieacasa.ro/ghid/bransament-gaz-pret-pasi-2026' },
  i13: { title: 'Ordinul 170/2023, normativul I 13-2015, pct. 7.139: curățarea coșului (Lege5)', url: 'https://lege5.ro/Gratuit/geztgnbqhayto/pentru-centralele-termice-mici-cu-puterea-termica-maxima-de-03-mw-se-aplica-urmatoarele-prevederi-ordin-170-2023-art-i-reglementarea-tehnica-normativ-pentru-proiectarea-executarea-si-exploatarea-insta?dp=guytonzugq2dioi' },
  detector: { title: 'Când e obligatoriu detectorul de gaze la centrala cu termopan', url: 'https://financiarul.ro/casa-si-gradina/cand-este-obligatoriu-detectorul-de-gaze-la-centrala-cu-termopan/' },
  centralaGaz: { title: 'Centrala pe gaz: condensare, putere, calorifere', url: 'https://economisi.ro/energie/solutii-casa/centrala-pe-gaz' },
  peleti: { title: 'Preț peleți 2026: sacul, tona și un sezon', url: 'https://pifcentrale.ro/blog/pret-peleti-2026' },
  lemne: { title: 'Lemn de foc: metru ster, energie și preț 2026', url: 'https://economisi.ro/energie/solutii-casa/lemn-de-foc-calculator-metru-ster' },
  lemneCentrala: { title: 'Centrala pe lemne 2026: cazan, puffer, consum', url: 'https://economisi.ro/energie/solutii-casa/centrala-pe-lemne' },
  fraunhofer: { title: 'Fraunhofer ISE: 77 de pompe de căldură măsurate în case existente', url: 'https://www.ise.fraunhofer.de/content/dam/ise/en/documents/press-releases/2025/3025_ISE_PR_Heat-Pumps-Provide-Climate-Friendly-Heating-in-Existing-Buildings.pdf' },
  pompaPret: { title: 'Ofertă pompă de căldură cu montaj inclus: prețuri 2026', url: 'https://www.greenlead.ro/blog/oferta-pompa-de-caldura-montaj-inclus-preturi-2026' },
  gazPret: { title: 'Centrală termică pe gaz în 2026: preț, montaj, ISCIR', url: 'https://energieacasa.ro/ghid/centrala-termica-pe-gaz-pret-montaj-2026' },
  solApa: { title: 'Pompă aer-apă sau sol-apă, comparație 2026', url: 'https://energieacasa.ro/ghid/pompa-de-caldura-aer-apa-vs-sol-apa' },
  condens: { title: 'Temperatura ideală de tur și retur la centrala în condensare', url: 'https://playtech.ro/2025/temperatura-ideala-pentru-tur-si-retur-la-o-centrala-in-condensare-valorile-care-reduc-factura-cu-pana-la-30/' },
  pardoseala: { title: 'Cât costă încălzirea în pardoseală în 2026', url: 'https://devizrapid.ro/blog/cat-costa-incalzirea-in-pardoseala-2026' },
  uponor: { title: 'Uponor Classic, informații tehnice pentru pardoseală', url: 'https://brandportal.uponor.com/m/451ba5f4fd64c9f8/original/TI-Classic-UFH-C-RO-1144032-v2.pdf' },
  radiator: { title: 'Radiator Classic K 22/600/1000, putere la 75/65 și 55/45', url: 'https://www.termix.ro/en/cumpara/radiator-classic-k-22-600-1000-31240' },
  aer: { title: 'Passipedia: calitatea aerului interior', url: 'https://www.passipedia.org/_media/picopen/21_fact_sheet_indoor_air_quality.pdf?cache=' },
  ventilatieCost: { title: 'Ventilație cu recuperare: ghid și costuri 2026', url: 'https://energieacasa.ro/ghid/ventilatie-cu-recuperare-caldura-vmc' },
  ventilatie: { title: 'Cât costă o ventilație cu recuperare de căldură', url: 'https://casamagazin.ro/cat-costa-instalarea-unei-ventilatii/' },
  ventilatie2: { title: 'Cost ventilație cu recuperare de căldură (Rovento)', url: 'https://rovento.ro/cost-ventilatie-cu-recuperare-de-caldura/' },
  roua: { title: 'Uponor, set senzor pentru punctul de rouă', url: 'https://brandportal.uponor.com/m/ffb2aa6b990b0e5/original/SD-Base-cond-set-S-80-230V-RO-1143069-v1.pdf' },
  ceFosil: { title: 'Comisia Europeană: fără finanțare pentru cazane fosile din 2025', url: 'https://energy.ec.europa.eu/news/commission-issues-guidance-phasing-out-financing-stand-alone-fossil-fuel-boilers-2025-2024-10-17_en' },
  zeb: { title: 'Comisia Europeană: clădiri cu emisii zero', url: 'https://energy.ec.europa.eu/topics/energy-efficiency/energy-efficient-buildings/nearly-zero-energy-and-zero-emission-buildings_en' },
  epbdRo: { title: 'Transpunerea EPBD în România, stadiul 2026', url: 'https://www.zephren.ro/ghiduri/transpunere-epbd-romania' },
  ets2: { title: 'Prețul carbonului la carburanți și gaz: România cere amânare', url: 'https://www.dailybriefing.ro/p/romania-cere-amanarea-pretului-carbonului' },
  ets2CE: { title: 'Comisia Europeană: noul ETS pentru clădiri și transport pornește în 2028', url: 'https://climate.ec.europa.eu/news-other-reads/news/commission-welcomes-agreement-key-safeguards-new-emissions-trading-system-buildings-and-road-2026-06-11_en' },
  casaVerde: { title: 'Casa Verde Baterii: înscrieri 20-25 noiembrie 2026', url: 'https://alba24.ro/casa-verde-baterii-2026-incep-inscrierile-pentru-persoanele-fizice-cati-bani-primesc-prosumatorii-si-care-sunt-conditiile-1168641.html' },
}

const m: Module = {
  id: 'incalzire',
  title: 'Încălzire, răcire și ventilație',
  summary: 'Câtă căldură pierde casa, ce sursă o pune la loc cel mai ieftin și cum ajunge ea în camere fără condens și fără aer stătut.',
  layer: 'incalzire',
  lessons: [
    {
      id: 'incalzire-necesar-de-caldura',
      title: 'Câtă căldură îi trebuie casei tale?',
      minutes: 9,
      goal: 'La final știi să estimezi necesarul în kW, să explici diferența dintre kW și kWh și de ce izolația vine prima.',
      steps: [
        { type: 'estimate', question: 'O casă nouă, bine izolată, are 140 m². Ce putere de încălzire îi trebuie în cea mai geroasă noapte?', min: 1, max: 30, step: 1, unit: 'kW', answer: 6, tolerance: 2,
          why: 'Casele noi au nevoie de circa 30-50 W pe metru pătrat, deci între 4 și 7 kW. Regula veche de 100 W pe metru pătrat ar da 14 kW, adică un aparat de două ori mai mare și mai scump decât trebuie.' },
        { type: 'text', title: 'Casa e o găleată cu găuri', body: [
          'Căldura iese prin pereți, acoperiș, ferestre, podea și prin aerul care scapă. Sistemul de încălzire toarnă la loc exact cât se pierde. Atât.',
          'Ai două variante: torni mai mult sau astupi găurile. Izolația astupă o singură dată și lucrează 30-50 de ani fără factură. De aceea ea se hotărăște înaintea centralei.' ],
          figure: { kind: 'bars', title: 'Pierderi la ger, în funcție de casă (repere)', unit: 'W/m²', best: 'low', rows: [ { label: 'Casă din anii 80, neizolată', value: 120 }, { label: 'Casă din anii 2000, izolată subțire', value: 60 }, { label: 'Casă nouă, nZEB', value: 35 } ] } },
        { type: 'match', question: 'Nu încurca putere cu energie. Potrivește.', pairs: [
          { left: 'kW', right: 'Cât de tare încălzește acum' }, { left: 'kWh', right: 'Cât ai consumat în timp' }, { left: 'W/m²', right: 'Necesarul la ger, pe suprafață' }, { left: 'kWh/m² pe an', right: 'Consumul casei într-un an' } ],
          why: 'kW alege mărimea aparatului, kWh face factura. E ca la mașină: caii putere îți spun cât poate trage, litrii cât ai plătit.' },
        { type: 'text', title: 'Un perete, un calcul', body: [
          'Pierderea printr-un perete e simplă: suprafață ori **U** ori diferența de temperatură. **U** spune câți wați trec printr-un metru pătrat la fiecare grad diferență. Mic e bine.',
          'Exemplu: 150 m² de perete, 20 °C în casă, -15 °C afară. Cu cărămidă neizolată (U în jur de 1,5) pierzi aproape 7,9 kW. Cu perete la nivelul recomandat azi (U 0,25) pierzi 1,3 kW.' ],
          figure: { kind: 'layers', direction: 'horizontal', from: 'Afară, -15 °C', to: 'În casă, 20 °C', layers: [ { name: 'Tencuială decorativă', mm: 5, texture: 'plaster' }, { name: 'Vată bazaltică sau polistiren', mm: 150, texture: 'mineralwool', note: 'Aici se oprește cea mai mare parte din căldură.' }, { name: 'Cărămidă cu goluri', mm: 250, texture: 'hollowbrick' }, { name: 'Tencuială interioară', mm: 15, texture: 'plaster' } ] } },
        { type: 'choice', question: 'Ai 40.000 lei și o casă veche, neizolată, cu centrală funcțională. Unde pui banii întâi?', options: [
          { text: 'În pompă de căldură, că e cea mai eficientă', correct: false, why: 'Ai cumpăra un aparat mare pentru pierderi mari. După izolare ar rămâne supradimensionat, cu porniri și opriri dese.' },
          { text: 'În izolația podului, apoi a pereților', correct: true, why: 'Podul e de obicei cel mai ieftin metru pătrat de izolat, pentru că nu cere schelă. După aceea, orice sursă ai alege va fi mai mică.' },
          { text: 'În radiatoare noi, mai mari', correct: false, why: 'Radiatoarele dau căldura mai bine, dar nu reduc ce pierde casa. Ele contează când cobori temperatura apei, ca pas următor.' } ] },
        { type: 'facts', title: 'Repere pentru o casă nouă în România', rows: [
          { label: 'Pereți', value: 'R de cel puțin 4,0, adică U sub 0,25', note: 'La pereți, acoperiș și placă, valorile din Mc 001-2022 sunt recomandate. Obligatoriu e consumul total.' },
          { label: 'Acoperiș sau planșeu de pod', value: 'R de cel puțin 6,67, U sub 0,15' },
          { label: 'Placă pe sol', value: 'R de cel puțin 5,0, U sub 0,20' },
          { label: 'Energie primară totală', value: 'circa 120-148 kWh/m² pe an', note: 'Maximul obligatoriu la case individuale, după zona climatică.' },
          { label: 'Din surse regenerabile', value: 'cel puțin 30%', note: 'Din care minimum 10% produse la fața locului.' } ] },
        { type: 'order', question: 'În ce ordine iei deciziile despre căldură?', items: [ 'Forma casei și orientarea ferestrelor', 'Izolația și etanșeitatea', 'Calculul necesarului pe fiecare cameră', 'Distribuția: pardoseală sau radiatoare', 'Sursa de căldură și mărimea ei' ],
          why: 'Fiecare pas îl face pe următorul mai mic. Cine începe cu centrala dimensionează pe ghicite și de obicei cumpără prea mult.' },
        { type: 'house', title: 'Privește casa ca pe un termos', layer: 'izolatie', body: [
          'Caută colțurile: buiandrugi, balcon, soclu, marginea ferestrei. Acolo stratul izolator se întrerupe și apare **puntea termică**, un drum scurt pentru căldură. E și locul preferat al mucegaiului, pentru că suprafața e rece.' ] },
        { type: 'scenario', situation: 'Trei firme îți fac ofertă pentru aceeași casă nouă de 130 m². Prima propune 16 kW „ca să fie”, a doua 7 kW după un calcul pe camere, cu apa caldă inclusă, a treia 5 kW fără să întrebe de izolație.', question: 'Cu cine continui discuția?', options: [
          { text: 'Cu prima, puterea în plus nu strică', result: 'gresit', outcome: 'La pompe de căldură strică: aparatul pornește și se oprește des, consumă mai mult și se uzează. În plus, plătești kW nefolosiți.' },
          { text: 'Cu a doua, și îi cer calculul în scris', result: 'bun', outcome: 'Cineva care calculează pe camere știe și unde pune circuitele. Calculul rămâne util pentru orice altă ofertă.' },
          { text: 'Cu a treia, dacă îmi arată pe ce se bazează', result: 'merge', outcome: 'Cei 5 kW pot fi corecți pentru o casă foarte bine izolată. Fără calcul e un pariu, deci cere-l înainte de contract.' } ] },
      ],
      remember: [ 'Întâi micșorezi pierderile, apoi alegi sursa.', 'O casă nouă cere circa 30-50 W/m², una veche neizolată poate trece de 100.', 'Nu semna nicio ofertă fără calculul necesarului pe camere.' ],
      sources: [S.necesar, S.dimensionare, S.mc001, S.nzeb],
    },
    {
      id: 'incalzire-surse-de-caldura',
      title: 'Gaz, pompă, peleți sau lemne: ce alegi?',
      minutes: 12,
      goal: 'La final știi să compari sistemele după investiție, cost pe kWh util și efort, nu după reclamă.',
      steps: [
        { type: 'choice', question: 'O pompă de căldură consumă 1 kWh de curent și dă 4 kWh de căldură. Cum e posibil?', options: [
          { text: 'Are un randament de 400%, creează energie', correct: false, why: 'Energia nu se creează. Raportul depășește 1 pentru că numărăm doar curentul plătit, nu și căldura luată gratis de afară.' },
          { text: 'Mută 3 kWh de căldură din aer, folosind 1 kWh ca să îi care', correct: true, why: 'E un frigider întors pe dos. Chiar și aerul de -10 °C are căldură, iar agentul frigorific e și mai rece decât el, deci o poate prelua.' },
          { text: 'E o cifră de reclamă, în realitate consumă la fel ca un calorifer', correct: false, why: 'Fraunhofer a măsurat 77 de sisteme în case existente. Media anuală a fost 3,4 la cele aer-apă și 4,3 la cele cu solul. Diferențele le fac montajul și temperatura apei.' } ] },
        { type: 'text', title: 'Randament, COP și SCOP', body: [
          '**Randamentul** spune cât din combustibil ajunge căldură. O centrală în condensație recuperează și căldura din aburul gazelor arse și ajunge peste 90% din energia plătită pe factură.',
          '**COP** e raportul unei pompe într-un anumit moment, la o anumită temperatură. **SCOP** e media pe tot sezonul, deci cifra care contează la factură. Întreabă mereu la ce temperatură a apei a fost măsurat.' ],
          figure: { kind: 'bars', title: 'Căldură pentru 1 kWh plătit (apă la 35 °C, estimare)', unit: 'kWh', best: 'high', rows: [ { label: 'Peleți', value: 0.88 }, { label: 'Gaz în condensație', value: 0.92 }, { label: 'Centrală electrică', value: 0.99 }, { label: 'Pompă aer-apă', value: 3.8 }, { label: 'Pompă sol-apă', value: 4.5 } ] } },
        { type: 'text', title: 'Prețul unui kWh de căldură', body: [
          'Împarți prețul energiei la randament. Gaz: 0,36 lei / 0,92 = 0,39 lei. Pompă aer-apă: 1,60 lei / 3,8 = 0,42 lei. Aproape la fel.',
          'Sunt prețuri din decembrie 2026, cu TVA, iar 0,36 e o valoare de mijloc: casnicii au plătit în medie 0,31, iar mediana ofertelor e 0,44. La curent ofertele merg de la 1,19 la 2,76 lei/kWh, deci contractul contează cât aparatul. Cu 1,19 lei, pompa coboară la 0,31.' ],
          figure: { kind: 'bars', title: 'Cost pe an pentru 10.000 kWh de căldură', unit: 'lei', best: 'low', rows: [ { label: 'Lemne, gazeificare', value: 2600 }, { label: 'Pompă sol-apă', value: 3550 }, { label: 'Gaz în condensație', value: 3900 }, { label: 'Pompă aer-apă', value: 4200 }, { label: 'Aer condiționat', value: 4450 }, { label: 'Peleți', value: 5300 }, { label: 'Centrală electrică', value: 16150 } ] } },
        { type: 'match', question: 'Ce te costă în afară de bani?', pairs: [
          { left: 'Lemne', right: 'Timp zilnic și lemn uscat 1-2 ani' }, { left: 'Peleți', right: 'Depozit uscat și cenușă' }, { left: 'Gaz', right: 'Branșament și două verificări la 2 ani' }, { left: 'Pompă aer-apă', right: 'Loc pentru unitatea exterioară' } ],
          why: 'Costul pe hârtie al lemnelor e cel mai mic, dar presupune cineva acasă în fiecare zi de iarnă. Pune-ți întrebarea și pentru vârsta la care nu vei mai vrea să cari.' },
        { type: 'facts', title: 'Investiția, sursă cu montaj, pentru 120-150 m²', rows: [
          { label: 'Centrală electrică', value: '6.000-12.000 lei' }, { label: 'Gaz în condensație', value: '10.000-24.000 lei', note: 'Centrala montată costă 6.000-12.000 lei. Restul e instalația de gaz din casă, cu proiect, și eventual boilerul.' }, { label: 'Aer condiționat multisplit', value: '10.000-20.000 lei', note: 'Plus o soluție separată pentru apă caldă.' }, { label: 'Peleți', value: '15.000-35.000 lei' }, { label: 'Pompă aer-apă', value: '30.000-48.000 lei', note: 'Cu boiler, vas tampon și punere în funcțiune. Unele oferte pornesc de la 25.000 sau trec de 50.000.' }, { label: 'Pompă sol-apă', value: '70.000-130.000 lei', note: 'Cu două foraje de circa 100 m. Sursele diferă mult, deci cere ofertă.' } ] },
        { type: 'lab', title: 'Compară pe casa ta', lab: 'incalzire', mission: 'Pune o casă de 130 m² bine izolată și compară gazul cu pompa aer-apă pe 15 ani. Apoi schimbă izolația cu una slabă. Urmărește ce se schimbă mai mult: diferența dintre sisteme sau factura totală.' },
        { type: 'estimate', question: 'Curentul costă 1,60 lei/kWh, gazul 0,36 lei/kWh, iar centrala are randament de 0,92. De la ce SCOP devine pompa mai ieftină la consum?', min: 1, max: 8, step: 0.5, unit: 'SCOP', answer: 4, tolerance: 0.5,
          why: '1,60 împărțit la 0,39 dă cam 4,1. Dacă ai contract de curent la 1,19 lei, pragul scade pe la 3. De aceea contează enorm furnizorul, panourile și apa călduță, nu fierbinte.' },
        { type: 'text', title: 'Unde nu ai voie să improvizezi', body: [
          'Instalația de gaz se proiectează și se execută numai de firme autorizate ANRE. Se verifică la 2 ani și se revizuiește la 10. Centrala o montează și o pornește o firmă autorizată ISCIR, care o verifică și ea la 2 ani, pe orice combustibil.',
          'Cu geam termopan lângă aparatul pe gaz, norma cere **detector de gaze** care închide singur robinetul. **Monoxidul de carbon** e alt pericol: vine din ardere și coș înfundat și nu are miros. Pentru el pui separat un detector de CO lângă dormitor. La centrala pe gaz, coșul se curăță cel puțin o dată pe an, iar la cea pe lemne sau peleți, de cel puțin două ori.' ] },
        { type: 'scenario', situation: 'Construiești o casă nouă de 130 m², izolată bine. Ai gaz în stradă și bani fie pentru gaz plus panouri, fie pentru pompă de căldură.', question: 'Ce alegi?', options: [
          { text: 'Pompă de căldură cu pardoseală, panouri mai târziu', result: 'bun', outcome: 'Costul pe an e apropiat de al gazului, primești și răcire, atingi mai ușor cei 30% regenerabil și scapi de branșament și coș. Panourile scad apoi factura.' },
          { text: 'Gaz în condensație cu pardoseală și panouri', result: 'merge', outcome: 'Investiție mai mică și cost bun azi. Lucrând deja cu apă călduță, poți schimba sursa peste 15 ani fără să spargi. Rămâne riscul prețului gazului.' },
          { text: 'Centrală electrică și multe panouri', result: 'gresit', outcome: 'Iarna, când ai nevoie de căldură, panourile produc cel mai puțin. Surplusul de vară nu se mută în ianuarie, pentru că regularizarea e lunară.' } ] },
      ],
      remember: [ 'Costul căldurii: prețul energiei împărțit la randament sau la SCOP.', 'La prețurile din decembrie 2026, gazul și pompa aer-apă sunt aproape la egalitate.', 'În casă nouă alegem pompă aer-apă, în casă veche cu gaz izolăm întâi.' ],
      sources: [S.curent, S.gazOferte, S.gaz, S.ieftina, S.lemne, S.lemneCentrala, S.fraunhofer, S.gazPret, S.bransament, S.solApa, S.iscir, S.i13, S.detector, S.peleti, S.pompaPret],
    },
    {
      id: 'incalzire-distributie',
      title: 'Pardoseală, radiatoare sau ventiloconvectoare?',
      minutes: 10,
      goal: 'La final știi ce înseamnă temperatura de tur și cum alegi felul în care căldura ajunge în cameră.',
      steps: [
        { type: 'estimate', question: 'Un radiator dă 1.736 W cu apă la 75 °C. Cât mai dă cu apă la 55 °C?', min: 200, max: 1700, step: 50, unit: 'W', answer: 900, tolerance: 200,
          why: 'Fișa unui radiator tip 22 de 600 x 1000 mm arată 877 W la 55/45 °C, cam jumătate. Radiatorul e același, dar apa e în medie cu 30 de grade mai caldă decât camera, nu cu 50, iar căldura cedată scade și mai repede.' },
        { type: 'text', title: 'Temperatura de tur', body: [
          'Apa pleacă de la sursă caldă, **pe tur**, și se întoarce mai rece, **pe retur**. Cu cât suprafața care încălzește e mai mare, cu atât apa poate fi mai rece pentru aceeași căldură.',
          'Apa mai rece e aur: pompa consumă mai puțin, iar centrala pe gaz condensează cu adevărat doar dacă returul e sub vreo 55 °C.' ],
          figure: { kind: 'bars', title: 'Temperatura de tur uzuală', unit: '°C', best: 'low', rows: [ { label: 'Pardoseală', value: 35 }, { label: 'Tavan radiant', value: 35 }, { label: 'Ventiloconvectoare', value: 45 }, { label: 'Radiatoare mari', value: 50 }, { label: 'Radiatoare vechi, mici', value: 70 } ] } },
        { type: 'text', title: 'Pardoseala, strat cu strat', body: [
          'Țevile stau pe izolație și sunt acoperite de șapă. Toată podeaua devine un radiator mare și blând. Suprafața rămâne pe la 29 °C cel mult în zonele de stat, altfel devine neplăcută.',
          'Șapa se încălzește greu și se răcește greu. Pentru o casă locuită zilnic e un avantaj, pentru o cabană de weekend e un defect.' ],
          figure: { kind: 'layers', direction: 'vertical', from: 'Camera', to: 'Placa de beton', layers: [ { name: 'Gresie și adeziv', mm: 15, texture: 'tile', note: 'Parchetul stratificat merge, covoarele groase nu.' }, { name: 'Șapă peste țevi', mm: 45, texture: 'screed' }, { name: 'Țevi de 16 mm în șapă', mm: 16, texture: 'pvc' }, { name: 'Izolație EPS', mm: 100, texture: 'eps', note: 'Groasă la parter, mai subțire la etaj.' }, { name: 'Placă de beton', mm: 150, texture: 'reinforced' } ] } },
        { type: 'choice', question: 'Vrei parchet masiv de 22 mm și covoare groase în living. Ce se întâmplă cu încălzirea în pardoseală?', options: [
          { text: 'Nimic, căldura trece oricum', correct: false, why: 'Trece, dar mai puțină. Lemnul gros și covorul sunt izolație pusă exact în fața sursei de căldură.' },
          { text: 'Parchetul arde de la căldură', correct: false, why: 'Nu arde, dar lemnul masiv lucrează și poate crăpa. Producătorii limitează de obicei suprafața lemnului la 26-27 °C.' },
          { text: 'Camera se încălzește mai greu și trebuie apă mai caldă pe tur', correct: true, why: 'Apa mai caldă scade randamentul pompei. Alege gresie sau parchet stratificat potrivit și pune covoare subțiri, nu pe toată suprafața.' } ] },
        { type: 'match', question: 'Potrivește camera cu sistemul.', pairs: [
          { left: 'Parter cu gresie', right: 'Pardoseală' }, { left: 'Baie', right: 'Pardoseală și radiator de prosop' }, { left: 'Dormitor la etaj, renovat', right: 'Radiator mare de oțel' }, { left: 'Birou folosit câteva ore', right: 'Ventiloconvector' } ],
          why: 'Ventiloconvectorul e un radiator cu ventilator: încălzește și răcește repede, dar se aude puțin. Radiatorul se potrivește la renovare, pentru că nu ridici podeaua.' },
        { type: 'text', title: 'Cât costă', body: [
          'Pardoseala cu apă costă de obicei 110-280 lei/m² montată, fără șapă și fără sursă. Un radiator de oțel tip 22 de 600 x 1000 mm pornește de la circa 290 lei, plus robineți și montaj.',
          'Tavanul radiant încălzește plăcut și e foarte bun la răcire, dar e mai scump și cere finisaj de gips-carton planificat. La pereți înalți și case bine izolate dă rezultate excelente.' ] },
        { type: 'house', title: 'Vezi circuitele prin casă', layer: 'incalzire', body: [
          'Fiecare cameră are propriul circuit, plecat din **distribuitor**. Țevile vin mai dese lângă ferestrele mari și lipsesc sub mobilierul fix de bucătărie. Pe desen, notează unde vor fi dulapurile înainte de pozare.' ] },
        { type: 'order', question: 'Ordinea corectă la încălzirea în pardoseală:', items: [ 'Bandă perimetrală lângă pereți', 'Izolație EPS sau XPS, cu folie', 'Țevi pozate și prinse', 'Probă de presiune, țevile rămân sub presiune', 'Turnarea șapei', 'Uscare, apoi încălzire treptată' ],
          why: 'Banda pleacă de pe placă și lasă șapa să se dilate, altfel crapă. Presiunea ținută la turnare arată imediat o țeavă înțepată. Încălzirea bruscă a unei șape umede o fisurează.' },
        { type: 'scenario', situation: 'Renovezi o casă din 1975 cu radiatoare de fontă. Ai izolat pereții și podul, iar acum vrei pompă de căldură.', question: 'Cum verifici dacă radiatoarele rămân?', options: [
          { text: 'Le schimb pe toate cu pardoseală', result: 'merge', outcome: 'Ar funcționa foarte bine, dar înseamnă spart, șapă și înălțime pierdută. Are sens doar dacă refaci oricum podelele.' },
          { text: 'Cobor turul la 50 °C o iarnă și văd ce camere rămân reci', result: 'bun', outcome: 'E testul cel mai ieftin. După izolare, multe radiatoare vechi ajung supradimensionate. Schimbi doar pe cele care nu fac față.' },
          { text: 'Pun pompa și țin apa la 70 °C', result: 'gresit', outcome: 'Unele pompe pot, dar consumă mult mai mult curent. La 70 °C pierzi tocmai avantajul pentru care ai plătit-o.' } ] },
      ],
      remember: [ 'Suprafață mare înseamnă apă mai rece și factură mai mică.', 'Casă nouă: pardoseală la 35 °C. Renovare: radiatoare mai mari la 45-50 °C.', 'Finisajul de deasupra face parte din sistemul de încălzire.' ],
      sources: [S.centralaGaz, S.fraunhofer, S.radiator, S.condens, S.uponor, S.pardoseala],
    },
    {
      id: 'incalzire-ventilatie-si-racire',
      title: 'De ce e aer stătut într-o casă perfect izolată?',
      minutes: 10,
      goal: 'La final știi cât aer proaspăt îți trebuie, ce face recuperatorul de căldură și cum răcești fără condens.',
      steps: [
        { type: 'scenario', situation: 'Ți-ai pus termopane noi și ai izolat casa. În prima iarnă apar pete negre în colțul dormitorului și apă pe geam dimineața.', question: 'Care e explicația?', options: [
          { text: 'Termopanele sunt proaste', result: 'gresit', outcome: 'De fapt își fac treaba prea bine: nu mai lasă aerul să treacă. Ferestrele vechi ventilau casa prin rosturi, fără voia ta.' },
          { text: 'Umezeala din casă nu mai are pe unde ieși', result: 'bun', outcome: 'Doi oameni care dorm scot vapori toată noaptea. Aerul cald îi ține până întâlnește un colț rece, unde devin apă, apoi mucegai.' },
          { text: 'Peretele trage apă de afară', result: 'merge', outcome: 'Se poate, mai ales lângă soclu, și merită verificat. Dar petele din colțul de sus, apărute după etanșare, arată aproape sigur condens.' } ] },
        { type: 'text', title: 'Cât aer îți trebuie', body: [
          'Reperul folosit în Europa e circa **30 m³ de aer proaspăt pe oră pentru fiecare om**. Atât ține dioxidul de carbon pe la 1.000 ppm. Peste, te trezești cu capul greu.',
          'Pentru confort, umiditatea stă bine între 40 și 60%. Sub 30% ți se usucă nasul, peste 60% mult timp apare mucegaiul. Un higrometru ieftin îți spune mai mult decât mirosul.' ] },
        { type: 'estimate', question: 'Dormitor pentru doi, ușa și fereastra închise, 8 ore. Câți metri cubi de aer proaspăt ar trebui să intre în total?', min: 50, max: 1000, step: 10, unit: 'm³', answer: 480, tolerance: 100,
          why: 'Doi oameni ori 30 m³ ori 8 ore. Camera are poate 35 m³, deci tot aerul ar trebui schimbat de vreo 14 ori într-o noapte. Nu o faci deschizând fereastra seara, cinci minute.' },
        { type: 'text', title: 'Recuperatorul de căldură', body: [
          'Un ventilator scoate aerul umed din băi și bucătărie, altul aduce aer proaspăt în dormitoare și living. În mijloc, cele două fluxuri trec unul pe lângă altul fără să se amestece și schimbă căldura.',
          'Producătorii declară 80-95% recuperare. La ger, aerul de -10 °C poate intra în cameră pe la 15 °C, filtrat. Seamănă cu două țevi lipite, una caldă și una rece.' ],
          figure: { kind: 'sequence', steps: [ { title: 'Aer proaspăt de afară', detail: 'Trece prin filtru: praf, polen, fum.' }, { title: 'Schimbătorul de căldură', detail: 'Preia căldura aerului care iese.' }, { title: 'Dormitoare și living', detail: 'Intră aer curat, temperat.' }, { title: 'Pe sub uși, spre hol', detail: 'Aerul are nevoie de un spațiu sub ușă.' }, { title: 'Băi și bucătărie', detail: 'De aici se extrage aerul umed.' } ] } },
        { type: 'text', title: 'Merită banii?', body: [
          'La o casă de 130 m², aerul proaspăt cere în jur de 170 m³ pe oră. Fără recuperare, asta înseamnă circa 4.000 kWh de căldură pe an, adică 1.600 lei la prețurile de azi. Recuperatorul salvează cea mai mare parte, dar consumă și el curent.',
          'Un sistem centralizat costă orientativ 10.000-30.000 lei la o casă de 120-160 m², după aparat și tubulatură. Îl cumperi pentru aer bun și casă uscată, nu ca investiție care se plătește repede.' ],
          figure: { kind: 'bars', title: 'Căldură pierdută prin aer, casă de 130 m² (estimare)', unit: 'kWh/an', best: 'low', rows: [ { label: 'Ferestre deschise corect', value: 4100 }, { label: 'Ventilație cu recuperare de 80%', value: 800 } ] } },
        { type: 'choice', question: 'Vara vrei să răcești prin încălzirea în pardoseală. Care e pericolul?', options: [
          { text: 'Podeaua prea rece se umezește, ca un pahar cu gheață', correct: true, why: 'Când suprafața coboară sub **punctul de rouă**, vaporii din aer devin apă. De aceea se folosește senzor de umiditate care oprește răcirea și se ține apa pe la 18-20 °C.' },
          { text: 'Îngheață apa din țevi', correct: false, why: 'Apa circulă la 16-20 °C, departe de îngheț. Problema nu e în țeavă, ci pe suprafața ei și a podelei.' },
          { text: 'Răcirea crapă gresia', correct: false, why: 'Diferența e de câteva grade, mai mică decât la încălzire. Fisurile vin de obicei din șapă și lipsa rosturilor.' } ] },
        { type: 'match', question: 'Potrivește metoda de răcire cu ce primești.', pairs: [
          { left: 'Umbrire exterioară', right: 'Oprește căldura înainte de geam' }, { left: 'Pardoseală rece', right: 'Răcire blândă, câteva grade' }, { left: 'Ventiloconvector', right: 'Răcire puternică, scoate și umezeala' }, { left: 'Aer condiționat', right: 'Răcire rapidă, pe cameră' } ],
          why: 'Începe cu umbrirea, pentru că nu consumă nimic. Ventilația cu recuperare nu răcește casa: noaptea poate aduce aer rece ocolind schimbătorul, dar debitul e mic.' },
        { type: 'house', title: 'Urmărește drumul aerului', layer: 'ventilatie', body: [
          'Observă tubulatura: aerul intră în camerele curate și iese din cele umede. Tuburile ocupă 7-20 cm în tavan sau în șapă, deci se hotărăsc odată cu planșeele. După finisaje, varianta realistă sunt aparatele descentralizate, montate prin perete.' ] },
        { type: 'scenario', situation: 'Casa e la stadiul de roșu. Buget: ori ventilație cu recuperare, ori parchet mai scump.', question: 'Ce faci?', options: [
          { text: 'Parchetul, și aerisesc de trei ori pe zi', result: 'merge', outcome: 'Merge dacă ești acasă și ai disciplină: 5-10 minute cu ferestrele larg deschise, dimineața, seara și după duș. Noaptea, dormitorul rămâne nerezolvat.' },
          { text: 'Montez acum măcar tubulatura, aparatul mai târziu', result: 'bun', outcome: 'Tuburile costă puțin cât casa e goală și sunt aproape imposibil de adăugat ulterior. Parchetul îl poți schimba oricând.' },
          { text: 'Niciuna, las o fereastră rabatată permanent', result: 'gresit', outcome: 'Fereastra rabatată răcește spaleta și pereții din jur, tocmai unde vrei să eviți condensul. Pierzi mult și schimbi aerul încet.' } ] },
      ],
      remember: [ 'Casă etanșă fără ventilație înseamnă condens și mucegai.', 'Circa 30 m³ de aer proaspăt pe oră de om, umiditate între 40 și 60%.', 'Tubulatura se pune la roșu, chiar dacă aparatul vine mai târziu.' ],
      sources: [S.aer, S.ventilatieCost, S.ventilatie, S.ventilatie2, S.roua],
    },
    {
      id: 'incalzire-reguli-si-alegere',
      title: 'Se interzic centralele pe gaz? Cum alegi acum?',
      minutes: 10,
      goal: 'La final știi ce spun regulile valabile la sfârșitul lui 2026 și cum ajungi la o decizie pentru casa ta.',
      steps: [
        { type: 'choice', question: 'Auzi la știri: „UE interzice centralele pe gaz.” Ce e adevărat în decembrie 2026?', options: [
          { text: 'Trebuie să îți scoți centrala până în 2030 și să treci pe pompă de căldură, altfel iei amendă', correct: false, why: 'Nicio regulă nu te obligă să demontezi o centrală care funcționează. Confuzia vine de la termenele pentru clădiri noi.' },
          { text: 'Nu s-a schimbat nimic, sunt doar zvonuri', correct: false, why: 'S-au schimbat banii și direcția: statele nu mai pot da subvenții pentru centrale fosile de sine stătătoare, iar casele noi primesc cerințe tot mai stricte.' },
          { text: 'Poți monta și repara, dar fără subvenții noi pentru centrale doar pe gaz', correct: true, why: 'Din 1 ianuarie 2025, statele UE nu mai pot stimula financiar cazanele fosile de sine stătătoare. Anul 2040 e ținta de renunțare din planurile naționale, nu o dată de demontare la tine acasă.' } ] },
        { type: 'text', title: 'Direcția, pe ani', body: [
          'Directiva europeană EPBD cere clădiri noi cu emisii zero, adică fără ardere de combustibil fosil la fața locului. Termenul e 2028 pentru cele publice și 2030 pentru toate celelalte.',
          'România trebuia să o treacă în legea națională până la 29 mai 2026 și a întârziat, ca și alte state. Până la noua lege rămân cerințele nZEB. O casă începută acum va fi însă vândută într-o lume cu regulile noi.' ],
          figure: { kind: 'sequence', steps: [ { title: 'Sfârșitul lui 2020', detail: 'Clădirile noi din România trebuie să fie nZEB.' }, { title: '2025', detail: 'Se opresc subvențiile UE pentru cazane fosile de sine stătătoare.' }, { title: '2028', detail: 'E programat costul de carbon ETS2 la gaz și carburanți.' }, { title: '2030', detail: 'Clădirile noi trebuie să fie cu emisii zero.' }, { title: '2040', detail: 'Ținta UE de renunțare la cazanele fosile.' } ] } },
        { type: 'facts', title: 'nZEB, pe înțelesul tuturor', rows: [
          { label: 'Ce înseamnă', value: 'consum de energie aproape zero', note: 'De fapt consum mic, nu zero.' },
          { label: 'Regenerabil', value: 'cel puțin 30%', note: 'Minimum 10% la fața locului, cu pompă de căldură sau panouri. Restul poate veni și cu garanții de origine.' },
          { label: 'Cine calculează', value: 'auditorul energetic de gradul I', note: 'După metodologia Mc 001-2022.' },
          { label: 'Când se vede', value: 'la autorizare și la recepție', note: 'Întâi raportul de conformare nZEB, apoi certificatul energetic. Fără certificat, recepția e nulă.' } ] },
        { type: 'text', title: 'Prețul gazului, după plafonul fix', body: [
          'Plafonul fix de 0,31 lei/kWh s-a încheiat la 31 martie 2026. Până la 31 martie 2027 plătești cel mai mic dintre prețul din contract și o formulă din OUG 12/2026: gaz de la producător la 110 lei/MWh, adaos de furnizare de cel mult 15 lei/MWh, tarife și TVA. Prelungirea e doar propusă.',
          'Din 2028 e prevăzut costul de carbon ETS2. Mai multe state cer amânarea până în 2030, dar la sfârșitul lui 2026 data nu s-a schimbat. O estimare din presă vorbește de 45-70 lei/MWh în plus la gaz, fără TVA, adică 5-8 bani pe kWh cu TVA.' ],
          figure: { kind: 'bars', title: 'Gaz: preț azi și scenarii cu ETS2 (estimare)', unit: 'bani/kWh', best: 'low', rows: [ { label: 'Decembrie 2026', value: 36 }, { label: 'Cu ETS2, scenariu mic', value: 41.5 }, { label: 'Cu ETS2, scenariu mare', value: 44.5 } ] } },
        { type: 'choice', question: 'Contezi pe Casa Verde pentru pompa de căldură din 2026. E o idee bună?', options: [
          { text: 'Nu, planific fără subvenție și o consider un bonus dacă apare', correct: true, why: 'În 2026 nu a existat sesiune pentru pompe de căldură sau panouri noi. Pentru persoane fizice s-a deschis Casa Verde Baterii, doar pentru prosumatori, cu înscrieri închise pe 25 noiembrie.' },
          { text: 'Da, programul se redeschide în fiecare an', correct: false, why: 'Sesiunile au venit neregulat, cu reguli schimbate de fiecare dată. Un șantier nu poate sta un an după un ghid de finanțare.' },
          { text: 'Da, dacă încep lucrarea și depun actele după', correct: false, why: 'Programele cer de obicei aprobare înainte de achiziție. Lucrarea deja făcută riscă să nu fie eligibilă. Verifică ghidul pe afm.ro.' } ] },
        { type: 'match', question: 'Alege varianta de pornire pentru fiecare situație.', pairs: [
          { left: 'Casă nouă, bine izolată', right: 'Pompă aer-apă cu pardoseală' }, { left: 'Casă veche, gaz în stradă', right: 'Izolație, apoi condensație la 50 °C' }, { left: 'Sat fără gaz, casă veche', right: 'Lemne sau peleți, cu puffer' }, { left: 'Cabană de weekend', right: 'Aer condiționat și sobă' } ],
          why: 'Nu există cel mai bun sistem, ci cel mai potrivit pentru izolația, combustibilul și timpul tău. La cabană contează să se încălzească repede, nu eficiența pe zece ani.' },
        { type: 'order', question: 'Pune în ordine drumul spre decizie.', items: [ 'Calculul necesarului de căldură', 'Lista surselor disponibile la adresă', 'Costul pe 15 ani pentru 2-3 variante', 'Trei oferte cu aceeași listă de echipamente', 'Contract cu punere în funcțiune și service' ],
          why: 'Ofertele se pot compara doar dacă pornesc de la același necesar. Fără listă comună, cea mai ieftină e de obicei cea din care lipsește boilerul sau vasul tampon.' },
        { type: 'lab', title: 'Testează-ți decizia la prețuri mai mari', lab: 'incalzire', mission: 'Compară sistemele pentru casa ta, apoi pune o casă mai prost izolată. Notează care sistem îți schimbă cel mai mult factura. Un sistem bun e cel cu care poți trăi și în scenariul neplăcut.' },
        { type: 'scenario', situation: 'Ai o casă din 2005, izolată cu 5 cm, radiatoare și centrală pe gaz de 14 ani. Centrala începe să dea erori.', question: 'Ce plan îți faci?', options: [
          { text: 'Aștept să cedeze și cumpăr atunci ce găsesc', result: 'gresit', outcome: 'Se va strica în ianuarie, când cumperi sub presiune ce e pe stoc. O defecțiune previzibilă se planifică vara.' },
          { text: 'Pun acum o centrală în condensație și lucrez cu apă la 50 °C', result: 'merge', outcome: 'Cost mic și economie reală. Când vei adăuga izolație, vei putea coborî și mai mult. Peste 15 ani reevaluezi.' },
          { text: 'Completez izolația, testez turul la 50 °C, apoi compar oferte de gaz și pompă', result: 'bun', outcome: 'Decizi cu cifre, nu cu frică. Orice ai alege va fi mai mic, mai ieftin și pregătit pentru regulile care vin.' } ] },
      ],
      remember: [ 'Centralele pe gaz nu sunt interzise în 2026, dar nu mai primesc subvenții.', 'Casele noi trebuie să fie nZEB acum și cu emisii zero din 2030, după directiva UE.', 'Planifică fără subvenții și compară costul pe 15 ani, nu prețul din ofertă.' ],
      sources: [S.ceFosil, S.zeb, S.nzeb, S.mc001, S.gaz, S.epbdRo, S.ets2, S.ets2CE, S.casaVerde],
    },
  ],
  glossary: [
    { term: 'Necesar de căldură', def: 'Puterea de care are nevoie casa la temperatura cea mai scăzută de calcul, în kW.' },
    { term: 'Tur și retur', def: 'Apa caldă care pleacă de la sursă și apa mai rece care se întoarce.' },
    { term: 'COP', def: 'Câtă căldură dă o pompă pentru fiecare kWh de curent, la un moment dat.' },
    { term: 'SCOP', def: 'Media COP pe întreg sezonul. E cifra cu care calculezi factura.' },
    { term: 'Condensație', def: 'Recuperarea căldurii din vaporii gazelor arse, posibilă când apa de retur e destul de rece.' },
    { term: 'Puffer', def: 'Vas mare cu apă care stochează căldură, ca sursa să nu pornească des.' },
    { term: 'Curbă climatică', def: 'Reglaj prin care temperatura apei crește automat când se face frig afară.' },
    { term: 'Punct de rouă', def: 'Temperatura la care vaporii din aer încep să devină apă pe o suprafață.' },
    { term: 'Punte termică', def: 'Loc unde izolația se întrerupe și căldura scapă mai ușor.' },
    { term: 'nZEB', def: 'Clădire cu consum de energie aproape zero, standardul cerut azi la case noi.' },
    { term: 'VTP', def: 'Verificarea tehnică periodică a centralei, la 2 ani, făcută de firmă autorizată ISCIR și trecută în livret.' },
    { term: 'Kit de evacuare', def: 'Tubul dublu prin care centrala ia aer și scoate gazele arse.' },
  ],
}
export default m
