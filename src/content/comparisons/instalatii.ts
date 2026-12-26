import type { Comparison } from '../types.ts'

export default [
  {
    id: 'gaz-sau-pompa-de-caldura', question: 'Centrală pe gaz sau pompă de căldură?', module: 'incalzire',
    short: 'La casă nouă izolată, pompă aer-apă cu pardoseală. La casă veche cu gaz în stradă, izolează întâi și rămâi la condensație până scad pierderile.',
    criteria: ['Investiție', 'Cost pe an', 'Confort și răcire', 'Pregătită pentru regulile viitoare', 'Potrivită la casă veche'],
    options: [
      { name: 'Centrală pe gaz în condensație', materialId: 'centrala-gaz-condensatie', texture: 'metal', scores: [4, 4, 3, 1, 4], pros: ['De 2-3 ori mai ieftină la montaj', 'Dă ușor apă la 60 °C pentru radiatoare vechi'], cons: ['Expusă la prețul gazului și la costul de carbon', 'Nu răcește'], pickIf: 'Ai deja gaz, radiatoare și buget sub 25.000 lei.' },
      { name: 'Pompă de căldură aer-apă', materialId: 'pompa-caldura-aer-apa', texture: 'metal', scores: [2, 4, 5, 5, 2], pros: ['Încălzește și poate răci', 'Costul scade mult cu panouri sau cu un contract bun de curent'], cons: ['Investiție mare', 'Pierde eficiență cu apă fierbinte'], pickIf: 'Construiești nou sau ai casa izolată și apa de încălzire poate sta sub 50 °C.' },
    ],
  },
  {
    id: 'pardoseala-sau-radiatoare', question: 'Încălzire în pardoseală sau radiatoare?', module: 'incalzire',
    short: 'Pardoseală la casă nouă. Radiatoare mari la renovarea în care nu te atingi de șapă.',
    start: ['Eficiența sursei', 'Confort'], criteria: ['Investiție', 'Eficiența sursei', 'Confort', 'Viteză de reacție', 'Ușor de reparat'],
    options: [
      { name: 'Încălzire în pardoseală', materialId: 'incalzire-pardoseala', texture: 'screed', scores: [3, 5, 5, 1, 1], pros: ['Apă la 35 °C', 'Pereți liberi pentru mobilă'], cons: ['Reacționează lent', 'Cere înălțime și șapă'], pickIf: 'Torni oricum șapa și locuiești permanent în casă.' },
      { name: 'Radiatoare de oțel', materialId: 'radiator-otel', texture: 'metal', scores: [5, 3, 3, 4, 5], pros: ['Ieftine și ușor de schimbat', 'Căldură rapidă'], cons: ['Cer apă mai caldă', 'Ocupă pereți'], pickIf: 'Renovezi fără să spargi podeaua.' },
      { name: 'Radiatoare de aluminiu', materialId: 'radiator-aluminiu', texture: 'metal', scores: [3, 3, 3, 5, 5], pros: ['Reacție foarte rapidă', 'Se extind cu elemenți'], cons: ['Mai scumpe pe watt', 'Sensibile la chimia apei'], pickIf: 'Vrei camere încălzite doar câteva ore pe zi.' },
    ],
  },
  {
    id: 'ppr-pex-sau-multistrat', question: 'PPR, PEX sau multistrat?', module: 'sanitare',
    short: 'Multistrat din distribuitor, fără îmbinări îngropate. PPR rămâne bun la coloane drepte, PEX e alegerea obișnuită la pardoseală.',
    criteria: ['Preț total', 'Puține îmbinări ascunse', 'Stabilitate la cald', 'Ușor de montat corect', 'Meseriași disponibili'],
    options: [
      { name: 'PPR', materialId: 'teava-ppr', texture: 'pvc', scores: [5, 1, 2, 3, 5], pros: ['Cea mai ieftină soluție', 'Îmbinare topită, fără garnituri'], cons: ['Multe coturi lipite', 'Se dilată vizibil la cald'], pickIf: 'Ai trasee drepte, accesibile, și un meșter bun la lipit.' },
      { name: 'PEX (PE-Xa)', materialId: 'teava-pex', texture: 'pvc', scores: [4, 5, 3, 4, 3], pros: ['Trasee întregi, fără îmbinări', 'Foarte flexibilă'], cons: ['Nu își ține forma', 'Cere scule dedicate'], pickIf: 'Faci pardoseală sau tragi țevi prin tub de protecție.' },
      { name: 'Multistrat', materialId: 'teava-multistrat', texture: 'metal', scores: [3, 5, 5, 4, 4], pros: ['Se îndoaie și rămâne în formă', 'Aceeași țeavă la apă și radiatoare'], cons: ['Fitinguri scumpe', 'Clește potrivit obligatoriu'], pickIf: 'Vrei o singură soluție pentru toată casa.' },
    ],
  },
  {
    id: 'boiler-instant-sau-termodinamic', question: 'Boiler, instant sau termodinamic?', module: 'sanitare',
    short: 'Fără gaz și cu 3-5 persoane, termodinamic. Cu centrală pe gaz, instantul ei ajunge pentru o baie. Boilerul simplu e pentru buget mic sau folosire rară.',
    start: ['Cost pe an', 'Două dușuri deodată'], criteria: ['Investiție', 'Cost pe an', 'Două dușuri deodată', 'Putere electrică mică', 'Spațiu ocupat puțin'],
    options: [
      { name: 'Boiler electric clasic', texture: 'water', scores: [5, 1, 4, 4, 2], pros: ['Ieftin și simplu', 'Merge pe un circuit propriu, monofazat'], cons: ['Consumă cel mai mult', 'Se golește și aștepți'], pickIf: 'Ai o casă de vacanță sau buget de sub 2.500 lei.' },
      { name: 'Instant, din centrala pe gaz', materialId: 'centrala-gaz-condensatie', texture: 'metal', scores: [4, 4, 2, 5, 5], pros: ['Nu se golește niciodată', 'Nu ocupă loc'], cons: ['Debitul se împarte la două dușuri', 'Pornește la fiecare robinet'], pickIf: 'Ai deja centrală pe gaz și o singură baie.' },
      { name: 'Boiler termodinamic', materialId: 'boiler-termodinamic', texture: 'metal', scores: [2, 5, 4, 5, 1], pros: ['Cam o treime din curent', 'Se încarcă ziua, din panouri'], cons: ['Se aude', 'Răcește camera în care stă'], pickIf: 'Nu ai gaz și ai o cameră tehnică.' },
    ],
  },
  {
    id: 'monofazat-sau-trifazat', question: 'Branșament monofazat sau trifazat?', module: 'electric',
    short: 'La casă nouă, trifazat. Racordarea costă de obicei cu o mie-două de lei mai mult, iar trecerea ulterioară poate ajunge la 3.000-9.500 lei.',
    criteria: ['Cost la început', 'Putere disponibilă', 'Pregătit pentru mașină și pompă', 'Simplitatea tabloului'],
    options: [
      { name: 'Monofazat, 230 V', texture: 'copper', scores: [5, 2, 2, 5], pros: ['Tablou mai mic și mai ieftin', 'Ajunge pentru o casă cu gaz'], cons: ['De obicei 5-9 kW aprobați, rar peste 11', 'Plita și stația auto încarcă aceeași fază'], pickIf: 'Ai casă mică, pe gaz, sau casă de vacanță.' },
      { name: 'Trifazat, 400 V', texture: 'copper', scores: [3, 5, 5, 3], pros: ['Împarte consumul pe trei faze', 'Permite stație auto de 11 kW'], cons: ['Tablou mai mare', 'Fazele trebuie echilibrate de electrician'], pickIf: 'Construiești nou sau vrei pompă, panouri ori mașină electrică.' },
    ],
  },
  {
    id: 'fotovoltaice-cu-sau-fara-baterie', question: 'Panouri fotovoltaice cu sau fără baterie?', module: 'electric',
    short: 'Fără baterie, dar cu invertor pregătit pentru ea. La o rețea stabilă, 10 kWh de baterie aduc cam 1.000-1.400 lei pe an, deci se amortizează greu.',
    criteria: ['Investiție', 'Amortizare acum', 'Curent la pană', 'Pregătit pentru după 2030', 'Simplitate'],
    options: [
      { name: 'Fără baterie', materialId: 'panouri-fotovoltaice', texture: 'glass', scores: [4, 5, 1, 3, 5], pros: ['Cea mai scurtă amortizare', 'Mai puține piese care se pot strica'], cons: ['Se oprește când pică rețeaua', 'Depinde de regulile pentru prosumatori'], pickIf: 'Ai rețea stabilă și vrei factură mică repede.' },
      { name: 'Cu baterie de 10 kWh', materialId: 'baterie-stocare', texture: 'metal', scores: [2, 2, 5, 5, 2], pros: ['Lumină, frigider și pompă la pană', 'Mai mult consum din producția proprie'], cons: ['Adaugă 10.000-30.000 lei', 'Se înlocuiește mai repede decât panourile'], pickIf: 'Ai pene dese sau lucrezi de acasă și nu poți rămâne fără curent.' },
    ],
  },
  {
    id: 'ferestre-sau-recuperare', question: 'Aerisești pe geam sau pui recuperare?', module: 'incalzire',
    short: 'Într-o casă nouă și etanșă, ventilație cu recuperare sau măcar tubulatura pusă la roșu. Ferestrele ajung doar dacă aerisești cu disciplină, de mai multe ori pe zi.',
    criteria: ['Investiție', 'Aer bun noaptea', 'Căldură păstrată', 'Fără mucegai', 'Efort zilnic mic'],
    options: [
      { name: 'Ferestre deschise', texture: 'glass', scores: [5, 1, 1, 2, 1], pros: ['Nu costă nimic la montaj', 'Bune la mijloc de sezon'], cons: ['Pierzi căldura și filtrarea', 'Depinde de tine, la fiecare câteva ore'], pickIf: 'Casa e veche, cu infiltrații, sau stai mult acasă și aerisești des.' },
      { name: 'Ventilație centralizată cu recuperare', materialId: 'ventilatie-recuperare', texture: 'air', scores: [2, 5, 5, 5, 5], pros: ['Aer proaspăt constant', 'Păstrează cea mai mare parte din căldură'], cons: ['Orientativ 10.000-30.000 lei', 'Filtre și tubulatură'], pickIf: 'Construiești etanș și tavanele nu sunt încă închise.' },
      { name: 'Aparate descentralizate, prin perete', texture: 'air', scores: [4, 4, 4, 4, 4], pros: ['Fără tubulatură', 'Le pui doar unde ai nevoie'], cons: ['Se aud în dormitor', 'Câte o gaură în fațadă pentru fiecare'], pickIf: 'Casa e finisată și ai probleme în una sau două camere.' },
    ],
  },
] satisfies Comparison[]
