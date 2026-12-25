import type { Module } from '../types.ts'

const S = {
  isover: { title: 'Isover: conformarea anvelopei, parametrii λ, R și U', url: 'https://www.isover.ro/conformarea-anvelopei-parametrii-l-r-si-u' },
  cpe: { title: 'CPE Proiect: rezistențe termice minime Mc 001-2022', url: 'https://www.cpeproiect.ro/rezistente-termice-minime-mc-001-2022/' },
  p118: { title: 'Rockwool: securitatea la incendiu, prevederile P118/1-2025', url: 'https://www.rockwool.com/siteassets/rw-ro/materiale-rockwool/brouri/brosura-securitate-la-incendii.pdf' },
  p118ro: { title: 'Normativul P118/1-2025, Portal legislativ', url: 'https://legislatie.just.ro/Public/DetaliiDocumentAfis/295705' },
  zid: { title: 'Fișa tehnică Porotherm 25', url: 'https://media.hornbach.ro/hb/technicaldatasheet/as.47328331.pdf' },
  montaj: { title: 'Rockwool: montajul termosistemului', url: 'https://www.rockwool.com/syssiteassets/rw-ro/campanie-fatade/montajul-etics.pdf' },
  faq: { title: 'Rockwool: întrebări frecvente', url: 'https://www.rockwool.com/ro/sfaturi/intrebari-frecvente/' },
  flex: { title: 'Steico: fișa saltelei STEICOflex 036', url: 'https://www.steico.com/uk/products/insulation/insulation-between-studs/flexible-thermal-insulation/steicoflex-036' },
  eps: { title: 'Hornbach: EPS 80, 10 cm', url: 'https://www.hornbach.ro/p/polistiren-expandat-precit-1000x500x100-mm-eps-80/8497089/' },
  vata: { title: 'Hornbach: Rockwool Frontrock Casa 10 cm', url: 'https://www.hornbach.ro/p/vata-bazaltica-rockwool-frontrock-casa-1200x600x100-mm/10448177/' },
  xps: { title: 'Hornbach: XPS 300, 10 cm', url: 'https://www.hornbach.ro/p/polistiren-extrudat-zentyss-1250x600x100-mm-xps-300-cu-falt/8869358/' },
  etics: { title: 'Rockwool: broșură de instalare termosistem', url: 'https://www.rockwool.com/siteassets/rw-ro/etics/brosura-instalare-etics.pdf' },
  schoeck: { title: 'Schöck: umiditate, temperatură și condens', url: 'https://www.schoeck.com/en-gb/humidity-temperature-condensation-control' },
  velux: { title: 'Velux: condensul, cum apare și cum îl prevenim', url: 'https://afd-marketing.velux.com/-/media/marketing/ro/pdf/condensul_cum apare si cum il prevenim.pdf' },
  folii: { title: 'Hornbach: folii barieră de vapori', url: 'https://www.hornbach.ro/c/materiale-de-constructii/termoizolatii/folii-benzi/folie-bariera-vapori/S14868/' },
  membrana: { title: 'Hornbach: membrană bituminoasă Sika Ecobit', url: 'https://www.hornbach.ro/p/membrana-bituminoasa-sika-ecobit-pa4-5-10-mp/10698478/' },
  acustic: { title: 'Rockwool: soluții acustice testate în laborator', url: 'https://www.rockwool.com/syssiteassets/rw-ro/materiale-rockwool/brouri/teste-acustice_solutii-testate-in-laborator.pdf' },
  acustic3: { title: 'Rockwool: fișa tehnică Acoustic Extra', url: 'https://www.rockwool.com/syssiteassets/rw-ro/materiale-rockwool/fise-tehnice-rockwool/acoustic-extra.pdf' },
  acustic2: { title: 'Hornbach: izolarea fonică în construcțiile din gips-carton', url: 'https://www.hornbach.ro/proiecte/izolarea-fonica-in-constructiile-din-gips-carton/' },
}

const m: Module = {
  id: 'izolatii',
  title: 'Izolații',
  summary: 'Căldura, apa, vaporii și zgomotul caută mereu drumul cel mai ușor. Înveți cum le închizi drumul, cu ce material și în ce ordine.',
  layer: 'izolatie',
  lessons: [
    {
      id: 'izolatii-cum-pleaca-caldura',
      title: 'Pe unde pleacă căldura din casă?',
      minutes: 10,
      goal: 'La final știi să calculezi cât izolează un perete și să alegi grosimea izolației.',
      steps: [
        { type: 'estimate', question: 'O casă veche pe parter are 100 mp, ziduri și pod neizolate și 15 mp de geam dublu vechi. Cât din pierderea de căldură trece prin ferestre?', min: 0, max: 80, step: 5, unit: '%', answer: 10, tolerance: 5, why: 'Lumea bănuiește ferestrele, pentru că acolo se simte frigul. Dar pereții și podul au, fiecare, suprafețe de 6-7 ori mai mari. În calculul nostru, ferestrele iau în jur de 10%.' },
        { type: 'text', title: 'Suprafața mare câștigă', body: [
          'Căldura trece mereu de la cald la rece. Pierderea depinde de trei lucruri: cât de mare e suprafața, cât de slab izolează și cât de frig e afară.',
          'Mai jos e un calcul simplu pentru casa din întrebare, la -15 °C afară. Se vede de ce podul e adesea prima lucrare: e mare, neizolat și ușor de acoperit.',
        ], figure: { kind: 'bars', title: 'Exemplu calculat: casă neizolată de 100 mp, la -15 °C', unit: 'kW', best: 'low', rows: [
          { label: 'Pereți', value: 5.8 }, { label: 'Planșeu spre pod', value: 4.2 }, { label: 'Aer care scapă', value: 2.6 }, { label: 'Ferestre', value: 1.4 }, { label: 'Pardoseală', value: 0.9 },
        ] } },
        { type: 'text', title: 'Trei litere: λ, R și U', body: [
          '**Lambda** (λ) ține de material: mică înseamnă izolator bun. **R** ține de strat și este grosimea în metri împărțită la λ. Straturile se adună între ele. **U** ține de tot peretele și este inversul sumei. U mic înseamnă pierderi mici.',
          'Exemplu: 15 cm de EPS cu λ 0,038 au R = 0,15 / 0,038, adică 3,95. O cărămidă cu goluri de 25 cm are abia 1,2. Izolația de 15 cm face cât trei ziduri.',
        ], figure: { kind: 'bars', title: 'Câți centimetri îți trebuie ca să ajungi la R = 4', unit: 'cm', best: 'low', rows: [
          { label: 'Placă PIR', value: 9 }, { label: 'EPS alb', value: 15 }, { label: 'BCA ușor', value: 44 }, { label: 'Lemn', value: 52 }, { label: 'Cărămidă cu goluri', value: 84 }, { label: 'Cărămidă plină', value: 320 },
        ] } },
        { type: 'choice', question: 'Dublezi izolația de la 10 la 20 cm. Ce se întâmplă cu pierderile prin perete?', options: [
          { text: 'Scad cam cu 40%, nu la zero', correct: true, why: 'La cărămidă cu goluri, U coboară de la circa 0,25 la 0,15. Primii centimetri aduc cel mai mult, următorii tot mai puțin.' },
          { text: 'Rămân la fel, după 10 cm izolația nu mai contează', correct: false, why: 'E un mit frecvent. Câștigul scade cu fiecare centimetru, dar nu dispare, iar manopera e aproape aceeași.' },
          { text: 'Se înjumătățesc exact', correct: false, why: 'Aproape, dar nu: în sumă intră și zidul, care nu s-a schimbat.' },
        ] },
        { type: 'lab', title: 'Construiește un perete', lab: 'perete', mission: 'Pune cărămidă de 25 cm și izolație EPS de 10 cm, apoi de 15 și de 20 cm. Găsește grosimea la care U trece sub 0,25 și notează cât crește costul la fiecare pas.' },
        { type: 'facts', title: 'Valori recomandate de Mc 001-2022 pentru locuințe noi', rows: [
          { label: 'Pereți exteriori', value: 'R 4,00 / U 0,25', note: 'la renovare R 3,00' },
          { label: 'Planșeu sub pod sau terasă', value: 'R 6,67 / U 0,15', note: 'cam 25-30 cm de vată; la renovare R 5,00' },
          { label: 'Ferestre', value: 'U cel mult 1,11', note: 'la renovare 1,20' },
          { label: 'Atenție', value: 'valori corectate', note: 'punțile termice sunt scăzute, deci stratul iese mai gros. Obligatoriu e consumul total al casei (nZEB), calculat de auditor sau proiectant' },
        ] },
        { type: 'text', title: 'Punțile termice strică media', body: [
          'O **punte termică** e o întrerupere în izolație: o consolă de balcon, un stâlp de beton, soclul, conturul ferestrei. Căldura se strecoară pe acolo, iar în interior apare o pată rece.',
          'Betonul armat conduce căldura cam de zece ori mai ușor decât cărămida cu goluri. De aceea izolația pusă la exterior, continuă, e mai bună decât cea pusă pe bucăți sau la interior. Regula de verificat pe plan: poți trasa izolația cu creionul în jurul casei fără să îl ridici?',
        ] },
        { type: 'match', question: 'Care e soluția pentru fiecare punte termică?', pairs: [
          { left: 'Soclul casei', right: 'XPS coborât sub nivelul terenului' },
          { left: 'Balcon în consolă', right: 'Element de rupere termică' },
          { left: 'Contur de fereastră', right: 'Izolație trecută peste toc' },
          { left: 'Stâlp în fațadă', right: 'Izolație exterioară continuă' },
        ], why: 'Toate au aceeași logică: izolația nu trebuie să se oprească acolo unde se schimbă elementul.' },
        { type: 'scenario', situation: 'Ai 25.000 de lei pentru casa veche din primul exemplu. Podul e nelocuit și neizolat. Pereții sunt uscați.', question: 'Cu ce începi?',
          options: [
            { text: 'Schimb toate ferestrele cu tripan', result: 'gresit', outcome: 'Tai câteva procente din pierderi și crești riscul de mucegai pe pereții reci. Ferestrele au rost împreună cu pereții.' },
            { text: 'Pun 30 cm de vată pe planșeul podului și păstrez restul pentru pereți', result: 'bun', outcome: 'Materialul costă cam 80 de lei/mp și poți face singur o parte din lucrare. Este cel mai bun raport între bani și căldură păstrată.' },
            { text: 'Izolez doar peretele de nord', result: 'merge', outcome: 'Ajută puțin, dar plătești schela și mobilizarea pentru un sfert de casă și rămân punți la colțuri.' },
          ] },
      ],
      remember: [
        'R al unui strat = grosimea în metri împărțită la λ. Straturile se adună.',
        'Suprafețele mari pierd cel mai mult: întâi podul și pereții, apoi ferestrele.',
        'Izolația trebuie să fie continuă. O întrerupere devine pată rece.',
      ],
      sources: [S.isover, S.cpe, S.zid],
    },
    {
      id: 'izolatii-ce-material',
      title: 'EPS, vată, XPS sau PIR: ce pui și unde?',
      minutes: 10,
      goal: 'La final știi să alegi izolația după locul din casă, nu după reclamă.',
      steps: [
        { type: 'match', question: 'Încearcă din instinct: ce izolație merge în fiecare loc?', pairs: [
          { left: 'Soclu, lângă pământ', right: 'XPS' },
          { left: 'Fațadă de cărămidă, buget normal', right: 'EPS' },
          { left: 'Între căpriori, la mansardă', right: 'Vată minerală' },
          { left: 'Terasă unde ai doar 10 cm loc', right: 'PIR' },
        ], why: 'Fiecare loc are o problemă principală: apa la soclu, costul la fațadă, forma neregulată la căpriori, grosimea la terasă. Materialul răspunde la ea.' },
        { type: 'text', title: 'Spumele: EPS, XPS, PIR', body: [
          '**EPS** e polistirenul alb, din bile lipite, plin cu aer. Ieftin, ușor, bun pe fațade. Varianta cenușie, **grafitată**, izolează cu până la 20% mai bine, dar se încinge la soare în timpul montajului.',
          '**XPS** e polistirenul extrudat, colorat, cu celule închise. Aproape nu absoarbe apă și suportă greutate, deci merge la soclu și sub placă. **PIR** este o spumă rigidă cu λ în jur de 0,023: cel mai subțire strat pentru aceeași izolare, dar cel mai scump.',
        ], figure: { kind: 'bars', title: 'Lambda orientativ', unit: 'W/mK', best: 'low', rows: [
          { label: 'PIR', value: 0.023 }, { label: 'EPS grafitat', value: 0.031 }, { label: 'XPS', value: 0.035 }, { label: 'Vată bazaltică', value: 0.036 }, { label: 'EPS alb', value: 0.038 }, { label: 'Fibră de lemn', value: 0.038 }, { label: 'Vată de sticlă', value: 0.039 }, { label: 'Celuloză', value: 0.039 },
        ] } },
        { type: 'choice', question: 'Diferența de λ dintre EPS alb și vată bazaltică este mică. Atunci pentru ce plătești dublu la vată?', options: [
          { text: 'Pentru că ține casa mult mai caldă', correct: false, why: 'La aceeași grosime, căldura păstrată e aproape egală. Nu acesta e argumentul.' },
          { text: 'Pentru că nu se udă', correct: false, why: 'Vata udă izolează prost până se usucă și trebuie protejată. XPS e materialul care stă în umezeală.' },
          { text: 'Pentru foc, zgomot și trecerea vaporilor', correct: true, why: 'Vata bazaltică e incombustibilă, clasa A1, amortizează zgomotul mai bine și lasă vaporii să iasă. Placa de polistiren e în clasa E. La o casă cu fotovoltaice, P118/1-2025 cere fațadă incombustibilă.' },
        ] },
        { type: 'text', title: 'Fibrele: vată, celuloză, lemn', body: [
          '**Vata de sticlă** e elastică și ieftină, bună între căpriori și în pereții ușori. **Vata bazaltică** e mai densă, bună pe fațadă și unde contează focul. La o casă fără fotovoltaice, EPS-ul e permis ca sistem complet, cu fâșii incombustibile de 60 cm la planșeu sau în jurul golurilor.',
          '**Celuloza** e hârtie reciclată, tratată împotriva focului, suflată cu furtunul. Umple orice gol, dar în strat liber se tasează, deci se pune mai groasă. **Fibra de lemn** e grea și încetinește căldura de vară la mansardă. Costă mult mai mult și cere protecție de ploaie.',
        ], figure: { kind: 'layers', direction: 'horizontal', from: 'Exterior', to: 'Interior', layers: [
          { name: 'Tencuială decorativă și masă de șpaclu', mm: 6, texture: 'plaster' },
          { name: 'Vată bazaltică sau EPS', mm: 150, texture: 'mineralwool', note: 'lipită și diblată' },
          { name: 'Adeziv', mm: 8, texture: 'screed' },
          { name: 'Cărămidă cu goluri', mm: 250, texture: 'hollowbrick' },
          { name: 'Tencuială interioară', mm: 15, texture: 'gypsum' },
        ] } },
        { type: 'facts', title: 'Ce costă 10 cm, material', rows: [
          { label: 'EPS 80 alb', value: 'cam 30-38 lei/mp' },
          { label: 'Vată bazaltică de fațadă', value: 'cam 65-85 lei/mp' },
          { label: 'XPS 300', value: 'cam 60-80 lei/mp' },
          { label: 'Vată de sticlă, rolă', value: 'cam 25-30 lei/mp', note: 'nu se tencuiește, merge între căpriori sau pe pod' },
        ] },
        { type: 'order', question: 'Pune în ordine un termosistem, adică izolația de fațadă tencuită', items: ['Verifici suportul: uscat, curat, rezistent', 'Montezi profilul de soclu, la nivel', 'Lipești plăcile țesut, cu adeziv pe contur și în mijloc', 'Diblezi și șlefuiești plăcile', 'Întinzi masa de șpaclu cu plasa înglobată', 'Aplici amorsa și tencuiala decorativă'], why: 'Adezivul pe contur oprește aerul să circule în spatele plăcilor. Plasa stă în masă, nu direct pe polistiren, altfel tencuiala crapă la îmbinări.' },
        { type: 'choice', question: 'Echipa vrea să lipească plăcile de EPS doar cu gogoașe de adeziv, fără cordon pe margine. De ce e o problemă?', options: [
          { text: 'Se consumă mult mai mult adeziv decât scrie în fișa produsului', correct: false, why: 'Se consumă mai puțin, de aceea unii fac așa. Problema e alta.' },
          { text: 'Aerul circulă în spate, plăcile se mișcă și focul are canal liber', correct: true, why: 'Golul din spate poate anula o parte din izolare și lucrează ca un horn. Cere cordon pe contur plus puncte la mijloc.' },
          { text: 'Nu mai poți pune dibluri', correct: false, why: 'Le poți pune, dar strâng placa peste un gol și o deformează.' },
        ] },
        { type: 'scenario', situation: 'Ai o casă din cărămidă, parter și etaj, la 2 metri de casa vecinului și cu garaj lipit. Izolezi fațada cu 15 cm.', question: 'Ce combinație alegi?',
          options: [
            { text: 'EPS peste tot, inclusiv la soclu, îngropat', result: 'gresit', outcome: 'La nivelul pământului EPS-ul obișnuit prinde apă și se degradează. Soclul cere XPS sau EPS special pentru perimetru.' },
            { text: 'XPS la soclu, EPS pe fațadă, vată bazaltică spre vecin și la garaj', result: 'bun', outcome: 'Pui banii pe vată unde riscul de foc e mai mare. Fâșiile de vată de 60 cm rămân necesare și pe restul fațadei. Dacă vrei fotovoltaice, normativul cere fațadă incombustibilă peste tot. Proiectantul confirmă.' },
            { text: 'Vată bazaltică peste tot, cu XPS la soclu', result: 'bun', outcome: 'Cea mai liniștită variantă, potrivită și cu panouri fotovoltaice. Plătești în plus cam 40 de lei/mp la material și ai nevoie de o echipă obișnuită cu vata.' },
          ] },
      ],
      remember: [
        'La casa obișnuită: XPS la soclu, EPS cu fâșii de vată pe fațadă, vată la pod. Cu fotovoltaice, fațada se face cu vată.',
        'Vata bazaltică se plătește pentru foc, zgomot și vapori, nu pentru mai multă căldură.',
        'Adezivul se pune cu cordon pe contur, nu doar puncte.',
      ],
      sources: [S.p118, S.montaj, S.faq, S.etics, S.flex, S.p118ro, S.eps, S.vata, S.xps],
    },
    {
      id: 'izolatii-vapori-condens',
      title: 'De unde vine mucegaiul și cum îl oprești?',
      minutes: 10,
      goal: 'La final știi să deosebești condensul de infiltrație și să pui bariera de vapori pe partea corectă.',
      steps: [
        { type: 'scenario', situation: 'În colțul dormitorului, după dulap, apare o pată neagră. Afară nu a plouat de două săptămâni, dar e ger.', question: 'Ce bănuiești întâi?',
          options: [
            { text: 'Condens: aer umed pe un colț rece și neaerisit', result: 'bun', outcome: 'Colțul e punte termică, iar dulapul oprește aerul cald. Gerul fără ploaie îți arată că apa vine din casă.' },
            { text: 'Se infiltrează apă prin perete', result: 'merge', outcome: 'Merită verificat burlanul, dar o infiltrație apare după ploaie, cu margini neregulate și uneori cu dungi.' },
            { text: 'Vopseaua e de proastă calitate', result: 'gresit', outcome: 'Mucegaiul crește pe aproape orice vopsea dacă suprafața stă umedă. Revopsirea ascunde problema câteva luni.' },
          ] },
        { type: 'text', title: 'Aerul cald cară apă', body: [
          'Aerul cald ține mai mulți vapori decât cel rece. La 20 °C și umiditate de 50%, dacă răcești aerul la 9,3 °C, apa începe să se depună. Acesta e **punctul de rouă**.',
          'Mucegaiul nu așteaptă picături. Îi ajunge o suprafață cu aer la 80% umiditate chiar lângă ea. La 20 °C și 50% în cameră, asta se întâmplă când peretele coboară sub 12,6 °C.',
        ], figure: { kind: 'bars', title: 'Temperatura feței interioare la -15 °C afară, 20 °C în casă', unit: '°C', best: 'high', rows: [
          { label: 'Cărămidă plină 25 cm', value: 11.4 }, { label: 'Pragul de mucegai', value: 12.6 }, { label: 'Cărămidă cu goluri 25 cm', value: 16.7 }, { label: 'Aceeași, plus 15 cm izolație', value: 19.1 },
        ] } },
        { type: 'estimate', question: 'Cam câtă apă pune în aer o familie de patru persoane pe zi, prin gătit, duș, respirație și rufe?', min: 0, max: 30, step: 1, unit: 'litri', answer: 10, tolerance: 4, why: 'De obicei 7-12 litri, cam o găleată. Dacă nu iese prin ventilație, ajunge pe cele mai reci suprafețe. Rufele uscate în cameră pot adăuga câțiva litri într-o singură zi.' },
        { type: 'text', title: 'Bariera stă pe partea caldă', body: [
          'Într-un acoperiș cu vată, vaporii pot trece ușor prin izolație și pot condensa în partea rece. De aceea pui o **folie barieră de vapori** pe partea caldă, sub gips-carton. Spre exterior, straturile trebuie să fie tot mai deschise.',
          'Capacitatea unei folii se măsoară în **Sd**: cât aer ar opri vaporii la fel de mult. Sd 100 m înseamnă barieră aproape totală. Foliile inteligente își schimbă Sd cu umiditatea și lasă structura să se usuce vara spre interior.',
        ], figure: { kind: 'layers', direction: 'vertical', from: 'Exterior', to: 'Interior', layers: [
          { name: 'Țiglă', mm: 20, texture: 'rooftile' },
          { name: 'Strat ventilat', mm: 50, texture: 'air' },
          { name: 'Folie de difuzie', mm: 1, texture: 'membrane', note: 'oprește apa, lasă vaporii' },
          { name: 'Vată între căpriori', mm: 200, texture: 'mineralwool' },
          { name: 'Barieră de vapori', mm: 1, texture: 'membrane', note: 'lipită la îmbinări' },
          { name: 'Vată sub căpriori, spațiu pentru cabluri', mm: 50, texture: 'mineralwool' },
          { name: 'Gips-carton', mm: 12.5, texture: 'gypsum' },
        ] } },
        { type: 'choice', question: 'Bariera de vapori e pusă corect, dar are o tăietură de 10 cm lângă un spot. Cât de grav e?', options: [
          { text: 'Neglijabil, pentru că 99% din suprafață a rămas etanșă', correct: false, why: 'Prin material trec grame de apă. Prin gaură trece aer umed, care cară mult mai mult.' },
          { text: 'Grav doar vara', correct: false, why: 'Iarna e problema: aerul cald și umed urcă, se răcește și lasă apa în izolație.' },
          { text: 'Grav: aerul care curge prin gaură duce multă umezeală în vată', correct: true, why: 'Scurgerile de aer aduc de multe ori mai multă apă decât difuzia prin material. De aceea lipești tăieturile, colțurile și trecerile de cablu.' },
        ] },
        { type: 'lab', title: 'Găsește unde apare condensul', lab: 'perete', mission: 'Fă un perete cu izolația la exterior și uită-te unde apare condensul. Mută apoi aceeași izolație la interior. Observă cum zidul rămâne rece și unde se mută zona cu risc.' },
        { type: 'match', question: 'Ce fel de umezeală este?', pairs: [
          { left: 'Pată neagră în colț, iarna', right: 'Condens' },
          { left: 'Pată care crește după ploaie', right: 'Infiltrație' },
          { left: 'Bandă udă jos, cu săruri albe', right: 'Apă din pământ' },
          { left: 'Pată constantă lângă baie', right: 'Țeavă sau hidroizolație spartă' },
        ], why: 'Fiecare cere altă reparație. Vopseaua antimucegai nu repară niciuna, doar curăță semnul.' },
        { type: 'choice', question: 'Casa e izolată la exterior cu EPS și „nu mai respiră”. Ce faci?', options: [
          { text: 'Ventilez controlat: hote și ventilatoare, aerisire scurtă sau recuperator', correct: true, why: 'Casele respiră prin ventilație. Deschide larg 5-10 minute de câteva ori pe zi sau montează un sistem cu recuperare de căldură.' },
          { text: 'Dau jos izolația de pe fațadă și pun în loc un material natural, care respiră', correct: false, why: 'Pereții evacuează foarte puțină umezeală, indiferent de izolație. Zidul mai cald reduce, de fapt, condensul.' },
          { text: 'Las o fereastră întredeschisă toată iarna', correct: false, why: 'Pierzi căldură și răcești exact glaful și colțurile, unde apare mucegaiul.' },
        ] },
        { type: 'scenario', situation: 'Stai la bloc și nu poți izola pe exterior. Vrei polistiren de 5 cm pe interior, pe peretele rece.', question: 'Cum procedezi?',
          options: [
            { text: 'Lipesc polistiren și pun gips-carton peste, cât mai repede', result: 'gresit', outcome: 'Zidul de sub polistiren devine mai rece. Dacă aerul din cameră ajunge în spate, mucegaiul crește unde nu îl vezi.' },
            { text: 'Cer un calcul și folosesc un sistem gândit pentru interior, lipit complet', result: 'bun', outcome: 'Silicatul de calciu sau plăcile capilare, lipite fără goluri, pot funcționa. Colțurile și planșeul se tratează și ele.' },
            { text: 'Mut dulapul, aerisesc și discut izolarea exterioară cu asociația', result: 'bun', outcome: 'Aerul cald care ajunge pe colț ridică temperatura cu câteva grade și costă zero. Izolarea exterioară rămâne soluția bună.' },
          ] },
      ],
      remember: [
        'Mucegaiul apare când suprafața e rece și aerul e umed, chiar fără picături.',
        'Bariera de vapori stă pe partea caldă și se lipește la fiecare îmbinare.',
        'Casa respiră prin ventilație, nu prin pereți.',
      ],
      sources: [S.faq, S.schoeck, S.velux, S.folii],
    },
    {
      id: 'izolatii-apa-si-zgomot',
      title: 'Cum oprești apa din pământ și zgomotul?',
      minutes: 10,
      goal: 'La final știi unde se pune hidroizolația și de ce zgomotul se oprește altfel decât căldura.',
      steps: [
        { type: 'choice', question: 'De ce zidul unei case vechi e ud jos, până pe la un metru, deși acoperișul e bun?', options: [
          { text: 'Aerul umed coboară și se depune jos', correct: false, why: 'Vaporii nu se adună jos. O bandă constantă, cu săruri albe, arată apă venită din sol.' },
          { text: 'Apa urcă din pământ prin porii zidului', correct: true, why: 'Se numește ascensiune capilară, ca ceaiul într-un cub de zahăr. O oprește o hidroizolație orizontală între fundație și zid, care la casele vechi lipsește des.' },
          { text: 'Tencuiala de ciment atrage apa din aer', correct: false, why: 'Cimentul nu produce apa, dar poate înrăutăți lucrurile: închide zidul și împinge umezeala mai sus.' },
        ] },
        { type: 'text', title: 'Apa are nevoie de un strat fără întreruperi', body: [
          '**Hidroizolația** oprește apa lichidă. La casă ai două linii: una orizontală, sub ziduri, care taie urcarea apei, și una verticală, pe fața fundației, spre pământ.',
          'Cele două trebuie să se întâlnească și să se lipească. Locurile unde cedează sunt colțurile, îmbinările și trecerile de țevi, nu mijlocul suprafeței. XPS-ul de deasupra o protejează de pietre când se umple groapa.',
        ], figure: { kind: 'layers', direction: 'horizontal', from: 'Pământ', to: 'Fundație', layers: [
          { name: 'Pietriș drenant', mm: 300, texture: 'gravel', note: 'duce apa la dren' },
          { name: 'Geotextil', mm: 3, texture: 'textile' },
          { name: 'XPS', mm: 100, texture: 'xps' },
          { name: 'Membrană bituminoasă', mm: 4, texture: 'membrane' },
          { name: 'Beton armat', mm: 250, texture: 'reinforced' },
        ] } },
        { type: 'order', question: 'Pune în ordine hidroizolarea unei fundații noi', items: ['Lași betonul să se întărească și îl cureți', 'Rotunjești colțul dintre talpă și perete', 'Aplici amorsa bituminoasă', 'Lipești membrana cu suprapuneri', 'Pui XPS ca protecție', 'Umpli cu pietriș și pământ, în straturi'], why: 'Pe beton prăfuit membrana se dezlipește, iar la un colț în unghi drept se rupe. Umplutura vine ultima, după fotografii.' },
        { type: 'facts', title: 'Repere pentru membrana bituminoasă', rows: [
          { label: 'Suprapunere laterală', value: 'cam 10 cm', note: 'urmezi fișa produsului' },
          { label: 'Suprapunere la capăt', value: 'cam 15 cm' },
          { label: 'Preț orientativ', value: '14-36 lei/mp', note: 'autoadeziva e mai scumpă; fără amorsă și manoperă' },
          { label: 'Ridicare peste teren', value: 'minimum 30 cm', note: 'ca ploaia care sare din pământ să nu ajungă pe zid' },
        ] },
        { type: 'text', title: 'Zgomotul nu e căldură', body: [
          'Polistirenul oprește bine căldura și aproape deloc zgomotul. E ușor și rigid, deci vibrează. Zgomotul prin aer, ca vocile, se oprește cu **masă** (beton, cărămidă plină) sau cu două foi separate și vată moale între ele.',
          'Se măsoară în **Rw**, în decibeli. Cu 10 dB mai puțin, urechea aude cam pe jumătate de tare.',
        ], figure: { kind: 'bars', title: 'Rw testat în laborator, două plăci pe fiecare parte și vată bazaltică', unit: 'dB', best: 'high', rows: [
          { label: 'Profil de 50 mm', value: 52 }, { label: 'Profil de 75 mm', value: 56 }, { label: 'Structură dublă, 2 x 75 mm', value: 65 },
        ] } },
        { type: 'choice', question: 'Auzi pașii vecinului de sus. Ce ar funcționa cel mai bine?', options: [
          { text: 'Polistiren de 3 cm pe tavanul meu', correct: false, why: 'Nu are masă și e rigid. Poate chiar amplifica anumite sunete.' },
          { text: 'Tapet gros fonoabsorbant', correct: false, why: 'Absoarbe puțin ecoul din camera ta. Nu oprește ce vine prin planșeu.' },
          { text: 'Un strat elastic sub pardoseala lui', correct: true, why: 'Pașii sunt zgomot de impact: vibrația intră în beton și se împrăștie. Se oprește la sursă, cu șapă flotantă sau folie fonică bună. La tine poți doar să reduci.' },
        ] },
        { type: 'match', question: 'Leagă problema de soluție', pairs: [
          { left: 'Voci din camera vecină', right: 'Masă sau perete dublu cu vată' },
          { left: 'Pași de la etaj', right: 'Șapă flotantă pe strat elastic' },
          { left: 'Ecou în living', right: 'Covor, draperii, bibliotecă' },
          { left: 'Stradă zgomotoasă', right: 'Geam cu foi diferite, etanș' },
        ], why: 'Ecoul se absoarbe, zgomotul prin aer se blochează, impactul se decuplează. Sunt trei meserii diferite.' },
        { type: 'scenario', situation: 'Construiești și ai de despărțit dormitorul copilului de living. Vrei gips-carton și ai 13 cm grosime disponibilă.', question: 'Ce ceri?',
          options: [
            { text: 'Profil 75, vată minerală, două plăci pe fiecare parte, bandă elastică la contur', result: 'bun', outcome: 'Iese un perete de 12,5 cm, care în laborator ajunge la cam 56 dB. Pe șantier iese ceva mai puțin. Banda oprește vibrația să treacă în planșeu, iar prizele nu se pun spate în spate.' },
            { text: 'Profil 75, fără vată, câte o placă', result: 'gresit', outcome: 'Golul se comportă ca o tobă. Se aude televizorul cu tot cu dialog.' },
            { text: 'BCA de 10 cm, tencuit pe ambele fețe', result: 'merge', outcome: 'E solid și bun de prins rafturi, dar BCA-ul e ușor. Fonic iese de obicei mai slab decât gips-cartonul dublu cu vată.' },
          ] },
      ],
      remember: [
        'Hidroizolația cedează la colțuri și îmbinări. Acolo te uiți și faci poze.',
        'Orizontala de sub zid oprește apa care urcă din pământ.',
        'Căldura se oprește cu aer prins, zgomotul cu masă și decuplare.',
      ],
      sources: [S.acustic, S.acustic3, S.membrana, S.acustic2],
    },
  ],
  glossary: [
    { term: 'Lambda (λ)', def: 'Cât de ușor trece căldura printr-un material. Mic înseamnă izolator bun.' },
    { term: 'R', def: 'Rezistența termică a unui strat: grosimea în metri împărțită la λ.' },
    { term: 'U', def: 'Pierderea de căldură printr-un element întreg. Mic e bine.' },
    { term: 'Anvelopă', def: 'Tot învelișul care desparte interiorul încălzit de exterior: pereți, acoperiș, placă, ferestre.' },
    { term: 'Termosistem', def: 'Izolație lipită pe fațadă, cu plasă, masă de șpaclu și tencuială decorativă.' },
    { term: 'Punct de rouă', def: 'Temperatura la care vaporii din aer devin apă.' },
    { term: 'Barieră de vapori', def: 'Folie pe partea caldă a izolației, care oprește aerul umed.' },
    { term: 'Sd', def: 'Cât de greu trec vaporii printr-un strat, exprimat în metri de aer.' },
    { term: 'Soclu', def: 'Partea de jos a peretelui exterior, stropită de ploaie și lipită de pământ.' },
    { term: 'Șapă flotantă', def: 'Șapă turnată pe un strat elastic, fără contact cu pereții.' },
    { term: 'Rw', def: 'Cât zgomot prin aer oprește un perete, în decibeli. Mare e bine.' },
    { term: 'nZEB', def: 'Clădire cu consum de energie aproape zero, nivelul cerut construcțiilor noi.' },
  ],
}

export default m
