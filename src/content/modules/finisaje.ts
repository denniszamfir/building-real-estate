import type { Module } from '../types.ts'

const S = {
  mpi: { title: 'Baumit MPI 25: fișă tehnică, tencuială var-ciment', url: 'https://cdn.dedeman.ro/media/catalog/product/fise-tehnice/pdbl_mpi_25.pdf' },
  mp75: { title: 'Knauf MP 75: tencuială de ipsos', url: 'https://knauf.com/ro-RO/p/produs/knauf-mp75-10256_0123' },
  mp75f: { title: 'Fișă tehnică Knauf MP 75', url: 'https://media.hornbach.ro/hb/technicaldatasheet/as.73694678.pdf' },
  lut: { title: 'Homebuilding: tencuiala de lut, plusuri și minusuri', url: 'https://www.homebuilding.co.uk/advice/clay-plaster' },
  lut2: { title: 'Festool: lucrul cu tencuieli de lut și var', url: 'https://www.festool.co.uk/blog/know-how/clay-and-lime-plaster' },
  klima: { title: 'Baumit KlimaColor: vopsea silicatică, fișă tehnică', url: 'https://cdn.shopify.com/s/files/1/0291/4988/8560/files/klimacolor-fisa.pdf' },
  hornSil: { title: 'Hornbach: vopsea de interior pe bază de silicați', url: 'https://www.hornbach.ro/p/vopsea-interior-pe-baza-de-silicati-hornbach-alba-10-l/5815342/' },
  lavabila: { title: 'Hornbach: vopsea lavabilă Meister Polar Weiss 15 l', url: 'https://www.hornbach.ro/p/vopsea-lavabila-hornbach-meister-polar-weiss-fara-adaos-de-conservanti-15-l/10360380/' },
  glet: { title: 'Dedeman: glet de finisaj Knauf Satengips', url: 'https://www.dedeman.ro/ro/glet-de-finisaj-knauf-satengips-pe-baza-de-ipsos-interior-20-kg/p/5018715' },
  gletM: { title: 'Brig: cât costă gletuirea în 2026', url: 'https://brig.ro/cat-costa/gletuit' },
  sapa: { title: 'Hornbach: alegerea șapei potrivite', url: 'https://www.hornbach.ro/proiecte/alegerea-sapei-potrivite/' },
  sapaF: { title: 'Adeplast TOP 1, 2: fișă tehnică șapă', url: 'https://cdn.dedeman.ro/media/catalog/product/fise-tehnice/Fisa_tehnica_ADEPLAST_TOP_1_2.pdf' },
  quick: { title: 'Quick-Step: cât aștepți până montezi parchet pe șapă', url: 'https://www.quick-step.co.uk/en-GB/frequently-asked-questions/hardwood/how-long-should-i-wait-before-i-can-install-quick-step-parquet-on-a-fresh-concrete-floor-or-screed' },
  sika: { title: 'Sika: umidități admise pentru lipirea parchetului', url: 'https://rou.sika.com/dms/getdocument.get/05b317ce-e6a4-3ee3-86f9-411dedc3f2e6/SikaBond' },
  egger: { title: 'Egger: rezistența termică a pardoselilor laminate', url: 'https://support.egger.com/hc/en-us/articles/360001068417-Laminate-flooring-thermal-resistance' },
  uponor: { title: 'Uponor: pardoseli potrivite pentru încălzire', url: 'https://www.uponor.com/en-gb/best-floor-coverings-for-underfloor-heating' },
  pard: { title: 'Brig: cât costă montajul pardoselii în 2026', url: 'https://brig.ro/cat-costa/pardoseala' },
  triplu: { title: 'Hornbach: parchet triplustratificat stejar 14 mm', url: 'https://www.hornbach.ro/p/parchet-triplustratificat-14-mm-stejar-standard-lacuit-mat/10695198/' },
  spc: { title: 'Hornbach: parchet SPC 5,3 mm', url: 'https://www.hornbach.ro/p/parchet-spc-afirmax-5-3-mm-stejar-tucson/12553633/' },
  baie: { title: 'Hornbach: hidroizolația băii', url: 'https://www.hornbach.ro/proiecte/hidroizolatia-baii-cum-se-realizeaza/' },
  baie2: { title: 'Ceresit CL 51: fișă tehnică', url: 'https://datasheets.tdx.henkel.com/CERESIT-CL-51-ro_RO.pdf' },
  baie3: { title: 'Ceresit: hidroizolații sub plăci ceramice', url: 'https://dm.henkel-dam.com/is/content/henkel/sistemele-de-placari-ceramice-si-hidroizolatiile-sub-placari' },
  colt: { title: 'Mapei: tratarea colțurilor înainte de hidroizolație', url: 'https://www.mapei.com/my/en/blog/detail/techical-talk-details/2020/10/07/pre-treatment-of-corners' },
  gk: { title: 'Hornbach: izolarea fonică în construcțiile din gips-carton', url: 'https://www.hornbach.ro/proiecte/izolarea-fonica-in-constructiile-din-gips-carton/' },
  gkp: { title: 'Hornbach: placă gips-carton Knauf 12,5 mm', url: 'https://www.hornbach.ro/p/placa-gips-carton-knauf-2600x1200x12-5-mm/8045444/' },
  rbi: { title: 'Dedeman: placă gips-carton Rigips RBI, pentru umiditate', url: 'https://www.dedeman.ro/ro/placa-gips-carton-tip-h-protectie-umiditate-rigips-rbi-12-5-x-1200-x-2000-mm/p/5006960' },
}

const m: Module = {
  id: 'finisaje',
  title: 'Finisaje',
  summary: 'Sub vopsea sunt patru sau cinci straturi, fiecare cu treaba lui. Înveți cu ce se dă pe pereți și pe jos, cât se așteaptă și în ce ordine intră meseriile.',
  layer: 'finisaje',
  lessons: [
    {
      id: 'finisaje-ce-tencuiala',
      title: 'Ce tencuială pui pe pereți?',
      minutes: 9,
      goal: 'La final știi să alegi între ipsos, ciment-var, var și lut pentru fiecare cameră.',
      steps: [
        { type: 'choice', question: 'Zidul de cărămidă e gata. De ce nu dai direct glet și vopsea?', options: [
          { text: 'Zidul are denivelări de 1-2 cm, iar gletul se dă în 1-3 mm', correct: true, why: 'Tencuiala îndreaptă peretele și închide rosturile. Gletul doar închide porii. Pus gros, crapă și cade.' },
          { text: 'Vopseaua reacționează chimic cu cărămida', correct: false, why: 'Nu reacționează. Există și pereți de cărămidă vopsită. Problema este planeitatea și etanșarea la aer.' },
          { text: 'E doar o tradiție: cu glet în mai multe straturi se poate sări peste tencuială', correct: false, why: 'Gletul în strat gros se contractă și se desprinde. În plus, ar costa mai mult decât tencuiala.' },
        ] },
        { type: 'text', title: 'Tencuiala îndreaptă și etanșează', body: [
          '**Tencuiala** e stratul gros, de obicei 10-20 mm, care face peretele drept. Tot ea oprește aerul să treacă prin rosturile zidăriei. De aceea o duci până jos la placă și sus la planșeu, chiar dacă acolo vine șapă sau tavan fals.',
          'Se aplică cu mașina sau manual, pe un suport curat, udat ori amorsat după cum cere fișa. Pe beton neted ai nevoie de amorsă de contact, altfel se poate desprinde.',
        ], figure: { kind: 'layers', direction: 'horizontal', from: 'Zid', to: 'Cameră', layers: [
          { name: 'Cărămidă', mm: 250, texture: 'hollowbrick' },
          { name: 'Tencuială', mm: 15, texture: 'plaster', note: 'îndreaptă și etanșează' },
          { name: 'Glet', mm: 2, texture: 'gypsum', note: 'netezește' },
          { name: 'Amorsă și vopsea', mm: 0.3, texture: 'paint' },
        ] } },
        { type: 'text', title: 'Patru lianți, patru caractere', body: [
          '**Ipsos**: se întărește repede, iese neted, se dă într-un strat. Nu îi place apa. **Ciment-var**: rezistă la umezeală și lovituri, dar iese aspru și cere glet dacă vrei perete neted.',
          '**Var**: lasă vaporii să treacă, e bun la case vechi, dar se întărește lent. **Lut**: ia și dă umezeală aerului mai bine decât celelalte. Se zgârie ușor și nu suportă apă directă.',
        ], figure: { kind: 'bars', title: 'Material orientativ pentru 1,5 cm', unit: 'lei/mp', best: 'low', rows: [
          { label: 'Ciment-var', value: 20 }, { label: 'Ipsos', value: 24 }, { label: 'Var', value: 45 }, { label: 'Lut', value: 80 },
        ] } },
        { type: 'match', question: 'Alege tencuiala pentru fiecare loc', pairs: [
          { left: 'Living și dormitoare noi', right: 'Ipsos' },
          { left: 'Garaj și pivniță', right: 'Ciment-var' },
          { left: 'Casă veche din piatră', right: 'Var' },
          { left: 'Dormitor cu finisaj natural', right: 'Lut' },
        ], why: 'Umezeala și loviturile împing spre ciment-var. Zidurile vechi au nevoie de un strat mai moale decât ele și care lasă vaporii să iasă.' },
        { type: 'estimate', question: 'O tencuială de var are 15 mm. Cam câte zile o lași să se usuce înainte de finisaj?', min: 1, max: 60, step: 1, unit: 'zile', answer: 15, tolerance: 5, why: 'Regula de șantier este cam o zi pe milimetru, cu aerisire bună. Iarna durează mai mult. Încălzirea forțată usucă doar fața și aduce fisuri.' },
        { type: 'choice', question: 'Ce pui într-o baie de familie, sub faianță?', options: [
          { text: 'Neapărat ipsos, pentru că iese mai drept și mai neted', correct: false, why: 'Merge în băi obișnuite doar ca sistem: minimum 10 mm, neșlefuit la luciu, amorsat și hidroizolat. Nu ai niciun motiv să îl preferi aici.' },
          { text: 'Lut, pentru că reglează umiditatea', correct: false, why: 'Pe un perete neudat dintr-o baie bine ventilată poate merge. Sub faianță și în duș se înmoaie.' },
          { text: 'Ciment-var, apoi hidroizolație în zona udă', correct: true, why: 'Dacă apa trece vreodată de un rost, cimentul nu se înmoaie. Faianța cere un suport tare, nu unul lucios.' },
        ] },
        { type: 'facts', title: 'Repere de consum', rows: [
          { label: 'Ciment-var', value: 'cam 14 kg/mp la 1 cm' },
          { label: 'Ipsos', value: 'cam 8-10 kg/mp la 1 cm' },
          { label: 'Manoperă mecanizată', value: 'cam 35-60 lei/mp', note: 'orientativ 2026, diferă mult între orașe' },
          { label: 'Umiditate înainte de finisaj, la ipsos', value: 'cel mult 1%', note: 'se măsoară, nu se ghicește cu palma' },
        ] },
        { type: 'scenario', situation: 'Ai o casă din 1935, cu ziduri groase din cărămidă plină, puțin umede jos. Echipa propune să bată ciment peste tot, ca să fie „tare”.', question: 'Ce faci?',
          options: [
            { text: 'Accept, cimentul oprește umezeala', result: 'gresit', outcome: 'Închide zidul, iar apa urcă mai sus și iese pe unde poate. Tencuiala tare se desprinde cu tot cu fața cărămizii.' },
            { text: 'Caut sursa apei, apoi folosesc tencuială de var', result: 'bun', outcome: 'Varul lasă zidul să se usuce și se mișcă odată cu el. Tencuiala nouă are sens doar după ce ai tăiat drumul apei.' },
            { text: 'Pun gips-carton pe structură, să nu se mai vadă', result: 'merge', outcome: 'Arată bine o vreme, dar ascunde umezeala și poate hrăni mucegai în spate. Merge doar pe un zid deja uscat.' },
          ] },
      ],
      remember: [
        'Ipsos în camerele uscate, ciment-var unde e apă sau lovitură, var la case vechi.',
        'Tencuiala merge de la placă la planșeu, pentru că etanșează la aer.',
        'Lasă cam o zi de uscare pe milimetru, cu aerisire.',
      ],
      sources: [S.mpi, S.mp75, S.mp75f, S.lut, S.lut2],
    },
    {
      id: 'finisaje-glet-si-vopsea',
      title: 'Cu ce se dă pe pereți după tencuială?',
      minutes: 9,
      goal: 'La final știi ordinea amorsă, glet, vopsea și ce vopsea se potrivește cu ce perete.',
      steps: [
        { type: 'order', question: 'Încearcă din start: în ce ordine vin straturile?', items: ['Tencuială uscată și curățată', 'Amorsă', 'Glet, două straturi subțiri', 'Șlefuire și desprăfuire', 'Amorsă de vopsea', 'Vopsea, două mâini'], why: 'Fiecare strat are nevoie de unul de dedesubt care să îl țină. Praful de la șlefuit este cel mai frecvent motiv pentru care vopseaua se cojește.' },
        { type: 'text', title: 'De ce atâta amorsă', body: [
          '**Amorsa** e un lichid subțire care intră în pori. Face suportul să absoarbă uniform și leagă praful fin. Fără ea, un perete uscat trage apa din glet sau din vopsea înainte să se prindă.',
          '**Gletul** e o pastă fină, pe bază de ipsos sau gata preparată, care face peretele neted. Se dă în straturi de 1-2 mm. Când îl șlefuiești, ține o lampă lângă perete, pe lateral: orice val se vede imediat.',
        ], figure: { kind: 'sequence', steps: [
          { title: 'Amorsă', detail: 'Se usucă de obicei câteva ore.' },
          { title: 'Glet de încărcare', detail: 'Umple denivelările mici.' },
          { title: 'Glet de finisaj', detail: 'Strat fin, sub 1-2 mm.' },
          { title: 'Șlefuire', detail: 'Cu lumină laterală și aspirator.' },
          { title: 'Vopsea', detail: 'Prima mână diluată după fișă, a doua normală.' },
        ] } },
        { type: 'text', title: 'Trei familii de vopsea', body: [
          '**Lavabila** formează o peliculă din rășină. E ieftină, are mii de culori și se spală, dacă alegi clasa bună. **Silicatica** se leagă chimic de suportul mineral. E foarte deschisă la vapori și alcalină, deci neprietenoasă cu mucegaiul.',
          '**Varul** este cel mai vechi și mai ieftin. Lasă peretele deschis la vapori, dar se șterge pe haine și cere mai multe mâini subțiri. Pe un perete dat deja cu lavabilă, silicatica și varul nu au de ce să se lege.',
        ], figure: { kind: 'bars', title: 'Material orientativ, două mâini', unit: 'lei/mp', best: 'low', rows: [
          { label: 'Var', value: 3 }, { label: 'Lavabilă', value: 7 }, { label: 'Silicatică', value: 9 },
        ] } },
        { type: 'choice', question: 'Holul are pereți pe care copiii pun mâna zilnic. Ce cauți pe etichetă?', options: [
          { text: '„Superlavabilă”, scris mare', correct: false, why: 'E un cuvânt de marketing. Două vopsele „superlavabile” pot fi în clase diferite.' },
          { text: 'Clasa 1 sau 2 la frecare umedă, după EN 13300', correct: true, why: 'Clasa 1 rezistă cel mai bine, 5 cel mai slab. E o încercare de laborator, deci poți compara mărci diferite.' },
          { text: 'Cel mai mare randament, în metri pe litru', correct: false, why: 'Îți spune cât cumperi, nu cât ține la spălat. Iar valoarea este pe un strat, pe suport ideal.' },
          { text: 'Permeabilitate mare la vapori', correct: false, why: 'E utilă în alte situații. Pe hol contează să ștergi urmele fără să iei vopseaua.' },
        ] },
        { type: 'match', question: 'Leagă peretele de finisaj', pairs: [
          { left: 'Tavan de living', right: 'Lavabilă mată' },
          { left: 'Tencuială de var, casă veche', right: 'Silicatică sau var' },
          { left: 'Perete accent, ușor crăpat', right: 'Tapet pe suport din fibre' },
          { left: 'Tencuială de lut', right: 'Vopsea de lut' },
        ], why: 'Un finisaj bun e compatibil cu stratul de sub el. Tapetul din fibre maschează microfisuri, dar nu oprește o fisură care lucrează.' },
        { type: 'facts', title: 'Decorative și tapet, pe scurt', rows: [
          { label: 'Tapet vinilic', value: 'se șterge ușor', note: 'închide vaporii, evită-l pe pereți exteriori reci' },
          { label: 'Tapet din fibre', value: 'lipici pe perete, nu pe tapet', note: 'mai ușor de pus și de scos' },
          { label: 'Stuc venețian', value: 'var cu praf de marmură', note: 'mult lucru manual, cere mostră pe perete' },
          { label: 'Vopsele cu efect', value: 'arată fiecare defect', note: 'gletul trebuie să fie foarte bun' },
        ] },
        { type: 'choice', question: 'După vopsit, seara, la lumina lămpii, vezi valuri pe perete. De unde vin?', options: [
          { text: 'Din vopseaua prea ieftină, care nu acoperă uniform', correct: false, why: 'O vopsea slabă acoperă pătat, dar nu face valuri. Alta mai scumpă va arăta aceleași valuri.' },
          { text: 'Din trafaletul greșit', correct: false, why: 'Trafaletul lasă o textură mică și uniformă sau dungi, nu unde largi de zeci de centimetri.' },
          { text: 'Din gletul neșlefuit corect sau tencuiala nedreaptă', correct: true, why: 'Vopseaua are câteva zecimi de milimetru, nu poate ascunde nimic. Verificarea cu lampa se face înainte de vopsit.' },
        ] },
        { type: 'scenario', situation: 'Apartament vechi, cu multe straturi de var și lavabilă care se cojesc pe alocuri. Vrei să vopsești în weekend.', question: 'Cum procedezi?',
          options: [
            { text: 'Dau o vopsea groasă, acoperitoare, peste tot', result: 'gresit', outcome: 'Vopseaua nouă trage la uscare și ridică straturile slabe. Se cojește mai mult decât înainte.' },
            { text: 'Răzui ce nu ține, amorsez, repar cu glet și abia apoi vopsesc', result: 'bun', outcome: 'Durează mai mult de un weekend, dar poți face singur. Testul simplu: lipește bandă adezivă, smulge-o și vezi ce vine cu ea.' },
            { text: 'Răzui doar unde se vede și vopsesc', result: 'merge', outcome: 'E mai repede, dar se văd marginile și mai pot apărea zone cojite. Măcar amorsează toată suprafața.' },
          ] },
      ],
      remember: [
        'Ordinea: tencuială uscată, amorsă, glet, șlefuit, amorsă, două mâini de vopsea.',
        'Compară lavabilele după clasa EN 13300, nu după „super” de pe găleată.',
        'Silicatica și varul au nevoie de suport mineral, nu de lavabilă veche.',
      ],
      sources: [S.lavabila, S.klima, S.hornSil, S.glet, S.gletM],
    },
    {
      id: 'finisaje-sapa-si-pardoseala',
      title: 'Ce pui pe jos și cât aștepți după șapă?',
      minutes: 10,
      goal: 'La final știi când e uscată șapa și ce pardoseală merge cu încălzirea în pardoseală.',
      steps: [
        { type: 'estimate', question: 'Ai turnat o șapă de ciment de 6 cm. După câte săptămâni te poți aștepta, în condiții bune, să pui parchet?', min: 1, max: 20, step: 1, unit: 'săptămâni', answer: 8, tolerance: 2, why: 'Minimul din fișele tehnice este cam o săptămână pe centimetru, la 20 °C și aer uscat. Producătorii de parchet cer mai mult, cam 1,5 săptămâni pe centimetru. Decide măsurătoarea, nu calendarul.' },
        { type: 'text', title: 'Șapa, patul pentru tot ce urmează', body: [
          '**Șapa** e stratul de mortar de 5-7 cm turnat peste izolație și țevi. Împarte greutatea și dă planeitatea. Varianta cu ciment rezistă la apă. Varianta cu **anhidrit**, pe bază de sulfat de calciu, curge singură și iese foarte plană, dar nu e pentru zone ude.',
          'Pe margini ai o **bandă perimetrală**, un burete subțire. Lasă șapa să se dilate și oprește pașii să treacă în pereți.',
        ], figure: { kind: 'layers', direction: 'vertical', from: 'Cameră', to: 'Placa casei', layers: [
          { name: 'Parchet triplustratificat', mm: 14, texture: 'parquet' },
          { name: 'Adeziv sau folie suport', mm: 2, texture: 'membrane' },
          { name: 'Șapă cu țevi de încălzire', mm: 65, texture: 'screed' },
          { name: 'Izolație', mm: 100, texture: 'eps' },
          { name: 'Placă de beton', mm: 130, texture: 'reinforced' },
        ] } },
        { type: 'choice', question: 'Cum afli dacă șapa e destul de uscată pentru parchet?', options: [
          { text: 'Cu testul CM, pe o probă scoasă din adâncime', correct: true, why: 'Se sparge o bucată, se cântărește și se pune cu carbid într-un recipient cu manometru. De obicei se cere cel mult 2% la ciment, 1,8% cu încălzire și 0,5% la anhidrit. Valoarea finală e în fișa parchetului.' },
          { text: 'E deschisă la culoare și uscată la atingere pe toată suprafața', correct: false, why: 'Fața se usucă prima. La 5 cm adâncime apa e încă acolo și va urca sub parchet.' },
          { text: 'Cu folie lipită peste noapte', correct: false, why: 'Dacă apare condens, știi că e udă. Dacă nu apare, nu știi nimic sigur. E un indiciu, nu o măsurătoare.' },
        ] },
        { type: 'text', title: 'Lemn, imitație sau piatră', body: [
          '**Parchetul masiv** e lemn pe toată grosimea: se șlefuiește de multe ori, dar se umflă și se strânge cu umiditatea. **Triplustratificatul** are lemn nobil deasupra și straturi încrucișate dedesubt, deci stă mai cuminte.',
          '**Laminatul** e o fotografie pe placă din fibre de lemn. **SPC** este vinil cu miez de praf de piatră, rezistent la apă. **Gresia porțelanată** nu se teme de apă și lasă căldura să treacă aproape liber, dar e tare și rece fără încălzire.',
        ], figure: { kind: 'bars', title: 'Rezistența termică a pardoselii, aproximativ', unit: 'm²K/W', best: 'low', rows: [
          { label: 'Gresie 10 mm', value: 0.01 }, { label: 'SPC 5 mm', value: 0.03 }, { label: 'Laminat 8 mm', value: 0.08 }, { label: 'Triplustratificat 14 mm', value: 0.1 }, { label: 'Limita pentru încălzire', value: 0.15 },
        ] } },
        { type: 'match', question: 'Ce pardoseală alegi?', pairs: [
          { left: 'Baie și hol de intrare', right: 'Gresie porțelanată' },
          { left: 'Living pentru 20 de ani', right: 'Triplustratificat' },
          { left: 'Apartament de închiriat', right: 'SPC sau laminat bun' },
          { left: 'Renovare de casă interbelică', right: 'Masiv, recondiționat' },
        ], why: 'La casa veche verifică întâi ce ai: parchetul masiv de stejar se poate șlefui și lăcui din nou, adesea mai ieftin decât înlocuirea.' },
        { type: 'facts', title: 'Repere înainte de montaj', rows: [
          { label: 'Limită cu încălzire în pardoseală', value: '0,15 m²K/W', note: 'pardoseală plus folie împreună' },
          { label: 'Rost la perete', value: 'cam 10-15 mm', note: 'acoperit de plintă; fără el, parchetul se ridică' },
          { label: 'Aclimatizare', value: 'cam 48 de ore', note: 'pachete închise, în cameră' },
          { label: 'Denivelare acceptată', value: 'cam 2-3 mm la 2 m', note: 'altfel click-urile se rup' },
        ] },
        { type: 'choice', question: 'Ai pus SPC pentru că e rezistent la apă. Se sparge un furtun și apa intră pe la plintă. Ce urmează?', options: [
          { text: 'Nimic, produsul e rezistent la apă', correct: false, why: 'Placa nu se umflă, dar apa rămâne dedesubt, în șapă și izolație.' },
          { text: 'Ridic plăcile și usuc șapa', correct: true, why: 'Rezistent la apă se referă la placă, nu la întreaga pardoseală. Avantajul e că poți demonta și remonta plăcile.' },
          { text: 'Plăcile se umflă și trebuie aruncate', correct: false, why: 'Așa pățește laminatul obișnuit. SPC-ul are miez mineral.' },
        ] },
        { type: 'scenario', situation: 'Casa are încălzire în pardoseală. Șapa are 4 săptămâni și 6 cm. Echipa de parchet are liber doar săptămâna asta.', question: 'Ce faci?',
          options: [
            { text: 'Montez acum și încălzesc după, ca să se usuce', result: 'gresit', outcome: 'Apa iese prin parchet. Lemnul se umflă și se desprinde, iar garanția cade pentru că nu ai protocol de încălzire.' },
            { text: 'Pornesc protocolul de încălzire a șapei, măsor CM și reprogramez', result: 'bun', outcome: 'Se crește temperatura treptat, după vârsta șapei și instrucțiunile instalatorului. Pierzi câteva săptămâni, nu pardoseala.' },
            { text: 'Pun gresia unde e prevăzută și las parchetul pentru mai târziu', result: 'merge', outcome: 'Poate fi o soluție, dar și gresia are condiții de uscare și de prim ciclu de încălzire. Întreabă ce cere adezivul.' },
          ] },
      ],
      remember: [
        'Șapa se declară uscată prin măsurătoare CM, nu după culoare.',
        'La încălzire în pardoseală: gresia e cea mai bună, triplustratificatul merge, totul sub 0,15.',
        'Lasă rost la perete. Lemnul se mișcă în fiecare an.',
      ],
      sources: [S.sapa, S.sapaF, S.quick, S.sika, S.egger, S.uponor, S.triplu, S.spc],
    },
    {
      id: 'finisaje-baie-si-ordine',
      title: 'Cum faci baia și în ce ordine vin finisajele?',
      minutes: 11,
      goal: 'La final știi straturile unei băi care nu curge și cum să programezi echipele.',
      steps: [
        { type: 'choice', question: 'Ce oprește apa într-o baie placată cu gresie și faianță?', options: [
          { text: 'Plăcile și chitul de rost', correct: false, why: 'Plăcile da, chitul nu. Rosturile obișnuite lasă apa să treacă încet, iar în timp apar microfisuri.' },
          { text: 'Siliconul de pe margini', correct: false, why: 'Siliconul acoperă colțurile și se schimbă la câțiva ani. E prima linie, nu cea sigură.' },
          { text: 'Placa verde de gips-carton', correct: false, why: 'Placa verde suportă aer umed, nu apă. Și ea trebuie hidroizolată în duș.' },
          { text: 'Pelicula de sub plăci', correct: true, why: 'Gresia e doar haina. Pelicula de sub ea, cu bandă în colțuri, e pielea impermeabilă.' },
        ] },
        { type: 'text', title: 'Straturile unui duș', body: [
          '**Hidroizolația** băii este de obicei o pastă aplicată în două straturi, cu o bandă elastică înglobată în colțuri, la rostul dintre perete și pardoseală și în jurul țevilor. Colțurile cedează primele, pentru că acolo se mișcă două suprafețe diferite.',
          'Pe pardoseală acoperi tot, plus cel puțin 15-20 cm pe pereți. În duș urci până peste nivelul capului de duș, de obicei la vreo 2 m. Panta spre rigolă se face din șapă, cam 1,5-2%.',
        ], figure: { kind: 'layers', direction: 'vertical', from: 'Cabina de duș', to: 'Șapă', layers: [
          { name: 'Gresie', mm: 9, texture: 'tile' },
          { name: 'Adeziv flexibil', mm: 6, texture: 'plaster' },
          { name: 'Hidroizolație, două straturi', mm: 2, texture: 'membrane', note: 'bandă în colțuri' },
          { name: 'Șapă în pantă', mm: 55, texture: 'screed' },
        ] } },
        { type: 'order', question: 'Pune în ordine lucrările din baie', items: ['Țevi și cabluri în pereți, probate și fotografiate', 'Tencuială și șapă în pantă', 'Hidroizolație cu benzi la colțuri', 'Faianță și gresie', 'Chit de rosturi și silicon', 'Obiecte sanitare și baterii'], why: 'Proba de presiune se face înainte să acoperi. După faianță, o țeavă care picură înseamnă spart de la capăt.' },
        { type: 'text', title: 'Gips-carton: repede, dar cu reguli', body: [
          '**Gips-cartonul** e o placă de ipsos între două foi de carton, prinsă pe profile metalice. Face pereți ușori, tavane false și mansarde. Nu ține greutate oriunde: pentru chiuvete suspendate și corpuri de bucătărie pui din timp o întăritură în perete.',
          'Îmbinările primesc bandă de armare și glet special. Profilele de la margine stau pe bandă elastică. Verde înseamnă rezistent la aer umed, roz sau roșu înseamnă rezistent la foc.',
        ], figure: { kind: 'layers', direction: 'horizontal', from: 'Cameră', to: 'Cealaltă cameră', layers: [
          { name: 'Două plăci', mm: 25, texture: 'gypsum' },
          { name: 'Profil 75 cu vată', mm: 75, texture: 'mineralwool' },
          { name: 'Două plăci', mm: 25, texture: 'gypsum' },
        ] } },
        { type: 'match', question: 'Ce placă sau material pui?', pairs: [
          { left: 'Tavan de dormitor', right: 'Placă albă standard' },
          { left: 'Perete de baie, în afara dușului', right: 'Placă verde' },
          { left: 'Zonă cu cerință de foc', right: 'Placă roz sau roșie' },
          { left: 'Perete în duș', right: 'Placă pe bază de ciment' },
        ], why: 'Placa verde este un compromis pentru aer umed. În apă directă, un suport care nu se înmoaie îți dă o a doua șansă.' },
        { type: 'text', title: 'Regula de aur: de la ud la uscat, de sus în jos', body: [
          'Tencuiala și șapa aduc sute de litri de apă în casă. O șapă de 6 cm pe 100 mp are la turnare cam o mie de litri. Lemnul, ușile și mobila intră abia după ce apa a ieșit.',
          'Lucrările murdare se fac înaintea celor fine. De aceea parchetul vine aproape la sfârșit, iar ușile de interior după el.',
        ], figure: { kind: 'sequence', steps: [
          { title: 'Ferestre și instalații', detail: 'Casa închisă, trasee pozate, probe făcute.' },
          { title: 'Tencuieli', detail: 'Cam 2-4 săptămâni de uscare.' },
          { title: 'Șapă', detail: 'Cam 6-10 săptămâni, cu aerisire.' },
          { title: 'Glet, tavane, băi', detail: 'Prima mână de vopsea.' },
          { title: 'Parchet, uși, plinte', detail: 'Doar după măsurătoarea CM.' },
          { title: 'Vopsea finală', detail: 'Cu parchetul protejat.' },
        ] } },
        { type: 'choice', question: 'Cum usuci mai repede casa, fără să strici tencuiala?', options: [
          { text: 'Căldură moderată și aerisire scurtă, repetată, sau dezumidificator', correct: true, why: 'Apa trebuie scoasă afară, nu doar evaporată. În primele zile după turnare, șapa se ferește totuși de curent și soare.' },
          { text: 'Tun de căldură la maximum câteva zile, cu toate ferestrele închise bine', correct: false, why: 'Apa trece în aer și rămâne în casă, iar fața stratului crapă. Un tun pe gaz mai adaugă și vapori din ardere.' },
          { text: 'Las totul deschis, zi și noapte, chiar și pe ger', correct: false, why: 'Sub 5 °C mortarele nu se întăresc cum trebuie, iar înghețul le poate distruge.' },
        ] },
        { type: 'scenario', situation: 'Meșterul de baie spune că hidroizolația nu e necesară, pentru că pune adeziv „bun” și chit epoxidic. Dușul e la etaj.', question: 'Ce răspunzi?',
          options: [
            { text: 'E în regulă, chitul epoxidic e impermeabil', result: 'gresit', outcome: 'Chitul e bun, dar colțurile și sifonul se mișcă. O fisură fină e suficientă ca apa să ajungă, după luni, în tavanul de la parter.' },
            { text: 'Cer hidroizolație cu benzi și fotografii înainte de placare', result: 'bun', outcome: 'Materialul pentru o baie mică înseamnă câteva sute de lei. Refacerea unei băi cu infiltrație înseamnă mii.' },
            { text: 'Cer hidroizolație doar pe pardoseală', result: 'merge', outcome: 'Mai bine decât nimic, dar în duș apa curge pe pereți ore în șir, în fiecare săptămână. Urcă și pe pereți.' },
          ] },
      ],
      remember: [
        'Hidroizolația de sub gresie ține apa, nu gresia și nici chitul.',
        'Fotografiază și probează instalațiile înainte să le acoperi.',
        'De la ud la uscat, de la murdar la curat: parchetul și ușile la final.',
      ],
      sources: [S.baie, S.baie2, S.baie3, S.colt, S.gk, S.gkp, S.rbi],
    },
  ],
  glossary: [
    { term: 'Amorsă', def: 'Lichid care pregătește suportul ca stratul următor să se prindă uniform.' },
    { term: 'Glet', def: 'Pastă fină, în strat de 1-2 mm, care netezește peretele.' },
    { term: 'Tinci', def: 'Strat subțire de finisare pentru tencuiala pe bază de ciment și var.' },
    { term: 'Șapă', def: 'Strat de mortar care nivelează pardoseala și acoperă țevile.' },
    { term: 'Bandă perimetrală', def: 'Burete pus la marginea șapei, care o desparte de perete.' },
    { term: 'Test CM', def: 'Măsurarea umidității din șapă, cu o probă și carbid.' },
    { term: 'Dreptar', def: 'Riglă lungă, de obicei de 2 m, cu care verifici dacă o suprafață e plană.' },
    { term: 'Rost de dilatare', def: 'Spațiu lăsat intenționat, ca materialele să se miște fără să crape.' },
    { term: 'Colțar', def: 'Profil care întărește și îndreaptă muchiile pereților.' },
    { term: 'Plăci rectificate', def: 'Plăci tăiate precis la margini, care permit rosturi înguste.' },
    { term: 'Scafă', def: 'Treaptă de tavan din gips-carton, folosită des pentru lumină ascunsă.' },
  ],
}

export default m
