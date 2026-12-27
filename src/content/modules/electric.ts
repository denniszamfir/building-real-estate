import type { Module } from '../types.ts'

const S = {
  ordin959: { title: 'Ordinul 959/2023, art. I, modificarea normativului I7-2011 (Lege5)', url: 'https://lege5.ro/Gratuit/geztomzrguyde/art-i-ordin-959-2023?dp=guztamrzgu4dony' },
  i7: { title: 'Normativul I7-2011, instalații electrice, Portal legislativ', url: 'https://legislatie.just.ro/Public/DetaliiDocumentAfis/286763' },
  np057: { title: 'NP 057-02, normativul pentru locuințe: priza de pământ de 4 și 1 ohm (Lege5)', url: 'https://lege5.ro/Gratuit/geztinrxgmya/siguranta-in-exploatare-normativ-3-cerinte-de-calitate-conditii-tehnice-criterii-si-niveluri-de-performanta-privind-proiectarea-constructiilor-de-locuinte?dp=geydsobugyytkmq' },
  i7dioda: { title: 'Modificări normativ I7 2023: ce aduce Ordinul 959/2023', url: 'https://www.dioda.ro/blog/instalatii-electrice/modificari-normativ-i7-2023' },
  schema: { title: 'Schema instalației electrice în casă: circuite și tablou', url: 'https://www.dioda.ro/blog/instalatii-electrice/schema-instalatie-electrica-casa' },
  bransament: { title: 'Branșament electric monofazat sau trifazat: pași, costuri', url: 'https://energieacasa.ro/ghid/bransament-electric-trifazat-pret-pasi' },
  racordare: { title: 'Cât costă branșarea la curent în 2026', url: 'https://economisi.ro/energie/pretul-energiei/pret-racordare-curent-electric' },
  pret: { title: 'Preț curent electric decembrie 2026: lei/kWh la toți furnizorii', url: 'https://furnizorienergie.ro/pret-curent-electric/' },
  sectiune: { title: 'Ce secțiune de cablu electric îți trebuie', url: 'https://energieacasa.ro/ghid/cablu-electric-sectiune-calcul' },
  dedicat: { title: 'Ce aparate au nevoie de circuit propriu și de ce', url: 'https://electrician24ore.ro/blog/ce-consumatori-au-nevoie-de-circuit-dedicat/' },
  rcd: { title: 'Types of RCDs (Electrical Installation Guide)', url: 'https://www.electrical-installation.org/enwiki/Types_of_RCDs' },
  baie: { title: 'Bathroom electrical installation (Electrical Installation Guide)', url: 'https://www.electrical-installation.org/enwiki/Bathroom_electrical_installation' },
  baieSE: { title: 'Volumele din baie și prizele permise (Schneider Electric)', url: 'https://www.se.com/fr/fr/work/support/local/reglementation/norme-nfc15-100/salle-de-bain/' },
  inaltimi: { title: 'La ce înălțime montezi prizele și întrerupătoarele', url: 'https://www.inestoria.ro/inaltime-prize-intrerupatoare/' },
  wallbox: { title: 'Cablu de la contor la stația de încărcare: secțiune, tip și siguranțe', url: 'https://statiata.ro/ghid-pentru-cablul-de-la-contor-la-statia-de-incarcare-a-masinii-electrice/' },
  wallbox2: { title: '7,4 kW mono sau 11 kW trifazat acasă', url: 'https://energieacasa.ro/ghid/statie-incarcare-monofazat-vs-trifazat' },
  prosumator: { title: 'Prosumatori: compensare, plata surplusului și termene, decembrie 2026', url: 'https://furnizorienergie.ro/prosumatori/' },
  legea160: { title: 'Ghidul prosumatorului: ce înseamnă compensarea cantitativă, concret', url: 'https://furnizorienergie.ro/ghid/prosumator/' },
  productie: { title: 'Cât produce 1 kW panouri în România?', url: 'https://vreaupanourisolare.ro/cat-produce-1-kw-panouri-romania/' },
  pvPret: { title: 'Sistem fotovoltaic 5 kW: preț cu montaj 2026, cu și fără baterie', url: 'https://instalatori-fotovoltaice.ro/ghid/sistem-fotovoltaic-5-kw-pret-cu-montaj-cu-fara-baterie-2026' },
  cod: { title: 'Ce lucrări faci fără autorizație și când notifici primăria, din 25 august 2026', url: 'https://infocons.ro/ce-lucrari-poti-face-fara-autorizatie-si-cand-trebuie-doar-sa-notifici-primaria-noul-cod-al-urbanismului-intra-in-vigoare-pe-25-august/' },
  casaVerde: { title: 'Casa Verde Baterii: înscrieri 20-25 noiembrie 2026', url: 'https://startupcafe.ro/programul-casa-verde-baterii-se-fac-inscrieri-in-perioada-20-25-noiembrie-2026-pentru-finantarile-publice-destinate-prosumatorilor-persoane-fizice-anpc-si-consiliul-concurentei-ar-putea-interveni-la-110563' },
}

const m: Module = {
  id: 'electric',
  title: 'Instalația electrică',
  summary: 'Cum ajunge curentul de la stâlp la priză, ce te apără de incendiu și de electrocutare și cum planifici prizele înainte să se tencuiască.',
  layer: 'electric',
  lessons: [
    {
      id: 'electric-de-la-stalp-la-priza',
      title: 'Cum ajunge curentul de la stâlp la priză?',
      minutes: 9,
      goal: 'La final știi să transformi wați în amperi, să urmărești drumul curentului prin casă și să alegi între monofazat și trifazat.',
      steps: [
        { type: 'estimate', question: 'Un fierbător de apă are 2.000 W și merge la 230 V. Cam câți amperi trage din priză?', min: 1, max: 20, step: 1, unit: 'A', answer: 9, tolerance: 2,
          why: 'Împarți puterea la tensiune: 2.000 / 230 = 8,7 A. O priză obișnuită merge pe un circuit protejat la 16 A, deci fierbătorul singur ocupă mai mult de jumătate din circuit.' },
        { type: 'text', title: 'Apa dintr-un furtun', body: [
          'Gândește-te la un furtun. **Tensiunea** (volți, V) e presiunea care împinge. **Curentul** (amperi, A) e debitul care curge. **Puterea** (wați, W) e treaba făcută de amândouă: tensiune ori curent.',
          'De ce te interesează? Pentru că un cablu se încălzește după amperi, nu după volți. Când știi amperii, știi ce grosime de cablu și ce siguranță îți trebuie.' ],
          figure: { kind: 'bars', title: 'Cât curent trage fiecare aparat la 230 V', unit: 'A', best: 'none', rows: [
            { label: 'Bec LED, 10 W', value: 0.04 }, { label: 'Frigider, 150 W', value: 0.7 }, { label: 'Fierbător, 2.000 W', value: 8.7 }, { label: 'Cuptor, 3.000 W', value: 13 }, { label: 'Plită cu inducție, 7.200 W', value: 31.3 } ] } },
        { type: 'choice', question: 'Factura vine în kWh. Un calorifer electric de 2.000 W merge 3 ore pe zi. Cât adaugă pe zi?', options: [
          { text: '2 kWh, pentru că atât scrie pe etichetă', correct: false, why: 'Pe etichetă scrie puterea, adică viteza cu care consumă. Energia o afli abia când înmulțești cu timpul.' },
          { text: '6 kWh, adică 2 kW ori 3 ore', correct: true, why: 'La 1,6 lei/kWh, cât cer unii furnizori mari la sfârșitul lui 2026, înseamnă aproape 10 lei pe zi. Căldura electrică directă se simte repede în factură.' },
          { text: '0,67 kWh, adică 2 kW împărțit la 3 ore', correct: false, why: 'Împărțirea ar însemna că, dacă îl lași mai mult pornit, consumă mai puțin. Energia crește cu timpul, deci se înmulțește.' } ] },
        { type: 'text', title: 'Drumul prin casă', body: [
          'Rețeaua din stradă aparține distribuitorului. De la ea pleacă **branșamentul** până la firida cu contor, de obicei la limita proprietății. De la contor încolo, instalația e a ta și tu răspunzi de ea.',
          'În **tabloul electric** curentul se împarte pe circuite. Fiecare circuit are siguranța lui, ca un defect la mașina de spălat să nu stingă toată casa.' ],
          figure: { kind: 'sequence', steps: [
            { title: 'Rețeaua stradală', detail: 'Aeriană sau îngropată, a distribuitorului.' },
            { title: 'Branșament și contor', detail: 'Cablul până la firidă, contorul și protecția de la intrare.' },
            { title: 'Coloana casei', detail: 'Cablul gros care leagă contorul de tabloul din casă.' },
            { title: 'Tabloul electric', detail: 'Întrerupător general, diferențiale, siguranțe pe circuite.' },
            { title: 'Circuitele', detail: 'Cabluri prin tuburi de protecție, îngropate în perete sau în șapă.' },
            { title: 'Doze, prize, lămpi', detail: 'Locul în care folosești energia.' } ] } },
        { type: 'house', title: 'Uită-te la trasee în casă', layer: 'electric', body: [
          'Urmărește cum pleacă totul din tablou, ca ramurile dintr-un trunchi. Traseele merg drept, pe orizontală și pe verticală. Regula e simplă: când dai o gaură peste trei ani, știi unde **nu** ai voie să găurești, adică deasupra, dedesubtul și în lateralul oricărei prize.' ] },
        { type: 'order', question: 'Pune în ordine drumul curentului, de la stradă la încărcătorul de telefon.', items: [ 'Rețeaua distribuitorului', 'Contorul din firidă', 'Întrerupătorul general din tablou', 'Diferențialul', 'Siguranța circuitului', 'Priza' ],
          why: 'Protecțiile stau în amonte de ce apără. Când sare o siguranță, se oprește doar ce e după ea, nu și ce e înainte. De aici afli și unde să cauți defectul.' },
        { type: 'text', title: 'Una sau trei faze', body: [
          '**Monofazat** înseamnă un singur fir cu tensiune (faza), plus nul și împământare: 230 V. De obicei primești 5-9 kW, uneori până pe la 11, după ce aprobă distribuitorul. **Trifazat** înseamnă trei faze, deci poți împărți consumul în trei.',
          'La racordare, un ghid din decembrie 2026 dă 1.500-4.000 lei pentru monofazat și 2.500-6.000 lei pentru trifazat. Prețul real vine din avizul distribuitorului și crește cu distanța până la rețea. Lucrările de pe proprietatea ta se plătesc separat.' ] },
        { type: 'match', question: 'Ce branșament se potrivește fiecărei case?', pairs: [
          { left: 'Casă de vacanță, sobă și butelie', right: 'Monofazat, putere mică' },
          { left: 'Casă pe gaz, plită electrică', right: 'Monofazat, în jur de 9 kW' },
          { left: 'Pompă de căldură și stație de 11 kW', right: 'Trifazat' } ],
          why: 'O stație auto de 11 kW cere trei faze. Aparatele mari împărțite pe faze nu mai încarcă același fir, deci tensiunea rămâne stabilă și siguranța generală nu mai sare.' },
        { type: 'scenario', situation: 'Construiești acum o casă de 130 m². Pornești cu centrală pe gaz, dar te gândești că peste câțiva ani vei vrea panouri, pompă de căldură sau mașină electrică.', question: 'Ce branșament ceri?', options: [
          { text: 'Monofazat, pentru că acum îmi ajunge', result: 'merge', outcome: 'Funcționează azi. Dar trecerea la trifazat peste câțiva ani înseamnă cerere nouă, coloană nouă și tablou refăcut, adică vreo 3.000-9.500 lei și pereți finisați care se sparg.' },
          { text: 'Trifazat de la început, cu tabloul gândit pentru trei faze', result: 'bun', outcome: 'Diferența de cost e mai mică acum decât mai târziu. Casa rămâne pregătită fără să spargi nimic.' },
          { text: 'Monofazat, dar cu siguranță generală mai mare', result: 'gresit', outcome: 'Puterea aprobată o stabilește distribuitorul prin avizul tehnic de racordare. O siguranță mai mare pusă din proprie inițiativă încalcă contractul și poate supraîncălzi coloana.' } ] },
      ],
      remember: [ 'Amperii încălzesc cablul: împarți wații la 230 și afli curentul.', 'Până la contor răspunde distribuitorul, de la contor încolo răspunzi tu.', 'La o casă nouă, trifazatul costă o mie-două de lei în plus acum și mai mult dacă îl ceri târziu.' ],
      sources: [S.bransament, S.racordare, S.pret, S.schema],
    },
    {
      id: 'electric-circuite-si-protectii',
      title: 'Ce te apără de incendiu și de electrocutare?',
      minutes: 11,
      goal: 'La final știi să potrivești cablul cu siguranța, să spui ce face diferențialul și să recunoști un tablou prost făcut.',
      steps: [
        { type: 'scenario', situation: 'Siguranța de 16 A de la bucătărie sare des când merg fierbătorul și cuptorul cu microunde. Un vecin îți propune să pui una de 25 A în loc, pe același cablu de 2,5 mm².', question: 'Ce faci?', options: [
          { text: 'Pun siguranța de 25 A, că nu mai sare', result: 'gresit', outcome: 'Siguranța nu mai sare, dar cablul din perete se încălzește fără ca cineva să îl oprească. Exact așa pornesc incendii în doze și în spatele mobilei.' },
          { text: 'Chem electricianul să mute un consumator pe circuit separat', result: 'bun', outcome: 'Ai tratat cauza: prea mult curent pe un singur circuit. Siguranța rămâne potrivită cu grosimea cablului.' },
          { text: 'Folosesc aparatele pe rând', result: 'merge', outcome: 'E sigur și gratuit. Problema rămâne însă: bucătăria are prea puține circuite și merită corectată la prima renovare.' } ] },
        { type: 'text', title: 'Siguranța apără cablul, nu pe tine', body: [
          '**Siguranța automată** (MCB) taie circuitul în două situații: suprasarcină, când trage prea mult timp prea mult curent, și scurtcircuit, când faza atinge direct nulul.',
          'Se alege după cablu, nu după aparat. Cablul mai gros se încălzește mai puțin, deci poate avea siguranță mai mare. Invers e periculos: siguranță mare pe cablu subțire.' ],
          figure: { kind: 'bars', title: 'Siguranța uzuală pentru fiecare secțiune de cupru', unit: 'A', best: 'none', rows: [
            { label: '1,5 mm² (iluminat)', value: 10 }, { label: '2,5 mm² (prize)', value: 16 }, { label: '4 mm² (cuptor, trasee lungi)', value: 25 }, { label: '6 mm² (plită, stație auto)', value: 32 } ] } },
        { type: 'match', question: 'Potrivește consumatorul cu circuitul obișnuit.', pairs: [
          { left: 'Becuri LED', right: '1,5 mm², 10 A' }, { left: 'Prize în living', right: '2,5 mm², 16 A' }, { left: 'Mașina de spălat', right: '2,5 mm², 16 A, separat' }, { left: 'Plită cu inducție de 7 kW', right: '6 mm², 32 A' } ],
          why: 'Sunt valori de pornire, nu proiect. Pe trasee lungi, prin izolație sau cu multe cabluri în același tub, firul se răcește mai greu. Atunci electricianul urcă o treaptă la secțiune sau coboară siguranța, de exemplu 20 A în loc de 25 pe 4 mm².' },
        { type: 'text', title: 'Diferențialul te apără pe tine', body: [
          '**Diferențialul** (RCD sau DDR) compară curentul care pleacă pe fază cu cel care se întoarce pe nul. Dacă lipsesc 30 de miliamperi, înseamnă că scapă pe altundeva, poate prin corpul tău, și taie în fracțiuni de secundă.',
          'O siguranță de 16 A nu te vede: prin om trec zeci de miliamperi, de sute de ori mai puțin decât pragul ei. De aceea ai nevoie de amândouă.' ],
          figure: { kind: 'bars', title: 'De la ce curent reacționează fiecare protecție', unit: 'mA', best: 'none', rows: [ { label: 'Diferențial de 30 mA', value: 30 }, { label: 'Diferențial de 300 mA', value: 300 }, { label: 'Siguranță de 16 A', value: 16000 } ] } },
        { type: 'facts', title: 'Ce cere normativul I7 în forma actuală', rows: [
          { label: 'Prize până la 32 A', value: 'diferențial de 30 mA', note: 'Forma modificată prin Ordinul 959/2023, în vigoare din iulie 2023.' },
          { label: 'Iluminat în case unifamiliale', value: 'diferențial de 30 mA', note: 'Noutate față de instalațiile vechi, unde lămpile erau lăsate fără.' },
          { label: 'Aparate mobile de exterior', value: 'diferențial de 30 mA' },
          { label: 'Tipul potrivit', value: 'tip A, recomandare', note: 'Nu e o cerință expresă pentru locuințe, dar tipul AC nu vede corect defectele de la aparatele cu electronică: mașini de spălat, plite, pompe.' },
          { label: 'Diferențial general de 300 mA', value: 'contra incendiului', note: 'Recomandat, iar la case din lemn cerut. Nu înlocuiește protecția oamenilor, care cere 30 mA.' } ] },
        { type: 'choice', question: 'Carcasa mașinii de spălat atinge faza dintr-un defect. Ce rol are firul verde-galben al împământării?', options: [
          { text: 'Duce curentul de defect în pământ și face protecția să declanșeze', correct: true, why: 'Fără împământare, carcasa ar sta sub tensiune și ar aștepta mâna ta ca să închidă circuitul. Cu ea, defectul se vede imediat în tablou.' },
          { text: 'E o rezervă pentru nul, adică preia curentul dacă se rupe firul albastru', correct: false, why: 'Nulul și protecția nu se înlocuiesc una pe alta. Legarea lor împreună în priză e o improvizație din blocurile vechi care poate pune carcasa sub tensiune.' },
          { text: 'Scade consumul și stabilizează tensiunea', correct: false, why: 'Împământarea nu participă deloc la funcționarea normală. Prin ea trebuie să treacă practic zero curent, până apare un defect.' } ] },
        { type: 'text', title: 'Pământul, supratensiunea și arcul', body: [
          '**Priza de pământ** e metalul îngropat care leagă casa de sol. Cel mai ieftin se face la fundație, cu platbandă în beton. Pentru instalațiile electrice se urmărește uzual o rezistență de cel mult 4 ohmi, măsurată la final, sau 1 ohm dacă aceeași priză servește și paratrăsnetul.',
          '**Descărcătorul** (SPD) absoarbe vârfurile de la trăsnete. **AFDD** detectează arcul electric, scânteia dintr-un fir rupt sau o clemă slăbită. Din 2023, I7 cere AFDD pe circuitele de până la 32 A din dormitoare și la multe case din lemn. Verifică să apară în proiect.' ] },
        { type: 'lab', title: 'Împarte casa pe circuite', lab: 'electric', mission: 'Pune plita, mașina de spălat și cuptorul pe circuite separate, apoi alege cablul și siguranța fiecăruia. Încearcă și greșeala clasică: siguranță de 25 A pe cablu de 2,5 mm². Vezi cine rămâne neprotejat.' },
        { type: 'choice', question: 'Cât îți ia să verifici dacă diferențialul mai funcționează?', options: [
          { text: 'Nu se poate verifica fără un electrician cu aparate', correct: false, why: 'Măsurarea timpului de declanșare o face electricianul, dar testul de bază îl faci tu, cu un deget.' },
          { text: 'Aștept să sară singur, atunci știu că e bun', correct: false, why: 'Un diferențial blocat arată la fel ca unul bun până în ziua în care ai nevoie de el.' },
          { text: 'Câteva secunde: apăs butonul T și trebuie să cadă', correct: true, why: 'Fă-o de câteva ori pe an sau cum scrie producătorul. Mecanismul se poate înțepeni dacă nu se mișcă ani de zile. Dacă nu cade, chemi electricianul imediat.' } ] },
        { type: 'scenario', situation: 'Vizitezi o casă din 1985, de vânzare. În tablou vezi patru siguranțe, niciun diferențial, iar prizele nu au contact de împământare.', question: 'Cum pui asta în buget?', options: [
          { text: 'Schimb doar prizele cu unele moderne', result: 'gresit', outcome: 'O priză cu contact de protecție legată la nimic păcălește. Pare sigură, dar carcasele rămân fără cale de scurgere.' },
          { text: 'Pun diferențiale în tablou și refac restul în etape', result: 'merge', outcome: 'E o primă măsură bună, dacă electricianul confirmă că schema veche o permite. Diferențialul lucrează și fără împământare, dar abia când curentul trece prin cineva. Rămâne o soluție provizorie.' },
          { text: 'Refac instalația complet, înainte de tencuieli și zugrăveli', result: 'bun', outcome: 'E momentul cel mai ieftin. Cabluri noi din cupru, circuite multe, împământare măsurată și tablou cu diferențiale, apoi finisajele.' } ] },
      ],
      remember: [ 'Siguranța protejează cablul, diferențialul de 30 mA protejează oamenii.', 'Niciodată siguranță mai mare pe același cablu: cauza e circuitul prea încărcat.', 'Tabloul și circuitele le face și le verifică un electrician autorizat ANRE.' ],
      sources: [S.ordin959, S.np057, S.i7, S.i7dioda, S.rcd, S.sectiune, S.dedicat],
    },
    {
      id: 'electric-plan-pe-camere',
      title: 'Unde pui prizele, ca să nu regreți?',
      minutes: 10,
      goal: 'La final știi să faci planul de prize, întrerupătoare și internet pe camere și să eviți zonele periculoase din baie.',
      steps: [
        { type: 'text', title: 'Întâi mobila, apoi prizele', body: [
          'Prizele se pun după mobilă, nu după pereți. O priză nimerită în spatele dulapului e bani aruncați, iar una lipsă lângă pat înseamnă prelungitor pentru douăzeci de ani.',
          'Desenează patul, canapeaua, biroul, blatul și televizorul. Apoi trece prin fiecare zi: unde încarci telefonul, unde merge aspiratorul, unde pui bradul. Abia după aceea vine electricianul cu roșu pe perete.' ],
          figure: { kind: 'sequence', steps: [
            { title: 'Planul de mobilă', detail: 'Cu dimensiuni reale, pe fiecare cameră.' },
            { title: 'Planul de consumatori', detail: 'Lista aparatelor și puterea lor.' },
            { title: 'Trasarea pe pereți', detail: 'Înălțimi măsurate de la pardoseala finită, nu de la beton.' },
            { title: 'Tuburi, cabluri, doze', detail: 'Înainte de tencuială și de șapă.' },
            { title: 'Poze cu metrul lângă', detail: 'Fotografiezi fiecare perete înainte să se acopere.' },
            { title: 'Prize, întrerupătoare, tablou', detail: 'După zugrăveală, urmate de măsurători.' } ] } },
        { type: 'estimate', question: 'Câte circuite are de obicei tabloul unei case de 100-150 m² bine împărțite?', min: 2, max: 30, step: 1, unit: 'circuite', answer: 13, tolerance: 4,
          why: 'Ghidurile pentru case dau de obicei 10-15 circuite, uneori până la 20. Mai multe circuite înseamnă fire mai puțin încărcate și defecte ușor de izolat. Lasă și cam un sfert din tablou liber.' },
        { type: 'facts', title: 'Înălțimi de pornire, de la pardoseala finită', rows: [
          { label: 'Prize obișnuite', value: 'cam 30 cm', note: 'Mai sus dacă vrei să nu te apleci sau dacă folosește casa cineva în vârstă.' },
          { label: 'Întrerupătoare', value: '90-110 cm', note: 'E obicei. Orientativ, normativul I7 lasă loc cam între 60 și 150 cm. Alege o singură înălțime în toată casa.' },
          { label: 'Prize peste blat', value: '105-110 cm', note: 'Blatul e pe la 90 cm, iar priza trebuie să rămână peste plintă.' },
          { label: 'Prize lângă pat', value: '60-70 cm', note: 'Puțin deasupra noptierei, cu întrerupător cap-scară.' },
          { label: 'Televizor pe perete', value: '100-130 cm', note: 'Ascunse în spatele ecranului: 3-4 prize și 2 rețele.' } ] },
        { type: 'choice', question: 'Vrei o priză pentru uscătorul de păr în baie. Unde o pui?', options: [
          { text: 'Chiar lângă duș, dar cu un capac de protecție rezistent la stropi', correct: false, why: 'Capacul te apără de stropi, nu de mâna udă care îl deschide. Lângă duș nu au ce căuta prize de 230 V, indiferent de capac.' },
          { text: 'Lângă lavoar, în afara volumelor din jurul dușului, cu diferențial de 30 mA', correct: true, why: 'Înseamnă cel puțin 60 cm de la marginea căzii sau a cădiței și mai mult la dușul fără cădiță. Contează distanța, pentru că pielea udă conduce mult mai bine curentul.' },
          { text: 'Pe hol, în baie nu e voie nicio priză', correct: false, why: 'Prizele sunt permise în baie, dar doar în afara zonelor de protecție. Prelungitorul tras de pe hol ar fi mai periculos.' } ] },
        { type: 'text', title: 'Zonele din baie', body: [
          'Baia se împarte în volume. **Volumul 0** e în cadă sau în cădiță. **Volumul 1** e deasupra lor, până la 2,25 m. **Volumul 2** e fâșia de 60 cm din jur. La dușul fără cădiță, volumul 1 e mai larg, orientativ cam 1,20 m de la para de duș fixă. Limitele exacte le stabilește electricianul autorizat.',
          'În ele intră doar aparate făcute pentru asta, cu etanșeitate IPX7 în cadă și cel puțin IPX4 în rest. Prizele normale și mașina de spălat stau dincolo de ele. Părțile metalice le leagă la împământare electricianul, unde cere proiectul.' ],
          figure: { kind: 'sequence', steps: [ { title: 'Volumul 0', detail: 'În cadă sau în cădiță. Doar aparate IPX7, la tensiune foarte joasă.' }, { title: 'Volumul 1', detail: 'Deasupra căzii sau a dușului, până la 2,25 m.' }, { title: 'Volumul 2', detail: 'Încă 60 cm în jur. Corpuri IPX4, fără prize normale.' }, { title: 'În afara volumelor', detail: 'Aici stau prizele și mașina de spălat, cu diferențial de 30 mA.' } ] } },
        { type: 'match', question: 'Câte puncte merită lăsate de la început?', pairs: [
          { left: 'Blat de bucătărie', right: '4-6 prize, pe două circuite' }, { left: 'Dormitor dublu', right: '6-8 prize, câte 2 la fiecare noptieră' }, { left: 'Living, zona TV', right: '4 prize și 2 cabluri de rețea' }, { left: 'Tavanul holului', right: 'Un cablu Cat 6 pentru Wi-Fi' } ],
          why: 'O priză în plus costă puțin cât pereții sunt deschiși. După zugrăveală, aceeași priză înseamnă șliț, praf și vopsit tot peretele.' },
        { type: 'text', title: 'Internet, exterior, mașină', body: [
          'Trage cabluri de rețea Cat 6 din fiecare cameră până lângă tablou, separat de cablurile de forță. Wi-Fi-ul trece greu prin beton și prin încălzirea în pardoseală cu folie metalică.',
          'Pentru curte prevezi prize etanșe IP44 sau mai bune, iluminat, poartă și automatizări, pe circuit propriu. Pentru mașină, lasă măcar un tub gol gros de la tablou la parcare. O stație de 7,4 kW cere cam 6 mm², iar una de 11 kW cere trifazat.' ] },
        { type: 'house', title: 'Plimbă-te prin casă cu telefonul în mână', layer: 'electric', body: [
          'Intră pe ușă și întreabă-te la fiecare pas: unde aprind lumina, unde o sting, unde las telefonul? Pe scări și pe hol ai nevoie de **cap-scară**, adică două întrerupătoare pentru aceeași lampă.' ] },
        { type: 'scenario', situation: 'Mâine vine echipa de tencuială. Tuburile și cablurile sunt montate, dar bucătăria nu e încă aleasă la magazin.', question: 'Ce faci azi?', options: [
          { text: 'Las tencuiala să înceapă, prizele se mută ușor', result: 'gresit', outcome: 'După tencuială, fiecare priză mutată cere șliț nou și reparație. La bucătărie se mută des tocmai plita și hota.' },
          { text: 'Pozez toți pereții și amân doar peretele bucătăriei', result: 'bun', outcome: 'Ai documentat traseele și ai câștigat timp fix unde contează. Restul casei merge înainte.' },
          { text: 'Pun multe prize în bucătărie, la întâmplare', result: 'merge', outcome: 'Unele vor cădea bine, altele în spatele corpurilor. E mai bun decât nimic, dar plătești puncte pe care nu le vei folosi.' } ] },
      ],
      remember: [ 'Planul de prize se face după planul de mobilă.', 'În baie, prizele normale stau în afara volumelor: peste 60 cm de cadă sau cădiță, mai mult la dușul fără cădiță.', 'Fotografiază toți pereții cu metrul lângă, înainte de tencuială.' ],
      sources: [S.schema, S.i7, S.inaltimi, S.baie, S.baieSE, S.wallbox, S.wallbox2],
    },
    {
      id: 'electric-fotovoltaice-si-baterie',
      title: 'Merită panouri, baterie și casă inteligentă?',
      minutes: 10,
      goal: 'La final știi să estimezi producția unui sistem, să explici compensarea pentru prosumatori și să decizi dacă ai nevoie de baterie.',
      steps: [
        { type: 'estimate', question: 'Cât produce într-un an, în România, un sistem de 5 kWp orientat bine spre sud?', min: 2000, max: 12000, step: 500, unit: 'kWh', answer: 6000, tolerance: 1000,
          why: 'Reperul folosit la noi e cam 1.200 kWh pe an pentru fiecare kWp instalat, deci 5 ori 1.200. În Transilvania și la munte ies mai puțini, uneori sub 1.100, iar în sud și în Dobrogea mai mulți.' },
        { type: 'text', title: 'Ce are un sistem fotovoltaic', body: [
          'Panourile produc curent continuu. **Invertorul** îl transformă în curent alternativ de 230 V, sincronizat cu rețeaua. Ce nu consumi pe loc pleacă în rețea sau într-o baterie.',
          'Un sistem de 5 kWp ocupă cam 25 m² de acoperiș. Fără baterie, când pică rețeaua, se oprește și el, ca să nu electrocuteze echipa care repară linia. Pentru curent în pană ai nevoie de invertor hibrid cu ieșire de rezervă.' ],
          figure: { kind: 'sequence', steps: [
            { title: 'Panouri', detail: 'Lumina devine curent continuu.' }, { title: 'Protecții și invertor', detail: 'Curentul continuu devine 230 V alternativ.' }, { title: 'Casa', detail: 'Aparatele iau primele energia produsă.' }, { title: 'Bateria, dacă există', detail: 'Păstrează surplusul de la prânz pentru seară.' }, { title: 'Rețeaua', detail: 'Primește restul și îți dă noaptea.' } ] } },
        { type: 'facts', title: 'Regulile pentru prosumatori, la sfârșitul lui 2026', rows: [
          { label: 'Cadrul', value: 'Legea 160/2026 și Ordinul ANRE 67/2026' },
          { label: 'Până la 200 kW', value: 'compensare cantitativă, lunar', note: 'Se compară cantitățile din aceeași lună. În bani, ce livrezi se plătește la prețul energiei active din contract, fără tarife și taxe. Ce iei din rețea plătești integral.' },
          { label: 'Până când', value: '31 decembrie 2030', note: 'După aceea poți cere vânzarea la prețul mediu lunar al bursei.' },
          { label: 'Surplusul', value: 'plătit sau folosit la alt loc de consum', note: 'La cel mult 27 kW îl poți muta și la gaze, la același furnizor. Termenul de 40 de zile lucrătoare e doar pentru surplusul vechi, dinainte de lege.' },
          { label: 'Baterie obligatorie', value: 'nu', note: 'Obligația peste 10,8 kW discutată în 2024 nu apare în regulile de acum.' },
          { label: 'Acte la primărie', value: 'întreabă despre înștiințare', note: 'Din 25 august 2026, după Legea 169/2026, prosumatorii nu mai au nevoie, de regulă, de autorizație de construire. La monumente și în zone protejate verifică separat.' } ] },
        { type: 'choice', question: 'În iunie livrezi în rețea 200 kWh și iei din rețea 150 kWh. Ce se întâmplă?', options: [
          { text: 'Factura e zero, pentru că ai livrat mai mult decât ai luat', correct: false, why: 'Cei 150 kWh luați îi plătești cu tot cu tarife și taxe. Cei livrați se socotesc doar la prețul energiei active, care e mult mai mic decât prețul final.' },
          { text: 'Se pierd 200 kWh, pentru că nu ai baterie', correct: false, why: 'Rețeaua ține loc de depozit în cadrul lunii. Bateria ajută, dar nu e condiția ca energia să fie recunoscută.' },
          { text: '150 kWh se compensează, iar 50 kWh rămân surplus', correct: true, why: 'Se compensează cantitatea mai mică dintre livrat și luat. Tot ce livrezi valorează mai puțin decât energia pe care o folosești pe loc, deci nu supradimensiona sistemul.' } ] },
        { type: 'text', title: 'Fără sau cu baterie', body: [
          'Un sistem de 5 kW fără baterie costă de obicei 17.000-27.000 lei montat. Cu invertor hibrid și baterie de 10 kWh, ofertele încep pe la 28.000-35.000 lei și urcă spre 55.000 lei, după marcă.',
          'Un kilowatt-oră mutat de la prânz spre seară îți aduce cam 50-70 de bani, deci vreo 1.000-1.400 lei pe an la 10 kWh. Bateria se amortizează greu. O justifică penele de curent dese, o putere aprobată mică sau gândul la 2031. Programul Casa Verde Baterii a primit cereri doar între 20 și 25 noiembrie 2026.' ],
          figure: { kind: 'bars', title: 'Preț tipic, sistem de 5 kW montat', unit: 'mii lei', best: 'low', rows: [ { label: 'Fără baterie', value: 22 }, { label: 'Cu baterie 10 kWh, ofertă ieftină', value: 32 }, { label: 'Cu baterie 10 kWh, marcă scumpă', value: 48 } ] } },
        { type: 'match', question: 'Ce soluție se potrivește?', pairs: [
          { left: 'Pene de curent săptămânal', right: 'Invertor hibrid cu baterie' }, { left: 'Rețea bună, consum obișnuit', right: 'Panouri fără baterie, pregătite pentru ea' }, { left: 'Acoperiș umbrit de copaci', right: 'Întâi măsori producția reală' }, { left: 'Acoperiș care curge', right: 'Întâi repari învelitoarea' } ],
          why: 'Panourile țin peste 25 de ani. Nu le monta peste un acoperiș pe care îl vei desface în cinci ani și nici fără o simulare a umbrei, pentru că un coș poate tăia serios din producție.' },
        { type: 'text', title: 'Casă inteligentă, dar care merge și fără internet', body: [
          'Automatizarea bună rezolvă o problemă: jaluzele care coboară la soare, boiler care pornește când produc panourile, senzor de inundație care închide apa. Restul e jucărie.',
          'Trage de la început **nul** în dozele întrerupătoarelor, cablu la jaluzele și la senzori. Alege sisteme cu comandă locală și întrerupător normal pe perete, ca lumina să se aprindă și când producătorul își închide serverele.' ] },
        { type: 'order', question: 'Ai buget limitat. În ce ordine cheltuiești, ca să scazi factura?', items: [ 'Izolația și etanșeitatea casei', 'Becuri LED și aparate eficiente', 'Panouri fotovoltaice pe măsura consumului', 'Mutarea consumului la prânz', 'Baterie, dacă regulile sau penele o cer' ],
          why: 'Kilowattul pe care nu îl consumi e cel mai ieftin. Panourile dimensionate după o casă risipitoare ajung prea mari imediat ce izolezi. Mutarea consumului la prânz e gratuită, dar are sens abia când ai panouri.' },
        { type: 'scenario', situation: 'Ai un consum de 4.500 kWh pe an, rețea stabilă și acoperiș spre sud, fără umbră. Un vânzător îți propune 10 kWp cu baterie de 15 kWh.', question: 'Ce alegi?', options: [
          { text: 'Aproximativ 4 kWp fără baterie, cu invertor pregătit pentru baterie', result: 'bun', outcome: 'Produci cam cât consumi într-un an și lași deschisă opțiunea bateriei. Dacă treci la pompă de căldură, extinzi.' },
          { text: 'Oferta de 10 kWp cu baterie, ca să fie loc de creștere', result: 'gresit', outcome: 'Ai produce de peste două ori mai mult decât consumi. Surplusul se plătește doar la prețul energiei active, iar bateria îmbătrânește degeaba.' },
          { text: '6 kWp, pentru că vreau mașină electrică peste un an', result: 'merge', outcome: 'E rezonabil dacă planul e real. O mașină electrică poate adăuga 2.000-3.000 kWh pe an, dar cere și puterea aprobată potrivită.' } ] },
      ],
      remember: [ 'În România, 1 kWp produce cam 1.200 kWh pe an.', 'Compensarea lunară ține până la 31 decembrie 2030, dar ce livrezi valorează mai puțin decât ce cumperi.', 'Dimensionează sistemul după consum, iar bateria după pene și reguli.' ],
      sources: [S.prosumator, S.legea160, S.productie, S.pvPret, S.casaVerde, S.cod],
    },
  ],
  glossary: [
    { term: 'ATR', def: 'Aviz tehnic de racordare: documentul în care distribuitorul spune cum și cu ce putere te conectează.' },
    { term: 'BMP', def: 'Bloc de măsură și protecție: cutia cu contorul și siguranța de la intrare. BMPM e monofazat, BMPT e trifazat.' },
    { term: 'Coloană', def: 'Cablul gros dintre contor și tabloul din casă.' },
    { term: 'Doză', def: 'Cutia din perete în care se fac legăturile sau se fixează priza. Trebuie să rămână accesibilă.' },
    { term: 'Diferențial', def: 'RCD sau DDR. Taie curentul când o parte se scurge în afara circuitului, de exemplu printr-un om.' },
    { term: 'MCB', def: 'Siguranța automată care protejează cablul la suprasarcină și scurtcircuit.' },
    { term: 'RCBO', def: 'Siguranță și diferențial într-un singur aparat, pentru un singur circuit.' },
    { term: 'AFDD', def: 'Aparat care recunoaște arcul electric din fire rupte sau cleme slăbite și oprește circuitul.' },
    { term: 'SPD', def: 'Descărcător de supratensiune: absoarbe vârfurile provocate de trăsnete sau de rețea.' },
    { term: 'Platbandă', def: 'Bandă de oțel zincat folosită la priza de pământ din fundație.' },
    { term: 'Șliț', def: 'Canalul tăiat în perete pentru tuburi. Nu se taie orizontal, adânc, în pereți portanți.' },
    { term: 'Cap-scară', def: 'Două întrerupătoare care comandă aceeași lampă din locuri diferite.' },
  ],
}
export default m
