import { from } from '../gratuite.ts'
import type { Paid } from '../platite.ts'
import type { Step } from '../types.ts'

/** Pașii despre culoare, lumină și mobilă își iau termenii din capitolul Design interior. */
const interior = <T extends Step>(s: T): T => ({ ...s, chapter: 'interior' })

/** Lecțiile plătite din modulul 9, Finisaje și interior. */
const lectii: Paid = mods => {
  const { S, src } = from(mods)
  const P = 'finisaje-sapa-si-pardoseala', B = 'finisaje-baie-si-ordine', T = 'finisaje-ce-tencuiala', G = 'finisaje-glet-si-vopsea'
  const C = 'interior-culoare-si-stil', L = 'interior-lumina', M = 'interior-prize-mobila-buget', D = 'interior-spatiu-si-circulatie'
  const furtun = S(P, 7, 'choice'), camere = S(P, 5, 'match'), cm = S(P, 3, 'choice'), parchet = S(P, 8, 'scenario'), baie = S(B, 8, 'scenario')
  const finisaj = S(G, 5, 'match'), verde = S(C, 7, 'scenario'), distante = S(D, 7, 'match'), lampi = S(L, 8, 'scenario'), lumeni = S(L, 4, 'estimate')
  return [
    {
      id: 'finisaje-ce-pardoseala', title: 'Ce pardoseală pui în fiecare cameră?', minutes: 12,
      goal: 'La final știi să alegi pardoseala fiecărei camere, să afli dacă șapa e uscată și să ceri o baie care nu curge.',
      steps: [
        { ...furtun, pic: 'finisaje-furtun', question: 'Ai pe jos plăci de vinil rezistente la apă. Se sparge un furtun, iar apa intră pe la marginea lor. Ce urmează?', options: furtun.options.map(o => ({ ...o, why: o.why.replace('SPC-ul are miez mineral', 'Plăcile astea au miez din praf de piatră') })) },
        { type: 'text', title: 'Cinci pardoseli, cinci caractere', pic: 'finisaje-pardoseli', body: [
          '**Gresia porțelanată** nu se teme de apă, dar e rece la picior. O pui în baie, în hol, în bucătărie și în camera tehnică.',
          '**Parchetul masiv** e lemn pe toată grosimea. Se șlefuiește de multe ori, dar se umflă și se strânge cu umezeala. **Triplustratificatul** are lemn bun deasupra și straturi încrucișate dedesubt, deci se mișcă mai puțin. Merg în living și în dormitoare.',
          '**Laminatul** e o fotografie de lemn pe o placă din fibre. E ieftin, dar apa îl umflă. **SPC-ul** e vinil cu miez din praf de piatră. Rezistă la apă și se montează repede.',
        ] },
        { ...camere, icons: ['baie', 'living', 'cheie', 'casa'], pairs: camere.pairs.map(p => ({ ...p, left: p.left.replace('Renovare de casă interbelică', 'Casă veche, cu parchet de stejar') })), why: 'Bucătăria și camera tehnică merg ca baia, iar dormitoarele ca livingul. ' + camere.why },
        { type: 'text', title: 'Ce se întâmplă sub pardoseală', pic: 'finisaje-sapa', body: [
          '**Șapa** e mortarul de 5-7 cm turnat peste izolație și țevi. Cea cu ciment rezistă la apă. Cea cu **anhidrit**, un fel de ipsos, curge singură și iese foarte plană, dar nu e pentru băi.',
          'Dacă încălzești prin podea, pardoseala trebuie să lase căldura să treacă. Piedica pe care o pune se numește **rezistență termică**. Folia de dedesubt se adună și ea, iar împreună rămân sub 0,15 m²K/W.',
          'Lemnul se mișcă tot anul. Îl ții cam 48 de ore în cameră, în pachete închise, iar la perete lași un **rost**, un spațiu liber de 10-15 mm. Îl ascunde plinta.',
        ] },
        { ...cm, pic: 'finisaje-umiditate', options: cm.options.map(o => o.correct ? { ...o, text: 'Măsori umiditatea unei bucăți scoase din adâncime', why: o.why.replace('Se sparge o bucată, se cântărește și se pune', 'Se numește testul CM. Se sparge o bucată, se cântărește și se pune') } : o) },
        { ...S(B, 7, 'choice'), pic: 'finisaje-aerisire' },
        { type: 'text', title: 'În baie, apa se oprește sub plăci', pic: 'finisaje-baie', body: [
          'Rosturile dintre plăci lasă apa să treacă încet. O oprește **hidroizolația**, o pastă dată în două straturi sub gresie. În colțuri și în jurul țevilor primește o **bandă elastică**, pentru că acolo se mișcă două suprafețe.',
          'Pe jos acoperi tot și urci cel puțin 15-20 cm pe pereți. În duș urci cam 20 cm peste capul de duș. Șapa coboară spre scurgere cu 1,5-2 cm la fiecare metru.',
          '**Chitul** umple rosturile dintre plăci. Cel **epoxidic**, pe bază de rășină, nu lasă apa să treacă, dar nici el nu ține loc de hidroizolație.',
        ] },
        { ...S(B, 3, 'order'), icons: ['teava', 'sapa', 'scut', 'baie', 'spuma', 'dus'] },
        { ...baie, pic: 'finisaje-infiltratie' },
        { ...parchet, pic: 'finisaje-echipa', options: parchet.options.map(o => ({ ...o, text: o.text.replace('Pornesc protocolul de încălzire a șapei, măsor CM și reprogramez', 'Încălzesc șapa treptat, îi măsor umiditatea și reprogramez echipa'), outcome: o.outcome.replace('nu ai protocol de încălzire', 'nu ai protocol, adică foaia cu temperaturile șapei pe zile') })) },
      ],
      remember: [
        'Gresie unde e apă, lemn unde stai, SPC sau laminat bun unde contează prețul.',
        'Șapa e uscată când o spune măsurătoarea din adâncime, nu culoarea ei.',
        'În baie, apa o oprește pelicula de sub plăci. O fotografiezi înainte să fie acoperită.',
      ],
      sources: [...src(P, 'Adeplast', 'Ceresit CN 68', 'Uponor', 'Quick-Step', 'Haro', 'Egger'), ...src(B, 'Ceresit CL 51', 'Hornbach: hidroizolația', 'Ceresit: hidroizolații', 'Mapei')],
    },
    {
      id: 'finisaje-tencuiala-vopsea-culori', title: 'Ce tencuială, ce vopsea și ce culori alegi?', minutes: 12,
      goal: 'La final știi ce tencuială și ce vopsea se potrivesc cu fiecare perete și cum alegi culori pe care să nu le regreți.',
      steps: [
        { ...S(T, 5, 'estimate'), pic: 'finisaje-uscare-var', question: 'O tencuială de var are 15 mm grosime. Cam câte zile o lași să se usuce înainte să dai cu altceva peste ea?' },
        { type: 'text', title: 'Patru tencuieli', pic: 'finisaje-tencuieli', body: [
          '**Tencuiala** e stratul gros care face peretele drept. Peste ea vine **gletul**, pasta fină care îl netezește. Între straturi dai cu **amorsă**, un lichid care leagă praful.',
          '**Ipsosul** se întărește repede și iese neted, dar apa îl înmoaie. **Ciment-varul** rezistă la umezeală și lovituri, dar iese aspru. **Varul** e mai moale și lasă vaporii să iasă din zidurile vechi. **Lutul** ia și dă umezeală aerului, dar se zgârie ușor.',
          'Materialul pentru 1,5 cm costă cam 24 lei/mp la ipsos, 28 la ciment-var, 45 la var și 80 la lut. Sunt estimări, fără manoperă.',
        ] },
        { ...S(T, 6, 'choice'), pic: 'finisaje-perete-baie' },
        { ...S(T, 8, 'scenario'), pic: 'finisaje-casa-veche' },
        { type: 'text', title: 'Trei vopsele', pic: 'finisaje-vopsele', body: [
          '**Lavabila** face o peliculă pe perete. E ieftină și are mii de culori. **Silicatica** se leagă de tencuiala de var sau de ciment și lasă vaporii să treacă. **Varul** e cel mai ieftin, dar se șterge pe haine. Peste o lavabilă veche, ultimele două nu țin.',
          'Pe găleată scrie câți metri pătrați acoperă un litru, cât de ușor trec vaporii și clasa la **frecare umedă**, adică la spălat. Clasele merg de la 1 la 5.',
          'Vopseaua se potrivește cu stratul de sub ea. O fisură fină, care nu mai crește, o ascunzi cu un **tapet pe suport din fibre**, nu cu vopsea.',
        ] },
        { ...S(G, 4, 'choice'), pic: 'finisaje-hol' },
        { ...finisaj, icons: ['sus', 'caramizi', 'randuri', 'moale'], pairs: finisaj.pairs.map(p => ({ ...p, left: p.left.replace('Perete accent, ușor crăpat', 'Perete cu fisuri fine') })) },
        interior({ type: 'text', title: 'Culoarea, în trei părți', pic: 'finisaje-culori', body: [
          'Regula se numește **60-30-10**. Cam 60% din cameră e fundalul: pereții și pardoseala. Cam 30% e sprijinul: lemnul, canapeaua, perdelele. Restul de 10% e **accentul**: perne, o lampă, un tablou.',
          'Lumina schimbă vopseaua. Spre nord e rece, iar un alb pur pare albăstrui, deci alegi un alb cald. Încearcă nuanța pe o placă de vreo 50 × 50 cm și mut-o prin cameră, ziua și seara.',
          'Repetă puține materiale: un lemn, o piatră sau o ceramică și un metal. De la trei la cinci ajung pentru o cameră.',
        ] }),
        interior({ ...S(C, 9, 'order'), icons: ['sapa', 'camara', 'living', 'pensula', 'veioza'] }),
        interior({ ...verde, pic: 'finisaje-verde', options: verde.options.map(o => ({ ...o, text: o.text.replace('Pe toate fronturile bucătăriei, făcute la comandă', 'Pe toate ușile dulapurilor din bucătărie, făcute la comandă') })) }),
      ],
      remember: [
        'Ipsos în camerele uscate, ciment-var unde e apă, var la zidurile vechi.',
        'Lavabila o compari după clasa la frecare umedă. Clasa 1 e cea mai rezistentă.',
        'Întâi alegi ce e scump și are puține variante. Vopseaua se potrivește la urmă.',
      ],
      sources: [...src(T, 'Fișă tehnică Knauf', 'OAR', 'Baumit', 'Homebuilding', 'Festool'), ...src(G, 'Hornbach: vopsea lavabilă', 'Baumit KlimaColor', 'Hornbach: vopsea de interior'), ...src(C, 'Frida Ramstedt', 'Homes & Gardens', 'Bob Vila')],
    },
    {
      id: 'finisaje-lumina-prize-mobila', title: 'Unde pui mobila, lumina și prizele?', minutes: 13,
      goal: 'La final știi cât loc lași în jurul mobilei, câtă lumină pui în fiecare loc și ce îi dai electricianului înainte să înceapă.',
      steps: [
        { ...S(D, 1, 'estimate'), max: 200, pic: 'finisaje-scaun' },
        { type: 'text', title: 'Întâi drumul, apoi mobila', pic: 'finisaje-treceri', body: [
          'Desenezi întâi pe unde mergi: de la ușă la fereastră, la canapea, la pat. Mobila intră în ce rămâne. Un drum folosit des are 80-90 cm. Unul rar poate avea 60 cm.',
          'Lângă pat lași cam 70 cm, iar în fața dulapului 90. Măsuța stă la vreo 40 cm de canapea, ca să ajungi la cană. Între două rânduri de dulapuri de bucătărie lași 120 cm. În fața vasului de toaletă, cel puțin 60.',
          'Înainte să cumperi, lipește conturul mobilei pe podea cu bandă de hârtie și mergi pe lângă el două zile.',
        ] },
        S(D, 4, 'lab'),
        { ...distante, icons: ['camara', 'plita', 'wc', 'living'], pairs: distante.pairs.map(p => ({ ...p, right: p.right.replace('între fronturi', 'între dulapuri') })) },
        { type: 'text', title: 'Lumina, după ce faci acolo', pic: 'finisaje-blat', body: [
          '**Lumina generală** îți arată camera. **Lumina de lucru** cade pe blat, pe carte sau pe oglindă. **Lumina de accent** scoate în față un raft sau un perete. Fiecare fel are întrerupătorul lui.',
          '**Lumenii** spun câtă lumină dă becul. **Lucșii** spun câtă ajunge pe o suprafață: un lux e un lumen pe un metru pătrat. În living ajung cam 150 de lucși, pe blat vrei cam 500.',
          '**Kelvinii** spun culoarea: 2.700 K e caldă, 4.000 K e neutră, peste 5.000 K e rece. **CRI** spune cât de corect se văd culorile, din 100. La blat și la oglindă cauți peste 90.',
        ] },
        { ...lumeni, pic: 'finisaje-lumeni', question: lumeni.question.replace('însumează toate corpurile', 'dau împreună toate lămpile') },
        { ...S(L, 6, 'choice'), pic: 'finisaje-doua-lumini' },
        { type: 'text', title: 'Mobila hotărăște prizele și lămpile', pic: 'finisaje-prize', body: [
          'În bucătărie, prizele de lucru stau la 105-110 cm, adică la 15-20 cm peste blat. Pui cam una dublă la fiecare 1,5 m, departe de chiuvetă și de plită. Priza hotei stă ascunsă în dulap, pe la 180-200 cm.',
          '**Aplica** e lampa prinsă pe perete, de exemplu lângă pat. **Pendulul** atârnă din tavan, cam la 50-75 cm peste masă. Banda de sub dulapuri are nevoie de cablul ei. Toate se hotărăsc înainte de tencuială.',
          'Tu alegi locurile. Circuitele și siguranțele le stabilește electricianul autorizat **ANRE**, autoritatea care dă dreptul de a lucra la curent.',
        ] },
        { ...S(M, 4, 'choice'), pic: 'finisaje-masina-vase' },
        { ...lampi, pic: 'finisaje-puncte' },
      ].map(s => interior(s as Step)),
      remember: [
        'Drumul principal are 80-90 cm. Mobila intră în ce rămâne.',
        'Întâi lumina de lucru, apoi cea generală și cea de accent, pe întrerupătoare separate.',
        'Electricianul primește planul cu mobila înainte să taie primul perete.',
      ],
      sources: [...src(D, 'NKBA', 'Frida Ramstedt', 'Kera', 'No Boring', 'John Lewis', 'Homes & Gardens'), ...src(L, 'Ledkia', 'Super Bright', 'Penn State', 'Waveform'), ...src(M, 'Inestoria: înălțimea', 'Simcointl', 'Romstal')],
    },
  ]
}
export default lectii
