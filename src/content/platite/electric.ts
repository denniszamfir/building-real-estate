import { from } from '../gratuite.ts'
import type { Paid } from '../platite.ts'
import type { Step } from '../types.ts'

/** Pașii despre apă: „coloană” e aici țeava verticală, nu cablul de la contor. */
const apa = <T extends Step>(s: T): T => ({ ...s, chapter: 'sanitare' })

/** Lecțiile plătite din modulul 7, Curent și apă. */
const lectii: Paid = mods => {
  const { S, src } = from(mods)
  const P = 'electric-plan-pe-camere', C = 'electric-circuite-si-protectii', D = 'electric-de-la-stalp-la-priza', F = 'electric-fotovoltaice-si-baterie'
  const T = 'sanitare-alegerea-tevilor', W = 'sanitare-drumul-apei', G = 'sanitare-scurgere-si-panta', H = 'sanitare-apa-calda-si-ape-uzate'
  const circuite = S(P, 2, 'estimate'), puncte = S(P, 6, 'match'), dus = S(W, 1, 'scenario'), mester = S(T, 9, 'scenario')
  return [
    {
      id: 'electric-prize-si-circuite', title: 'Câte prize și ce circuite?', minutes: 12,
      goal: 'La final știi să faci planul prizelor pe camere, să împarți casa pe circuite și să ceri branșamentul potrivit.',
      steps: [
        { ...circuite, min: 6, pic: 'electric-tablou', question: 'Un circuit e un cablu care pleacă din tablou și are siguranța lui. Câte circuite are de obicei o casă de 100-150 m²?' },
        { type: 'text', title: 'Întâi mobila, apoi prizele', pic: 'electric-mobila', body: [
          'Prizele se pun după mobilă, nu după pereți. Desenezi patul, dulapul, canapeaua, biroul și blatul la dimensiuni reale. Abia apoi vine electricianul să însemne pe perete.',
          'Numeri aparatele care stau mereu în priză și mai lași câteva prize libere, pentru telefon, aspirator sau brad. Wi-Fi-ul trece greu prin beton, deci tragi și cabluri de internet. Tipul obișnuit se numește **Cat 6**.',
          'Baia are reguli separate, pentru că pielea udă conduce mai bine curentul. Acolo, locul prizelor îl stabilește electricianul autorizat.',
        ] },
        { ...puncte, icons: ['plita', 'pat', 'living', 'usa'], why: puncte.why.replace('înseamnă șliț, praf', 'înseamnă șanț în perete, praf') },
        { type: 'facts', title: 'Cât de sus, măsurat de la parchet', pic: 'electric-inaltimi', rows: [
          { label: 'Prize obișnuite', value: 'cam 30 cm', note: 'Mai sus, dacă nu vrei să te apleci.' },
          { label: 'Întrerupătoare', value: '90-110 cm', note: 'E obicei, nu lege. Alegi o singură înălțime în toată casa.' },
          { label: 'Prize peste blat', value: '105-110 cm', note: 'Blatul e pe la 90 cm.' },
          { label: 'Prize lângă pat', value: '60-70 cm', note: 'Puțin deasupra noptierei. Pui aici și un întrerupător, ca să stingi lumina din pat.' },
          { label: 'Televizor pe perete', value: '100-130 cm', note: 'Prizele și cablurile de internet stau ascunse în spatele ecranului.' },
        ] },
        { type: 'choice', pic: 'electric-cota', question: 'Electricianul a măsurat 30 cm, dar priza a ieșit la 20 cm de parchet. Ce s-a întâmplat?', options: [
          { text: 'A măsurat de la beton, înainte de șapă', correct: true, why: 'În casa asta, șapa și parchetul au urcat podeaua cu 10 cm. De aceea înălțimile se măsoară de la pardoseala finită. Cât de groasă va fi afli din proiect, înainte să se însemne pereții.' },
          { text: 'Zidul s-a lăsat după tencuire', correct: false, why: 'Un zid care coboară 10 cm s-ar vedea crăpat peste tot. Aici s-a ridicat podeaua, nu a coborât peretele.' },
          { text: 'Priza a alunecat în perete', correct: false, why: 'Priza se prinde într-o cutie fixată în zid. Poate sta strâmb, dar nu coboară 10 cm.' },
        ] },
        { type: 'text', title: 'De la prize înapoi la tablou', pic: 'electric-impartire', body: [
          'Luminile au circuitele lor, prizele pe ale lor. Plita, cuptorul și mașina de spălat primesc câte unul separat. Cablurile merg prin tuburi până la **doze**, cutiile din perete în care se fixează prizele.',
          'Cablul se alege după curentul pe care îl duce, iar siguranța după cablu. De obicei sunt 1,5 mm² cu 10 A la lumini, 2,5 mm² cu 16 A la prize, 4 mm² cu 25 A la cuptor și 6 mm² cu 32 A la plită.',
          '**Branșamentul** leagă casa de rețea. **Monofazat** înseamnă o singură fază, adică un fir cu tensiune, și de obicei între 5 și 9 kW. **Trifazat** înseamnă trei faze, între care se împarte consumul mare.',
        ] },
        { type: 'choice', pic: 'electric-impreuna', question: 'Siguranța de 16 A sare doar când merg deodată cuptorul și mașina de spălat. Ce a lipsit din plan?', options: [
          { text: 'O priză în plus între ele', correct: false, why: 'Mai multe prize pe același cablu nu aduc mai mult curent. Cablul și siguranța rămân aceleași.' },
          { text: 'Câte un circuit pentru fiecare', correct: true, why: 'Un cuptor de 3.000 W cere cam 13 A, iar o mașină de spălat de 2.000 W cam 9 A. Împreună trec de 16 A. Pe circuite separate, fiecare are cablul și siguranța lui.' },
          { text: 'O siguranță mai mare', correct: false, why: 'Siguranța apără cablul din perete. Una mai mare l-ar lăsa să se încălzească fără să îl oprească nimeni.' },
        ] },
        { ...S(D, 8, 'match'), icons: ['casa', 'plita', 'garaj'] },
        { type: 'order', question: 'Pune în ordine lucrările, de la foaie la priza gata de folosit.', icons: ['proiect', 'rigla', 'teava', 'lupa', 'pensula', 'priza'], items: ['Planul de mobilă și lista aparatelor', 'Înălțimile însemnate pe pereți', 'Tuburi, cabluri și doze', 'Poze cu metrul lângă fiecare perete', 'Tencuială și zugrăveală', 'Prize și întrerupătoare'],
          why: 'Planul spune unde se taie peretele. Pozele se fac cât tuburile se văd: peste ani, ele îți arată unde nu ai voie să găurești. Prizele se montează la urmă, ca să rămână curate.' },
        { ...S(P, 9, 'scenario'), pic: 'electric-tencuiala' },
      ],
      remember: [
        'Planul de prize se face după planul de mobilă.',
        'O casă de 100-150 m² are de obicei 10-15 circuite. Aparatele mari primesc câte unul separat.',
        'Înălțimile se măsoară de la pardoseala finită, iar pereții se fotografiază înainte de tencuială.',
      ],
      sources: [...src(P, 'Schema instalației', 'Normativul I7-2011', 'La ce înălțime', '7,4 kW'), ...src(C, 'Ce secțiune', 'Ce aparate'), ...src(D, 'Branșament')],
    },
    {
      id: 'electric-tevi-in-perete', title: 'Ce țevi pui în perete?', minutes: 12,
      goal: 'La final știi ce țeavă alegi pentru apă, cum o împarți prin casă și ce pantă îi trebuie scurgerii.',
      steps: [
        apa({ ...S(T, 1, 'choice'), pic: 'electric-imbinari' }),
        { type: 'facts', title: 'Patru țevi, patru îmbinări', chapter: 'sanitare', pic: 'electric-materiale', rows: [
          { label: 'PPR', value: 'rigidă, cam 4 lei/m', note: 'Capetele se topesc cu un aparat și se lipesc. E bună la trasee drepte. La cald se lungește puțin.' },
          { label: 'PE-Xa', value: 'flexibilă, cam 7 lei/m', note: 'E un fel de PEX, un plastic întărit. Capătul se lărgește și se strânge cu un inel, numit manșon.' },
          { label: 'Multistrat', value: 'flexibilă, cam 4,5 lei/m', note: 'Plastic cu o foiță de aluminiu, care rămâne cum o îndoi. Se presează cu un clește pe piesa de legătură, numită fiting.' },
          { label: 'Cupru', value: 'metal, cam 28 lei/m', note: 'Rezistă la căldură și la soare. Se lipește cu un aliaj topit sau se presează. Toate prețurile sunt orientative, fără fitinguri.' },
        ] },
        apa({ ...S(T, 4, 'match'), icons: ['teava', 'straturi', 'moale', 'soare'] }),
        { type: 'text', title: 'De la stradă la robinet', chapter: 'sanitare', pic: 'electric-distributie', body: [
          'Apa trece întâi prin **robinetul general**, cel care oprește o inundație. Apoi vin **filtrul**, care prinde nisipul, și **reductorul**, care ține presiunea în jur de 3 bar.',
          '**În serie** înseamnă o singură țeavă, care trece pe la fiecare robinet și are îmbinări ascunse în perete. Din **distribuitor** pleacă spre fiecare robinet câte o țeavă întreagă.',
          'Peste țevi vin tencuiala și **șapa**, stratul de sub pardoseală. Înainte se face **proba de presiune**: umpli țevile, ridici presiunea și urmărești **manometrul**, ceasul care o arată. Dacă scade, undeva curge.',
        ] },
        apa({ ...dus, pic: 'electric-dus', options: dus.options.map(o => ({ ...o, outcome: o.outcome.replace('O baterie termostatică la duș ajută', 'O baterie termostatică, care ține singură temperatura, ajută') })) }),
        apa({ ...S(T, 6, 'choice'), pic: 'electric-sapa', question: 'Baia e la 12 m de distribuitor, iar țeava trece pe sub șapă. Ce alegi?' }),
        { type: 'text', title: 'Pentru apa murdară contează panta', chapter: 'sanitare', pic: 'electric-panta', body: [
          'Scurgerea merge fără pompă. Apa are nevoie de **viteză**, ca să împingă, și de **adâncime**, ca să ridice resturile. Panta mică îi ia viteza. Panta mare îi ia adâncimea.',
          'Țeava de 50 mm, de la lavoar și duș, coboară cam 3,5 cm pe metru. Cea de 110 mm, de la WC, cam 2 cm. Spre ieșire, țeava nu se îngustează niciodată.',
          'WC-ul stă aproape de **coloană**, țeava verticală care adună scurgerile. Lavoarul are țeavă subțire și se mută mai ușor.',
        ] },
        apa({ ...S(G, 8, 'estimate'), pic: 'electric-camin', question: 'Până la căminul din curte, o groapă cu capac, țeava de 110 mm are 6 m. Cu câți centimetri coboară, la o pantă de 2%?' }),
        apa({ ...S(T, 8, 'order'), icons: ['rigla', 'teava', 'contor', 'lupa', 'sapa', 'dus'] }),
        apa({ ...mester, pic: 'electric-mester', options: mester.options.map(o => ({ ...o, text: o.text.replace('la coloane drepte și la vedere', 'la țevile verticale și la vedere') })) }),
      ],
      remember: [
        'Scurgerile apar la îmbinări, deci îngropi cât mai puține.',
        'Pentru o casă obișnuită: multistrat sau PEX din distribuitor, iar PPR la țevile verticale și drepte.',
        'Scurgerea de 110 mm coboară cam 2 cm pe metru, cea de 50 mm cam 3,5 cm.',
      ],
      sources: [...src(T, 'Normativul I9', 'Pexal', 'Țeavă PEX', 'Țeavă cupru'), ...src(W, 'Reductor de presiune', 'Service water'), ...src(G, 'Cum se face')],
    },
    {
      id: 'electric-apa-calda-panouri-baterie', title: 'Apă caldă, panouri și baterie: ce merită?', minutes: 12,
      goal: 'La final știi ce aparat îți face apa caldă, câte panouri îți ajung și când are rost o baterie.',
      steps: [
        apa({ ...S(H, 1, 'estimate'), max: 26, pic: 'electric-instant' }),
        { type: 'text', title: 'Păstrezi apa caldă sau o faci pe loc', chapter: 'sanitare', pic: 'electric-boiler', body: [
          '**Boilerul** încălzește încet și păstrează apa. Îi ajung 2-3 kW. **Instantul** încălzește doar cât curge, dar cere putere mare, de la gaz sau de la un branșament electric puternic.',
          '**Boilerul termodinamic** are deasupra o mică pompă de căldură, care ia căldură din aer. La 4 persoane consumă cam 800 kWh pe an, față de 2.400 la unul clasic. Sunt estimări. Un **kWh** e energia unui aparat de 1.000 W care merge o oră.',
          'Între aparat și robinet stă apă răcită. Pe 15 m de țeavă sunt cam 3 litri, pe care îi arunci de fiecare dată. De aceea baia stă aproape de boiler. Temperatura din el o reglează instalatorul.',
        ] },
        { type: 'match', chapter: 'sanitare', question: 'Ce aparat de apă caldă se potrivește fiecărei case?', icons: ['foc', 'dus', 'calendar'], pairs: [
          { left: 'Casă cu gaz', right: 'Centrală, apă caldă pe loc' },
          { left: '4 persoane, fără gaz', right: 'Boiler termodinamic' },
          { left: 'Casă de vacanță', right: 'Boiler electric simplu' },
        ], why: 'Gazul are destulă putere ca să încălzească apa pe loc. Fără gaz, 4 persoane folosesc apă caldă zilnic, deci contează consumul mic. În casa de vacanță boilerul merge rar, așa că un aparat mai scump nu își scoate banii.' },
        { type: 'text', title: 'Ce faci cu soarele de la prânz', pic: 'electric-panouri', body: [
          'Panourile produc curent continuu. **Invertorul** îl transformă în curent ca cel din priză. Puterea lor în plin soare se scrie în **kWp**. Un sistem de 5 kWp ocupă cam 25 m² de acoperiș.',
          'Casa folosește prima curentul produs. Ce rămâne se numește **surplus** și pleacă în rețea sau într-o baterie. Cine dă curent în rețea e **prosumator**.',
          'În fiecare lună se compară ce ai dat cu ce ai luat. Asta e **compensarea**. Prețul nu e același: ce dai se plătește doar ca energie, iar ce iei costă cu tot cu tarife și taxe.',
        ] },
        { ...S(F, 1, 'estimate'), max: 14000, pic: 'electric-productie' },
        { ...S(F, 4, 'choice'), pic: 'electric-iunie' },
        { type: 'facts', title: 'Bateria, în cifre', pic: 'electric-baterie', rows: [
          { label: '5 kW fără baterie', value: '17.000-27.000 lei', note: 'Prețuri obișnuite în 2026, cu montaj.' },
          { label: 'Cu baterie de 10 kWh', value: '28.000-55.000 lei', note: 'Diferența mare vine din marcă.' },
          { label: 'Ce îți aduce bateria', value: 'cam 1.000-1.400 lei pe an', note: 'Estimare, pentru curentul mutat de la prânz spre seară. Banii se întorc greu.' },
          { label: 'Când pică rețeaua', value: 'fără baterie, stai pe întuneric', note: 'Se opresc și panourile. Îți trebuie baterie și un invertor hibrid, adică unul care lucrează cu ea și are ieșire de rezervă.' },
          { label: 'Regulile de acum', value: 'până la 31 decembrie 2030', note: 'Bateria nu e obligatorie. După 2030 surplusul se poate vinde la prețul bursei, deci refaci calculul.' },
        ] },
        { ...S(F, 6, 'match'), icons: ['general', 'retea', 'apus', 'ploaie'] },
        { ...S(F, 8, 'order'), icons: ['straturi', 'bec', 'soare', 'masina', 'general'] },
        { ...S(F, 9, 'scenario'), pic: 'electric-oferta' },
      ],
      remember: [
        'Cu gaz faci apa caldă pe loc. Fără gaz, la 4 persoane, alegi boilerul termodinamic.',
        '1 kWp produce cam 1.200 kWh pe an. Alegi panourile după consumul tău.',
        'Bateria are rost la pene dese de curent. Altfel lași doar loc pentru ea.',
      ],
      sources: [...src(H, 'Planificarea', 'Boiler cu pompă', 'Normativul I9'), ...src(F, 'Prosumatori', 'Ghidul prosumatorului', 'Cât produce', 'Sistem fotovoltaic')],
    },
  ]
}
export default lectii
