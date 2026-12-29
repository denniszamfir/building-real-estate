import { from } from '../gratuite.ts'
import type { Paid } from '../platite.ts'

/** Lecțiile plătite din modulul 8, Încălzire și aer. Costurile pe an sunt cele din laborator: 130 m², încălzire și întreținere. */
const lectii: Paid = mods => {
  const { S, src } = from(mods)
  const C = 'incalzire-surse-de-caldura', R = 'incalzire-reguli-si-alegere', D = 'incalzire-distributie', V = 'incalzire-ventilatie-si-racire'
  const muta = S(C, 1, 'choice'), efort = S(C, 4, 'match'), bani = S(C, 5, 'facts'), ue = S(R, 1, 'choice'), pornire = S(R, 6, 'match'), alegere = S(C, 9, 'scenario')
  const ordine = S(D, 8, 'order'), fonta = S(D, 9, 'scenario'), rosu = S(V, 9, 'scenario')
  const note: Record<string, string> = {
    'Aer condiționat multisplit': 'O unitate afară și mai multe în camere. Apa caldă cere o soluție separată.',
    'Peleți': 'Bețișoare de rumeguș presat, pe care centrala și le ia singură dintr-un buncăr.',
    'Pompă aer-apă': 'Cu boiler, rezervorul de apă caldă, și cu vas tampon sau **puffer**, rezervorul în care stă căldura până e nevoie de ea. Unele oferte pornesc de la 25.000 sau trec de 50.000.',
    'Pompă sol-apă': 'Ia căldura din pământ, prin două foraje de circa 100 m. Sursele diferă mult, deci cere ofertă.',
  }
  return [
    {
      id: 'incalzire-gaz-sau-pompa', title: 'Gaz sau pompă: cât plătești pe an?', minutes: 11,
      goal: 'La final știi să calculezi cât costă căldura pe an, cu gaz sau cu pompă, și ce se potrivește casei tale.',
      steps: [
        { ...muta, pic: 'incalzire-muta', options: muta.options.map(o => ({ ...o, why: o.why.replace('iar agentul frigorific e și mai rece', 'iar lichidul din pompă, numit agent frigorific, e și mai rece').replace('cele aer-apă', 'cele care iau căldura din aer') })) },
        { type: 'text', title: 'Cât te costă 1 kWh de căldură', pic: 'incalzire-kwh', body: [
          '**Randamentul** spune cât din energia plătită ajunge căldură. O centrală **în condensație** ia căldură și din aburul gazelor arse și dă cam 0,92 kWh pentru 1 kWh de pe factură. O **pompă aer-apă** ia căldura din aerul de afară și o dă apei din casă. Media ei pe tot sezonul se numește **SCOP**. Aici am luat 3,8, o estimare pentru o casă nouă, cu apă la 35 °C.',
          'Împarți prețul energiei la cifra asta. Gaz: 0,36 lei / 0,92 = 0,39 lei. Pompă: 1,60 lei / 3,8 = 0,42 lei. Sunt prețuri din decembrie 2026, cu TVA. Dacă radiatoarele cer apă la 50 °C, SCOP-ul scade pe la 3,1, tot o estimare, iar căldura pompei ajunge la 0,52 lei.',
        ] },
        { ...S(C, 7, 'estimate'), pic: 'incalzire-preturi', max: 10 },
        { type: 'text', title: 'Cât plătești pe an', body: [
          'O casă nouă de 130 m² cere cam 6.500 kWh de căldură pe an. Cu tot cu întreținere, gazul costă vreo 2.950 lei, iar pompa vreo 3.250. Diferența se poate întoarce: cu un contract de curent la 1,19 lei/kWh, pompa coboară pe la 2.550.',
          'La o casă neizolată plătești de peste patru ori mai mult, orice aparat ai pune. Izolația schimbă factura mai mult decât alegerea dintre gaz și pompă.',
        ], figure: { kind: 'bars', title: 'Încălzire și întreținere, 130 m², fără apă caldă (estimare)', unit: 'lei/an', best: 'low', rows: [
          { label: 'Casă nouă, gaz', value: 2950 }, { label: 'Casă nouă, pompă', value: 3250 },
          { label: 'Casă din 2000-2015, gaz', value: 5500 }, { label: 'Casă din 2000-2015, pompă', value: 7200 },
          { label: 'Casă neizolată, gaz', value: 13100 }, { label: 'Casă neizolată, pompă', value: 17300 },
        ] } },
        S(C, 6, 'lab'),
        { ...bani, pic: 'incalzire-surse', title: 'Cât plătești la început, cu montaj, la 120-150 m²', rows: bani.rows.map(r => note[r.label] ? { ...r, note: note[r.label] } : r) },
        { ...efort, icons: ['calendar', 'camara', 'foc', 'vant'], why: '**Branșamentul** e legătura casei la conducta de gaz din stradă. Verificările la 2 ani sunt două: una la instalația de gaz și una la centrală, fiecare făcută de o firmă autorizată. ' + efort.why },
        { ...ue, pic: 'incalzire-centrala', options: ue.options.map(o => ({ ...o, why: o.why.replace('centrale fosile de sine stătătoare', 'centrale care ard doar gaz, motorină sau cărbune').replace('cazanele fosile de sine stătătoare', 'centralele doar pe combustibil fosil').replace('o dată de demontare la tine acasă.', 'o dată de demontare la tine acasă. Din 2028 e programat și un cost de carbon la gaz, estimat la 5-8 bani pe kWh.') })) },
        { ...pornire, icons: ['casa', 'caramizi', 'teren', 'calendar'] },
        { ...alegere, pic: 'incalzire-alegere', options: alegere.options.map(o => ({ ...o, outcome: o.outcome.replace('atingi mai ușor cei 30% regenerabil', 'atingi mai ușor cei 30% de energie regenerabilă ceruți la casele noi').replace('pentru că regularizarea e lunară', 'pentru că furnizorul scade curentul dat în rețea din cel consumat lună de lună') })) },
      ],
      remember: [
        'Prețul căldurii e prețul energiei împărțit la randament sau la SCOP.',
        'La o casă nouă de 130 m², gazul și pompa costă aproape la fel pe an, cam 3.000 lei. Pompa cere cu vreo 22.000 lei mai mult la început.',
        'La o casă veche izolezi întâi. Abia apoi compari ofertele de gaz și de pompă.',
      ],
      sources: [
        ...src(C, 'Preț curent electric', 'Preț gaze naturale 2026', 'Preț gaze naturale decembrie', 'Cea mai ieftină', 'Fraunhofer ISE', 'Centrală termică pe gaz', 'Ofertă pompă', 'Pompă aer-apă', 'Preț peleți', 'Lemn de foc', 'Branșament', 'ISCIR'),
        { title: 'Centrală electrică Bosch Tronic Heat 3500, 12 kW', url: 'https://www.hornbach.ro/p/centrala-electrica-bosch-tronic-heat-3500-12-kw/10319890/' },
        { title: 'Aer condiționat multisplit: preț pentru 2 și 3 camere, cu montaj', url: 'https://ghidamenajari.ro/instalatii-casa/incalzire-climatizare/aer-conditionat-multisplit-pret-montaj/' },
        ...src(R, 'Comisia Europeană: fără finanțare', 'Comisia Europeană: noul ETS', 'Prețul carbonului', 'Casa nZEB'),
      ],
    },
    {
      id: 'incalzire-pardoseala-radiatoare-aer', title: 'Pardoseală, radiatoare și aer proaspăt', minutes: 11,
      goal: 'La final știi ce alegi între pardoseală și radiatoare, în ce ordine se montează și cum aduci aer proaspăt fără să pierzi căldura.',
      steps: [
        { ...S(D, 1, 'estimate'), pic: 'incalzire-doua-radiatoare', max: 2200 },
        { type: 'text', title: 'Suprafață mare, apă mai rece', pic: 'incalzire-suprafata', body: [
          'Apa pleacă de la sursă **pe tur** și se întoarce **pe retur**. O suprafață mare încălzește camera și cu apă mai rece. Pardoselii îi ajung 35 °C, radiatoarelor mari 50 °C, iar cele vechi și mici cer pe la 70 °C. Cu apă mai rece, pompa consumă mai puțin, iar centrala în condensație recuperează mai multă căldură.',
          'La o casă nouă alegi de obicei pardoseala: 110-280 lei/m² montată, fără șapă și fără sursă. La o renovare, radiatoarele mari te scapă de spart podeaua. Unul de oțel, de 600 x 1000 mm, pornește de la circa 290 lei, plus robineți și montaj.',
        ] },
        { ...fonta, pic: 'incalzire-fonta', situation: fonta.situation.replace('radiatoare de fontă', 'radiatoare de fontă, grele și vechi') },
        { ...S(D, 4, 'choice'), pic: 'incalzire-covor' },
        { type: 'text', title: 'Ce e sub gresie', pic: 'incalzire-straturi', body: [
          'Pe placa de beton stă izolația, plăci de polistiren **EPS** sau **XPS**, ca să nu încălzești pământul. Peste ea vin o folie și țevile, apoi **șapa**, stratul turnat care le acoperă. Lângă pereți se pune **banda perimetrală**, o fâșie de spumă care lasă șapa să se dilate.',
          'Fiecare cameră are circuitul ei, plecat din **distribuitor**, piesa din care se împarte apa. **Proba de presiune** înseamnă că umpli țevile, ridici presiunea și urmărești dacă scade. Dacă scade, ai o scurgere, iar acum încă o poți repara.',
        ] },
        { ...ordine, icons: ['limita', 'straturi', 'teava', 'contor', 'nivel', 'foc'] },
        { ...S(V, 6, 'choice'), pic: 'incalzire-racire' },
        { ...S(V, 1, 'scenario'), pic: 'incalzire-pete' },
        { type: 'text', title: 'Aer proaspăt, fără să arunci căldura', pic: 'incalzire-recuperator', body: [
          'O **ventilație cu recuperare** scoate aerul umed din băi și bucătărie și aduce aer filtrat în dormitoare și living. În aparat, cele două fluxuri trec unul pe lângă altul fără să se amestece, iar cel cald îl încălzește pe cel rece. Producătorii declară 80-95% recuperare.',
          'La 130 m², aerul proaspăt cere vreo 4.000 kWh de căldură pe an, adică 1.600 lei. Cu o recuperare de 80% rămân cam 800 kWh, plus curentul aparatului. Sistemul costă orientativ 10.000-30.000 lei, deci îl iei pentru aer bun, nu ca să scoți banii repede. Tuburile ocupă 7-20 cm în tavan sau în șapă.',
        ] },
        { ...rosu, pic: 'incalzire-rosu', situation: rosu.situation.replace('la stadiul de roșu', 'la roșu, adică are ziduri și acoperiș, dar nu și finisaje') },
      ],
      remember: [
        'Casă nouă: pardoseală cu apă la 35 °C. Renovare: radiatoare mari, la 45-50 °C.',
        'Țevile rămân sub presiune cât se toarnă șapa, iar încălzirea pornește treptat, după uscare.',
        'Tuburile de ventilație se pun la roșu, chiar dacă aparatul vine mai târziu.',
      ],
      sources: [...src(D, 'Radiator Classic', 'Centrala pe gaz', 'Temperatura ideală', 'Uponor Classic', 'Cât costă încălzirea', 'Fraunhofer ISE'), ...src(V, 'Passipedia', 'Ventilație cu recuperare', 'Cât costă o ventilație', 'Cost ventilație', 'Uponor, set senzor')],
    },
  ]
}
export default lectii
