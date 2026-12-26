import type { Module } from '../types.ts'

const m: Module = {
  id: 'proiect',
  title: 'Proiectul casei',
  summary: 'Înveți să citești și să desenezi un plan, să așezi camerele după soare și după viața de zi cu zi, să alegi un program de desen și să schițezi prima ta casă, cu tot cu scară.',
  layer: 'pereti',
  lessons: [
    {
      id: 'proiect-citesti-un-plan',
      title: 'Cum citești un plan de casă?',
      minutes: 11,
      goal: 'La final știi să citești scara, cotele, secțiunea și simbolurile și să prinzi o greșeală înainte să ajungă în beton.',
      steps: [
        {
          type: 'estimate',
          question: 'Pe un plan la scara 1:50, peretele livingului măsoară 7 cm cu rigla. Cât are în realitate?',
          min: 50, max: 800, step: 10, unit: 'cm', answer: 350, tolerance: 10,
          why: 'Scara 1:50 înseamnă că 1 cm pe hârtie reprezintă 50 cm în realitate. 7 × 50 = 350 cm, adică 3,5 m. La 1:100, aceiași 7 cm ar însemna 7 m.',
        },
        {
          type: 'text',
          title: 'Planul e casa tăiată cu un cuțit',
          body: [
            'Imaginează-ți că tai casa orizontal, pe la mijlocul ferestrelor, dai jos partea de sus și privești de deasupra. Acesta e **planul**. Ce a fost tăiat (pereții) se desenează gros. Ce se vede mai jos (blatul, patul, treptele) se desenează subțire.',
            'De aceea fereastra apare ca o întrerupere cu linii fine în perete, iar o grindă de deasupra se arată punctat: există, dar e peste nivelul tăieturii.',
          ],
          figure: { kind: 'bars', title: 'Cât ocupă pe hârtie un perete de 5 m', unit: 'cm', best: 'none', rows: [
            { label: 'Scara 1:20, detaliu', value: 25 }, { label: 'Scara 1:50, plan de lucru', value: 10 }, { label: 'Scara 1:100, plan de ansamblu', value: 5 }, { label: 'Scara 1:500, plan de situație', value: 1 },
          ] },
        },
        {
          type: 'match',
          question: 'Ce desen deschizi pentru fiecare întrebare?',
          pairs: [
            { left: 'Cât de lat e holul?', right: 'Plan' },
            { left: 'Cât de înalt e tavanul?', right: 'Secțiune' },
            { left: 'Ce culoare are tencuiala?', right: 'Fațadă' },
            { left: 'Cât e până la gard?', right: 'Plan de situație' },
          ],
          why: 'Planul arată lungimi și lățimi, secțiunea arată înălțimi, fațada arată exteriorul, iar planul de situație arată casa pe lot. Niciun desen nu le spune pe toate.',
        },
        {
          type: 'text',
          title: 'Secțiunea: tortul tăiat vertical',
          body: [
            '**Secțiunea** taie casa de sus în jos. Aici vezi grosimea planșeului, înălțimea camerelor, panta acoperișului și adâncimea fundației. Înălțimile se notează față de **±0,00**, care e de obicei pardoseala finită a parterului.',
            'O cotă de -0,45 lângă trotuar înseamnă că terenul e cu 45 cm mai jos decât pardoseala ta. Adică vreo trei trepte la intrare, dar și distanță sănătoasă față de apă și zăpadă.',
          ],
          figure: { kind: 'layers', direction: 'vertical', from: 'Pardoseala etajului', to: 'Tavanul parterului', layers: [
            { name: 'Parchet și strat suport', mm: 15, texture: 'parquet' },
            { name: 'Șapă cu încălzire', mm: 65, texture: 'screed', note: 'Aici stau țevile de încălzire.' },
            { name: 'Izolație acustică și termică', mm: 50, texture: 'eps' },
            { name: 'Placă de beton armat', mm: 150, texture: 'reinforced', note: 'Grosimea o calculează structuristul.' },
            { name: 'Tencuială', mm: 15, texture: 'plaster' },
          ] },
        },
        {
          type: 'choice',
          question: 'Pe plan, o cameră are cota 3,60 m între pereții de zidărie. Vrei un dulap fix pe toată lungimea. Ce măsură dai atelierului?',
          options: [
            { text: '3,60 m, că așa scrie în proiect.', correct: false, why: 'Cota e adesea la zidăria brută. După tencuială pierzi câte 1-2 cm pe fiecare parte, iar dulapul nu mai intră.' },
            { text: '3,55 m, scăzând din cap tencuiala.', correct: false, why: 'Te apropii, dar pereții pot fi strâmbi. Mobilierul fix nu se comandă după o presupunere.' },
            { text: '3,70 m, ca să fie loc de ajustare.', correct: false, why: 'Un corp prea lung nu se ajustează pe loc fără să strici canturile și fronturile.' },
            { text: 'Măsura luată pe loc, după tencuieli, în mai multe puncte.', correct: true, why: 'Cota din proiect îți spune dacă ideea încape. Comanda se dă după măsurători la final, sus, la mijloc și jos.' },
          ],
        },
        {
          type: 'facts',
          title: 'Simboluri pe care le întâlnești mereu',
          rows: [
            { label: 'Arc de cerc la ușă', value: 'Direcția în care se deschide', note: 'Verifici să nu lovească altă ușă, un întrerupător sau dulapul.' },
            { label: 'Săgeată pe scară', value: 'Sensul de urcare', note: 'Linia frântă arată unde a fost tăiată scara.' },
            { label: 'Linie punctată', value: 'Ceva aflat deasupra', note: 'Grindă, streașină, gol în planșeu, corpuri suspendate.' },
            { label: 'Triunghi cu număr', value: 'Cotă de nivel', note: 'Înălțimea față de ±0,00, în metri.' },
            { label: 'Săgeată cu N', value: 'Nordul', note: 'Fără ea nu poți judeca lumina din nicio cameră.' },
            { label: 'Două săgeți cu litere, A-A', value: 'Locul secțiunii', note: 'Îți spune pe unde a fost tăiată casa și în ce parte privești.' },
          ],
        },
        {
          type: 'scenario',
          situation: 'Primești planul parterului. Ușa băii se deschide spre interior și mătură exact locul din fața vasului de toaletă. Restul arată foarte bine.',
          question: 'Ce scrii arhitectului?',
          options: [
            { text: 'Nimic, se rezolvă pe șantier.', result: 'gresit', outcome: 'Pe șantier se mută greu o ușă dintr-un perete zidit, cu buiandrug și țevi lângă ea. Pe hârtie durează cinci minute.' },
            { text: '„Baia e prea mică, o vreau cu un metru mai mare.”', result: 'merge', outcome: 'S-ar rezolva, dar plătești un metru în plus și îl iei din altă cameră. Problema e la ușă, nu la suprafață.' },
            { text: '„Se poate deschide ușa spre hol sau să fie glisantă?”', result: 'bun', outcome: 'Eliberezi baia fără un centimetru în plus. O ușă spre exterior e utilă și dacă cineva cade în spatele ei. Verifici doar să nu blocheze holul.' },
          ],
        },
        {
          type: 'order',
          question: 'În ce ordine citești un proiect pe care îl vezi prima oară?',
          items: ['Scara desenului și nordul', 'Intrarea și traseul prin casă', 'Mărimea camerelor și ușile', 'Secțiunea și înălțimile', 'Detaliile și materialele'],
          why: 'Pornești de la mare la mic. Dacă începi cu gresia, poți rata că dormitorul se deschide direct în bucătărie.',
        },
        {
          type: 'house',
          title: 'Taie casa cu privirea',
          layer: 'pereti',
          body: ['Rotește casa și imaginează-ți tăietura la un metru de podea. Pereții evidențiați sunt liniile groase din plan. Caută ferestrele și încearcă să spui, fără să te uiți la etichete, care fațadă corespunde fiecărei camere.'],
        },
      ],
      remember: [
        'La 1:50, un centimetru pe hârtie înseamnă jumătate de metru în casă.',
        'Planul dă lungimi, secțiunea dă înălțimi, fațada dă exteriorul.',
        'Mobilierul fix se comandă după măsurători la fața locului, nu după cota din proiect.',
      ],
      sources: [
        { title: 'Planex: cum faci și cum citești un plan', url: 'https://www.planex.ro/schite-case/' },
        { title: 'Proiect de rezistență: ce înseamnă scara unui plan', url: 'https://proiectderezistenta.ro/ce-inseamna-scara-unui-plan/' },
        { title: 'OAR: ghid pentru piesele desenate de bază', url: 'https://oar.archi/wp-content/uploads/2026/06/Ghid-practic-pentru-piesele-desenate-de-baza-DTAC.pdf' },
      ],
    },
    {
      id: 'proiect-spatii-si-soare',
      title: 'Unde pui livingul și unde dormitorul?',
      minutes: 12,
      goal: 'La final știi să împarți casa în zi și noapte, să o orientezi după soare și să judeci dacă o cameră e prea mică.',
      steps: [
        {
          type: 'scenario',
          situation: 'Lotul tău are strada la nord și grădina la sud. Vecinii și-au pus toți livingul spre stradă, „ca să fie reprezentativ”.',
          question: 'Unde pui livingul?',
          options: [
            { text: 'Spre stradă, ca la vecini.', result: 'gresit', outcome: 'Primești lumină rece, fără soare direct iarna, și priveliște spre mașini. Grădina o vei vedea din baie și din cămară.' },
            { text: 'Spre grădină, la sud, cu garajul, baia și camera tehnică la nord.', result: 'bun', outcome: 'Soarele de iarnă intră adânc în living, iar spațiile unde stai puțin fac tampon la frig și la zgomotul străzii.' },
            { text: 'Spre vest, ca să ai apusul.', result: 'merge', outcome: 'Apusul e frumos, dar vara soarele jos de după-amiază intră pe sub orice streașină și încălzește camera. Ai nevoie de umbrire exterioară.' },
          ],
        },
        {
          type: 'text',
          title: 'Soarele face o parte din încălzire',
          body: [
            'Vara, la prânz, soarele stă foarte sus. Iarna stă jos. La București ajunge la aproximativ 69 de grade în iunie și 22 în decembrie. O streașină spre sud umbrește deci fereastra vara și lasă soarele să intre iarna, fără motor și fără curent.',
            'La est și la vest trucul nu merge, fiindcă soarele e jos și vine din lateral. Acolo ai nevoie de jaluzele exterioare, obloane sau copaci. Perdeaua din interior oprește lumina, dar căldura a intrat deja.',
          ],
          figure: { kind: 'bars', title: 'Câtă fereastră umbrește o streașină de 60 cm spre sud, la prânz', unit: 'cm', best: 'none', rows: [
            { label: '21 iunie', value: 156 }, { label: '21 decembrie', value: 24 },
          ] },
        },
        {
          type: 'match',
          question: 'Potrivește camera cu orientarea bună pentru o casă obișnuită din România.',
          pairs: [
            { left: 'Living și loc de luat masa', right: 'Sud' },
            { left: 'Dormitor', right: 'Est' },
            { left: 'Cămară și cameră tehnică', right: 'Nord' },
            { left: 'Ferestre mari cu jaluzele afară', right: 'Vest' },
          ],
          why: 'Estul dă lumină dimineața și răcoare seara, bun pentru somn. Bucătăria merge la est sau sud-est, dar și la nord dacă e deschisă spre un living luminos. Aici părerile specialiștilor diferă.',
        },
        {
          type: 'text',
          title: 'Ziua și noaptea nu se întâlnesc pe hol',
          body: [
            'Împarți casa în două: **zona de zi** (intrare, living, bucătărie, baie mică) și **zona de noapte** (dormitoare, baie mare). Între ele pui un filtru: o ușă, un hol scurt sau scara.',
            'Testul e simplu. La ora 23, cineva se uită la un film și altcineva doarme. Un musafir caută baia. Dacă trece pe lângă ușile dormitoarelor, planul mai are de lucru.',
          ],
          figure: { kind: 'sequence', steps: [
            { title: 'Intrare', detail: 'Loc de haine și încălțăminte, fără vedere directă spre canapea.' },
            { title: 'Zona de zi', detail: 'Living, masă, bucătărie, ieșire în grădină.' },
            { title: 'Filtru', detail: 'Ușă sau hol scurt, cu baia mică accesibilă dinainte de el.' },
            { title: 'Zona de noapte', detail: 'Dormitoare, dulapuri, baie mare.' },
          ] },
        },
        {
          type: 'facts',
          title: 'Minimul legal și confortul real',
          rows: [
            { label: 'Cameră de zi', value: 'minim 19 mp, confortabil 25-35 mp', note: 'Minimul din Legea 114/1996 pentru 4 persoane în 3 camere.' },
            { label: 'Dormitor matrimonial', value: 'confortabil 14-16 mp', note: 'Legea cere 24 mp în total pentru cele două dormitoare din același exemplu.' },
            { label: 'Bucătărie', value: 'minim 5,5 mp, confortabil 9-14 mp', note: 'Depinde dacă mănânci în ea.' },
            { label: 'Hol', value: 'minim 120 cm lățime', note: 'Tot în anexa Legii 114/1996. La 90 cm trece un om, dar nu și doi, iar dulapul la mutare se blochează.' },
            { label: 'Înălțime liberă', value: 'minim 2,55 m', note: 'La mansardă regula diferă. În living, 2,65-2,80 m se simt vizibil mai bine.' },
          ],
        },
        {
          type: 'estimate',
          question: 'Legea cere 74 mp utili minimum pentru 4 persoane în 3 camere. Cât ar avea o casă confortabilă, nu mare, pentru o familie de 4, cu 3 dormitoare?',
          min: 60, max: 260, step: 5, unit: 'mp utili', answer: 110, tolerance: 15,
          why: 'Între 95 și 125 mp utili, bine împărțiți, sunt destui pentru o familie de 4. Peste, plătești de obicei holuri, camere de oaspeți folosite de două ori pe an și încălzire pentru ele.',
        },
        {
          type: 'choice',
          question: 'Ai de ales între două planuri de 110 mp utili. Care e mai bun la aceeași suprafață?',
          options: [
            { text: 'Cel cu cele mai multe camere, pentru revânzare.', correct: false, why: 'Cinci camere mici se vând mai greu decât trei bune. Fiecare cameră în plus aduce o ușă, un hol și un perete.' },
            { text: 'Cel cu 9 mp de hol, băile lipite și o formă compactă.', correct: true, why: 'Holul e suprafață plătită pe care nu stai. Băile lipite scurtează țevile, iar forma compactă are mai puțin perete exterior de construit și de încălzit.' },
            { text: 'Cel în formă de L cu 16 mp de hol, că arată mai bine.', correct: false, why: 'L-ul poate avea sens pentru o curte ferită, dar aduce mai mult perete, mai mult acoperiș și un comportament seismic mai complicat. Ai nevoie de un motiv bun.' },
          ],
        },
        {
          type: 'text',
          title: 'Forma simplă economisește de trei ori',
          body: [
            'Un dreptunghi compact are mai puțină fațadă la aceeași suprafață. Asta înseamnă mai puțină izolație, mai puțină căldură pierdută și mai puține colțuri unde se poate greși.',
            'Contează și la cutremur. Ghidurile de proiectare seismică recomandă forme apropiate de pătrat, simetrice, cu pereții portanți ai etajului așezați peste cei de la parter. Un perete care apare la etaj din nimic trebuie purtat de o grindă scumpă.',
          ],
          figure: { kind: 'bars', title: 'Perimetrul pentru 120 mp la sol', unit: 'm', best: 'low', rows: [
            { label: 'Aproape pătrat, 11 × 10,9 m', value: 44 }, { label: 'Lung, 20 × 6 m', value: 52 }, { label: 'L cu brațe înguste de 5 m', value: 58 },
          ] },
        },
        {
          type: 'house',
          title: 'Urmărește soarele în jurul casei',
          layer: 'ferestre',
          body: ['Rotește casa până vezi fațada cu cele mai mari ferestre. Dacă ar privi spre vest, unde ai pune jaluzele exterioare? Ordinul 119/2014 cere ca încăperile de locuit să primească cel puțin o oră și jumătate de soare la solstițiul de iarnă. La o casă pe lot propriu e ușor de atins, dacă nu te lipești de vecin.'],
        },
        {
          type: 'scenario',
          situation: 'Ai un plan bun, dar te gândești să adaugi o cameră de oaspeți de 12 mp. La 6.500 lei/mp, asta înseamnă cam 78.000 lei.',
          question: 'Ce alegi?',
          options: [
            { text: 'Un birou cu canapea extensibilă, folosit zilnic.', result: 'bun', outcome: 'O cameră cu două roluri își merită banii. Pui un dulap și o ușă care se închide bine.' },
            { text: 'Camera de oaspeți, separată, pentru orice eventualitate.', result: 'merge', outcome: 'Are sens dacă ai vizite lungi și dese sau un părinte care se va muta la tine. Altfel plătești și încălzești o debara elegantă.' },
            { text: 'O scoți din dormitoare, făcându-le de câte 8 mp.', result: 'gresit', outcome: 'Strici spațiile folosite în fiecare noapte pentru unul folosit rar. La 8 mp, un pat dublu și un dulap abia mai lasă loc de trecere.' },
          ],
        },
      ],
      remember: [
        'Livingul spre sud, dormitoarele spre est, spațiile tehnice spre nord, umbrire exterioară la vest.',
        'Musafirul ajunge la baie fără să treacă pe lângă dormitoare.',
        'Metrii buni sunt cei folosiți zilnic. Forma compactă costă mai puțin și se poartă mai bine la cutremur.',
      ],
      sources: [
        { title: 'Legea locuinței 114/1996, cu anexa 1', url: 'https://lege5.ro/Gratuit/ge3dgmru/legea-locuintei-nr-114-1996' },
        { title: 'Atecton: orientarea casei după punctele cardinale', url: 'https://atecton.com/2020/07/08/orientarea-casa-in-functie-de-punctele-cardinale-incaperi-orientare-pasiva-vecinatati/' },
        { title: 'Radu Negoiță: despre soare, camere și orientare', url: 'https://radunegoita.ro/despre-soare-camere-si-orientare/' },
        { title: 'AICPS: ghid seismic pe înțelesul tuturor', url: 'https://www.aicps.ro/media/content/2025-05/ghid-seismic-pe-intelesul-tuturor-05-05-2025-v1-10mb-pt-site_6818b7ba8232b.pdf' },
        { title: 'Ordinul 119/2014: însorirea locuințelor, art. 3', url: 'https://lege5.ro/gratuit/gm4taojugq/norme-de-igiena-referitoare-la-zonele-de-locuit-norma?dp=gy3tanzxga4dg' },
      ],
    },
    {
      id: 'proiect-schita-la-3d',
      title: 'SketchUp, AutoCAD sau Revit: cu care începi?',
      minutes: 12,
      goal: 'La final știi la ce folosește fiecare program, ce idee împrumuți din el și cum îți faci primul model 3D.',
      steps: [
        {
          type: 'choice',
          question: 'Vrei să afli dacă livingul gândit de tine se simte înghesuit. Ce te ajută cel mai repede?',
          options: [
            { text: 'Un plan 2D cotat la milimetru.', correct: false, why: 'E exact, dar greu de simțit pentru cineva fără practică. Un hol de 90 cm arată bine pe hârtie și strâmt în realitate.' },
            { text: 'Un model BIM complet, cu materiale și cantități.', correct: false, why: 'Îți ia săptămâni să înveți programul înainte să răspunzi la întrebare. E o unealtă pentru proiectul final.' },
            { text: 'Un model 3D simplu, din volume, prin care te plimbi.', correct: true, why: 'Câteva cutii la dimensiuni reale îți arată proporțiile într-o oră. Detaliile vin după ce ideea rezistă.' },
          ],
        },
        {
          type: 'text',
          title: 'Trei programe, trei feluri de a gândi',
          body: [
            '**AutoCAD** e o planșetă digitală: linii exacte în 2D. **SketchUp** e plastilină: tragi de o suprafață și devine volum. **Revit** și **ArchiCAD** sunt BIM, adică model cu informații: desenezi un perete, iar programul știe că are cărămidă, izolație și o înălțime.',
            'În AutoCAD, dacă muți un perete, corectezi separat planul, secțiunea și fațada. În BIM muți peretele o dată și se schimbă peste tot. De aceea birourile de arhitectură trec la BIM, iar începătorii se sperie de el.',
          ],
        },
        {
          type: 'match',
          question: 'Potrivește ideea cu programul în care o înveți cel mai bine.',
          pairs: [
            { left: 'Tragi o față și devine volum', right: 'SketchUp' },
            { left: 'Linii exacte pe layere', right: 'AutoCAD' },
            { left: 'Un perete care își știe straturile', right: 'Revit sau ArchiCAD' },
          ],
          why: 'Programele se schimbă, ideile rămân. Dacă înțelegi volumul, layerul și obiectul cu informații, înveți orice alt program în câteva săptămâni.',
        },
        {
          type: 'facts',
          title: 'Ce idee iei din fiecare',
          rows: [
            { label: 'AutoCAD: layer', value: 'Folii transparente suprapuse', note: 'Pereții pe una, cotele pe alta, electricele pe a treia. Le aprinzi și le stingi separat.' },
            { label: 'AutoCAD: block', value: 'Un simbol refolosit', note: 'Schimbi ușa o dată și se schimbă toate ușile de același tip.' },
            { label: 'AutoCAD: cote', value: 'Dimensiuni care citesc desenul', note: 'Desenezi la mărime reală, 1:1. Scara se alege la printare.' },
            { label: 'SketchUp: push/pull', value: 'Împingi și tragi suprafețe', note: 'Un dreptunghi de 25 cm grosime devine perete de 2,70 m.' },
            { label: 'SketchUp: grup și tag', value: 'Grupul separă, tagul ascunde', note: 'Fără grupuri, geometria se lipește și muți jumătate de casă odată cu un scaun.' },
            { label: 'Revit: familie și nivel', value: 'Obiecte cu parametri, legate de etaje', note: 'Tabelul de ferestre și cantitățile ies din model, nu din numărat.' },
          ],
        },
        {
          type: 'scenario',
          situation: 'Primul tău model în SketchUp: ai desenat pereții direct, ai pus masa lângă perete, apoi ai vrut să muți masa. S-a întins și peretele după ea.',
          question: 'Ce faci?',
          options: [
            { text: 'Pui masa pe alt tag.', result: 'gresit', outcome: 'Tagurile controlează doar vizibilitatea. Fețele și muchiile rămân lipite chiar dacă au taguri diferite.' },
            { text: 'Anulezi, transformi fiecare obiect în grup și abia apoi îl muți.', result: 'bun', outcome: 'Grupul e un ambalaj: ce e înăuntru nu se mai lipește de restul. Regula bună este un obiect terminat, un grup.' },
            { text: 'Ștergi peretele întins și îl desenezi iar.', result: 'merge', outcome: 'Merge o dată. La a zecea mutare vei petrece mai mult timp reparând decât proiectând.' },
          ],
        },
        {
          type: 'text',
          title: 'Primul model, fără detalii inutile',
          body: [
            'Pornești cu volume brute și adaugi detaliu doar când o decizie are nevoie de el. O ușă poate fi un gol de 90 cm. Nu îi trebuie clanță ca să afli dacă încape frigiderul.',
            'Pune din start o siluetă de om de 1,75 m în model. Ochiul judecă greu metri, dar judecă foarte bine un om lângă un perete.',
          ],
          figure: { kind: 'sequence', steps: [
            { title: 'Schiță de mână', detail: 'Bule și săgeți pe hârtie, zece variante rapide.' },
            { title: 'Plan la cote reale', detail: 'Dreptunghiuri cu grosimea pereților, în metri.' },
            { title: 'Ridici pereții', detail: 'Push/pull la 2,70 m. Fiecare perete sau nivel devine grup.' },
            { title: 'Tai golurile', detail: 'Uși la 90-100 cm gol, ferestre cu parapet.' },
            { title: 'Pui mobilă la mărime reală', detail: 'Pat 160 × 200, masă, canapea, om.' },
            { title: 'Te plimbi și pui soarele', detail: 'Privire la 1,60 m, umbre pentru iunie și decembrie.' },
          ] },
        },
        {
          type: 'estimate',
          question: 'Cât costă pe an, la preț de listă în SUA, un abonament AutoCAD LT, varianta 2D?',
          min: 0, max: 3500, step: 20, unit: 'dolari', answer: 540, tolerance: 150,
          why: 'Cam 540 de dolari pe an în 2026. AutoCAD complet e în jur de 2.095, iar Revit în jur de 3.005. SketchUp are variantă gratuită în browser, cu limite la import, extensii și descărcări. Studenții au de obicei licențe educaționale.',
        },
        {
          type: 'text',
          title: 'Cu ce începi, concret',
          body: [
            'Pentru casa ta, începe cu **SketchUp** în varianta gratuită. După câteva seri vezi volume și umbre, adică exact ce îți lipsește ca să discuți cu arhitectul. Apoi învață cât AutoCAD îți trebuie să deschizi un fișier DWG, să aprinzi layere și să măsori.',
            'Treci la **Revit** sau **ArchiCAD** dacă vrei să lucrezi în domeniu. Dacă scopul e doar casa proprie, timpul acela e mai bine folosit vizitând șantiere.',
          ],
          figure: { kind: 'bars', title: 'Preț de listă orientativ pe an, 2026', unit: 'USD', best: 'low', rows: [
            { label: 'SketchUp gratuit (web)', value: 0 }, { label: 'SketchUp Go', value: 129 }, { label: 'AutoCAD LT', value: 540 }, { label: 'AutoCAD', value: 2095 }, { label: 'Revit', value: 3005 },
          ] },
        },
        {
          type: 'order',
          question: 'Pune în ordine pașii de la idee la un model util.',
          items: ['Schiță de mână cu funcțiuni', 'Plan la dimensiuni reale', 'Pereți ridicați și grupați', 'Goluri de uși și ferestre', 'Mobilă la mărime reală', 'Plimbare și verificare de umbre'],
          why: 'Mobila vine înaintea texturilor. O cameră randată frumos poate fi la fel de prost împărțită ca una gri.',
        },
        {
          type: 'scenario',
          situation: 'Modelul tău 3D arată foarte bine. Un constructor îți spune că poate începe direct după el.',
          question: 'Ce răspunzi?',
          options: [
            { text: 'Folosești modelul ca temă pentru arhitect și structurist.', result: 'bun', outcome: 'Modelul tău scurtează discuțiile și costă mai puține reveniri. Calculul și actele le fac cei care răspund pentru ele.' },
            { text: 'Accepți, dacă îi dai și cotele exacte.', result: 'gresit', outcome: 'Un model 3D nu conține armare, fundație sau autorizație. Construiești ilegal și fără calcul la cutremur.' },
            { text: 'Îi ceri întâi un preț orientativ pe model.', result: 'merge', outcome: 'E util ca ordin de mărime, dacă notezi că nu e ofertă. Oferta reală vine după proiectul tehnic.' },
          ],
        },
      ],
      remember: [
        'SketchUp pentru volum, AutoCAD pentru desen 2D exact, Revit sau ArchiCAD pentru model cu informații.',
        'Un obiect terminat se face grup, abia apoi primește tag.',
        'Modelul tău e o temă bună pentru arhitect, nu un proiect de execuție.',
      ],
      sources: [
        { title: 'SketchUp Community: cum funcționează tagurile', url: 'https://forums.sketchup.com/t/how-tags-work/261093' },
        { title: 'SketchUp Help: funcțiile versiunii web', url: 'https://help.sketchup.com/en/sketchup-web/creating-and-editing-models' },
        { title: 'Autodesk: tutoriale AutoCAD', url: 'https://www.autodesk.com/solutions/aec/autocad-tutorials' },
        { title: 'AI BIM Tool: Revit vs AutoCAD, diferențe și preț', url: 'https://aibimtool.com/blog/revit-vs-autocad' },
        { title: 'SketchUp: planuri și prețuri', url: 'https://sketchup.trimble.com/plans-pricing' },
        { title: 'Prețul Revit în 2026', url: 'https://www.renderahouse.com/blog/revit-pricing' },
      ],
    },
    {
      id: 'proiect-prima-casa',
      title: 'Cum îți proiectezi prima casă, pas cu pas?',
      minutes: 14,
      goal: 'La final știi să treci de la o listă de nevoi la un plan verificat, cu o scară pe care se urcă ușor.',
      steps: [
        {
          type: 'choice',
          question: 'Ai o foaie albă și vrei să îți proiectezi casa. Cu ce începi?',
          options: [
            { text: 'Cu fațada, ca să știi ce vrei să iasă.', correct: false, why: 'Vei înghesui apoi viața în spatele unor ferestre desenate frumos. Fațada bună apare din planul bun.' },
            { text: 'Cu o zi obișnuită din viața ta, scrisă pe ore.', correct: true, why: 'Cine se trezește primul, unde lași cumpărăturile, unde se usucă rufele. Din asta ies funcțiunile și legăturile dintre ele.' },
            { text: 'Cu lista de camere luată dintr-un proiect care îți place.', correct: false, why: 'E tentant, dar lista altei familii aduce spațiile altei familii. Proiectul care îți place e bun ca reper, mai târziu.' },
            { text: 'Cu pereții exteriori, după mărimea lotului.', correct: false, why: 'Lotul îți dă limita, nu casa. Dacă începi cu conturul, umpli metri doar pentru că există.' },
          ],
        },
        {
          type: 'text',
          title: 'Bulele de funcțiuni',
          body: [
            'Desenezi fiecare funcțiune ca o bulă, mai mare sau mai mică după importanță. Unești cu linie groasă bulele care se folosesc împreună și cu linie subțire pe cele care doar trebuie să fie aproape. Încă nu există pereți.',
            'Traseul care strică cele mai multe planuri e cel al cumpărăturilor: mașină, ușă, cămară, frigider. Dacă trece prin living, îl vei blestema de două ori pe săptămână.',
          ],
          figure: { kind: 'sequence', steps: [
            { title: 'Programul', detail: 'Cine locuiește, ce face, ce depozitează, ce se schimbă în 10 ani.' },
            { title: 'Bulele', detail: 'Funcțiuni și legături, fără dimensiuni.' },
            { title: 'Lotul și soarele', detail: 'Așezi bulele după nord, stradă, vecini, priveliște.' },
            { title: 'Traseele', detail: 'Cumpărături, rufe, musafir, noapte la baie.' },
            { title: 'Planul la scară', detail: 'Bulele devin camere, cu grosimea pereților.' },
            { title: 'Verificarea', detail: 'Mobilă, uși, scară, structură, buget.' },
          ] },
        },
        {
          type: 'facts',
          title: 'Un program de lucru pentru 4 persoane',
          rows: [
            { label: 'Living și masă', value: '32 mp' },
            { label: 'Bucătărie cu cămară', value: '11 mp', note: 'Legată de intrare și de masă.' },
            { label: 'Dormitor mare', value: '15 mp' },
            { label: 'Două dormitoare', value: '11 + 11 mp', note: 'Egale. Scapi de certuri și de renovări.' },
            { label: 'Băi', value: '6 + 4 mp', note: 'Lipite sau suprapuse.' },
            { label: 'Hol și tehnic', value: '9 + 5 mp', note: 'Încălzire, mașină de spălat, depozitare.' },
            { label: 'Total util', value: '104 mp' },
          ],
        },
        {
          type: 'estimate',
          question: 'Casa are 104 mp utili pe un singur nivel. Pereții ocupă și ei loc. Câți metri construiți vor fi?',
          min: 104, max: 180, step: 1, unit: 'mp', answer: 127, tolerance: 8,
          why: 'Într-o casă de zidărie izolată, pereții iau de obicei în jur de 15-20% din suprafața construită. 104 / 0,82 dă aproximativ 127 mp. La acest număr înmulțești prețul pe metru, nu la cel util.',
        },
        {
          type: 'text',
          title: 'Scara: formula care îți cruță genunchii',
          body: [
            'O scară comodă urmează pasul omului: de două ori înălțimea treptei plus lățimea ei face **62-64 cm**. Se scrie **2h + l**, unde h e înălțimea și l adâncimea pe care calci. Formula apare și în normativul pentru locuințe, NP 057. La scările principale, normativul pentru scări, NP 063, recomandă trepte de 16,6-17,5 cm.',
            'Toate treptele trebuie să fie egale. O singură treaptă cu 2 cm mai înaltă, de obicei prima sau ultima, e cea pe care cazi, fiindcă piciorul a învățat ritmul celorlalte. Cere înălțimile la pardoseala **finită**.',
          ],
          figure: { kind: 'bars', title: 'Cât dă 2h + l (ținta e 62-64)', unit: 'cm', best: 'none', rows: [
            { label: 'h 17, l 29: comodă', value: 63 }, { label: 'h 20, l 24: abruptă, deși dă 64', value: 64 }, { label: 'h 15, l 25: pas scurt', value: 55 }, { label: 'h 18, l 32: pas prea lung', value: 68 },
          ] },
        },
        {
          type: 'estimate',
          question: 'De la pardoseala parterului la pardoseala etajului sunt 289 cm. Dacă fiecare treaptă are 17 cm înălțime, câte înălțimi de treaptă ai?',
          min: 10, max: 25, step: 1, unit: 'înălțimi', answer: 17, tolerance: 0.5,
          why: '289 / 17 = 17 înălțimi. Ultima „treaptă” e chiar pardoseala etajului, deci calci pe 16 trepte. Cu l = 29 cm, scara dreaptă are 16 × 29 = 464 cm lungime. Atât loc trebuie să existe în plan. Normativul pentru locuințe admite cel mult 18 trepte fără podest.',
        },
        {
          type: 'scenario',
          situation: 'În planul tău, scara are loc doar 3,4 m în linie dreaptă, iar calculul cere 4,64 m.',
          question: 'Cum rezolvi?',
          options: [
            { text: 'Ridici treptele la 21 cm și le scurtezi la 22 cm.', result: 'gresit', outcome: 'Urci ca pe scara de pod, de zece ori pe zi, cu rufe în brațe. Cine coboară noaptea în șosete riscă o căzătură serioasă.' },
            { text: 'Faci scara în L sau în U, cu podest, și refaci golul în planșeu.', result: 'bun', outcome: 'Păstrezi treptele comode și câștigi un loc de oprire. Golul îl discuți cu structuristul și verifici cel puțin 2 m liberi deasupra fiecărei trepte.' },
            { text: 'Pui trepte balansate, triunghiulare, la întoarcere.', result: 'merge', outcome: 'Economisesc loc, dar calci sigur doar pe partea lată. Dacă le folosești, cere o adâncime decentă pe linia pasului și o balustradă bună.' },
          ],
        },
        {
          type: 'text',
          title: 'Verificarea pe care o face un arhitect',
          body: [
            'Înainte să te îndrăgostești de plan, îl treci prin patru filtre: mobila încape, apa stă grupată, pereții portanți se suprapun, ferestrele se pot umbri. Băile una peste alta înseamnă o singură coloană de canalizare, scurtă și fără zgomot în living.',
            'Pe urmă scoți un metru de unde nu se simte. Un hol mai scurt sau o debara mai puțin adâncă înseamnă câteva mii de lei la fiecare metru.',
          ],
          figure: { kind: 'layers', direction: 'horizontal', from: 'Exterior', to: 'Living', layers: [
            { name: 'Tencuială decorativă', mm: 5, texture: 'plaster' },
            { name: 'Izolație', mm: 150, texture: 'eps' },
            { name: 'Zidărie', mm: 250, texture: 'hollowbrick', note: 'Doar peretele acesta ia peste 40 cm din lot.' },
            { name: 'Tencuială interioară', mm: 15, texture: 'plaster' },
          ] },
        },
        {
          type: 'order',
          question: 'Pune în ordine etapele proiectării.',
          items: ['Programul: cine și ce face', 'Bule de funcțiuni', 'Așezare pe lot după soare', 'Plan la scară cu mobilă', 'Scară și secțiune', 'Discuție cu arhitectul și structuristul'],
          why: 'Unii recomandă arhitectul din prima zi, și au dreptate dacă îți permiți. Dar cu programul și bulele făcute, prima întâlnire produce o variantă, nu doar întrebări.',
        },
        {
          type: 'choice',
          question: 'La etaj ai desenat un perete greu de cărămidă care nu are nimic sub el la parter. Ce faci?',
          options: [
            { text: 'Îl lași, planșeul de beton ține orice.', correct: false, why: 'Placa se poate deforma, iar peretele crapă. Încărcarea trebuie purtată de o grindă calculată.' },
            { text: 'Îl muți peste un perete de la parter sau ceri perete ușor.', correct: true, why: 'Suprapunerea e soluția cea mai ieftină. Peretele ușor din gips-carton reduce greutatea, iar structuristul confirmă varianta.' },
            { text: 'Adaugi un stâlp în mijlocul livingului.', correct: false, why: 'Ar putea funcționa structural, dar strici cea mai bună cameră pentru o greșeală de plan. Și un stâlp are nevoie de fundația lui.' },
          ],
        },
        {
          type: 'scenario',
          situation: 'Planul e gata pe hârtie și ai 127 mp construiți. Bugetul tău, fără rezervă, acoperă 115 mp.',
          question: 'Ce faci mai departe?',
          options: [
            { text: 'Mergi înainte. Materialele se vor ieftini poate.', result: 'gresit', outcome: 'Construiești până unde ajung banii și rămâi cu o casă neterminată. Reducerea pe hârtie e gratuită.' },
            { text: 'Tai finisajele la jumătate și păstrezi suprafața.', result: 'merge', outcome: 'Poate funcționa dacă alegi lucruri ușor de înlocuit. Dar cei 12 mp în plus se plătesc și la fundație, acoperiș și încălzire.' },
            { text: 'Reduci la circa 110 mp: hol mai scurt, tehnic comasat, living de 28 mp.', result: 'bun', outcome: 'Rămâi cu toate camerele și cu o rezervă. Un plan strâns, cu depozitare bună, se simte mai mare decât unul risipitor.' },
          ],
        },
      ],
      remember: [
        'Program, bule, soare, trasee, plan la scară, verificare. Fațada vine la urmă.',
        'La scară, 2h + l = 62-64 cm, cu trepte egale, recomandat de cel mult 17,5 cm înălțime.',
        'Prețul se socotește la metri construiți, nu utili.',
      ],
      sources: [
        { title: 'NP 057-02, normativul pentru locuințe: scări și uși (Lege5)', url: 'https://lege5.ro/Gratuit/geztinrxgmya/siguranta-in-exploatare-normativ-3-cerinte-de-calitate-conditii-tehnice-criterii-si-niveluri-de-performanta-privind-proiectarea-constructiilor-de-locuinte?dp=geydsobugyytkmq' },
        { title: 'Kapal: calculator scări, Blondel și NP 063', url: 'https://kapal.ro/ghiduri/scari-dimensionare' },
        { title: 'NP 063-2002, criterii pentru scări și rampe', url: 'https://arhitectura2tm2016.wordpress.com/wp-content/uploads/2015/10/normativ-privind-criteriile-de-performanta-specifice-rampelor-si-scarilor-pentru-circulatia-pietonala-in-constructii-indicativ-np-063-021.pdf' },
        { title: 'Mansarda Casei: dimensiuni scară interioară', url: 'https://mansardacasei.ro/scari/dimensiuni-scara-interioara/' },
        { title: 'Destijl: suprafețe recomandate pe camere', url: 'https://destijl.ro/articole/ce-suprafete-minime-sunt-recomandate-pentru-fiecare-camera/' },
        { title: 'Planex: schițe de case și repere de suprafață', url: 'https://www.planex.ro/schite-case/' },
      ],
    },
    {
      id: 'proiect-foaia-si-scara',
      title: 'Cum pregătești foaia pentru un plan?',
      minutes: 10,
      goal: 'La final știi să alegi scara și foaia și să pregătești o planșă pe care încape toată casa, cu tot cu măsuri.',
      steps: [
        {
          type: 'choice',
          question: 'Vrei să desenezi parterul unei case. Ce hotărăști înainte de prima linie?',
          options: [
            { text: 'Unde stă canapeaua.', correct: false, why: 'Mobila verifică planul, dar vine după pereți. Încă nu știi nici cât de mare iese camera pe hârtie.' },
            { text: 'Scara desenului.', correct: true, why: 'Scara spune de câte ori micșorezi casa. Din ea afli cât ocupă desenul și ce foaie îți trebuie.' },
            { text: 'Cât de groși desenezi pereții.', correct: false, why: 'Grosimea unui perete pe hârtie depinde tot de scară. Un perete de 40 cm are 8 mm la 1:50 și 4 mm la 1:100.' },
          ],
        },
        {
          type: 'text',
          title: 'Foaia goală are deja patru lucruri',
          body: [
            '**Chenarul** arată până unde desenezi. **Cartușul**, jos în dreapta, spune ce e pe foaie: proiectul, planșa, scara, autorul și data. **Nordul** te ajută să afli ce camere primesc soare. **Scara grafică** e o riglă mică, desenată chiar pe plan.',
            'Foaia din desen e un A3, adică 42 × 29,7 cm, la scara 1:50. Un pătrat din caroiaj are un metru în realitate și 2 cm pe hârtie.',
          ],
          figure: { kind: 'plan', title: 'Foaia, înainte de casă', upTo: 'foaie' },
        },
        {
          type: 'estimate',
          question: 'Casa-model are 10,80 m lungime la exterior. Câți centimetri ocupă pe hârtie, la scara 1:50?',
          min: 5, max: 60, step: 0.1, unit: 'cm', answer: 21.6, tolerance: 0.3,
          why: '10,80 m înseamnă 1.080 cm, iar 1.080 / 50 = 21,6 cm. Există și o scurtătură: la 1:50 înmulțești metrii cu 2 și ai centimetrii de pe hârtie.',
        },
        {
          type: 'facts',
          title: 'Alege scara după ce vrei să vezi',
          rows: [
            { label: 'Casa pe lot, 1:500', value: '1 m devine 2 mm', note: 'Vezi terenul, gardul și drumul. Camerele nu se mai disting.' },
            { label: 'Planul de ansamblu, 1:100', value: '1 m devine 1 cm', note: 'Vezi camerele și legăturile dintre ele. Încape ușor pe o foaie mică.' },
            { label: 'Planul de lucru, 1:50', value: '1 m devine 2 cm', note: 'Ai loc pentru uși, mobilă și măsuri. La autorizație, planurile se fac de regulă la 1:50 sau 1:100.' },
            { label: 'Detaliul, 1:20', value: '1 m devine 5 cm', note: 'Vezi straturile unui perete sau colțul unei ferestre.' },
          ],
        },
        {
          type: 'choice',
          question: 'La 1:50, casa-model ocupă 21,6\u00a0×\u00a017,6\u00a0cm. În jur mai vrei cam 3\u00a0cm pentru măsuri. Ce foaie alegi?',
          options: [
            { text: 'A4 culcat, 29,7 × 21 cm.', correct: false, why: 'Casa singură intră la limită. După chenar rămân vreo 19 cm în înălțime, iar casa cu măsurile ei cere peste 20.' },
            { text: 'A3 culcat, 42 × 29,7 cm.', correct: true, why: 'Încap casa, măsurile, cartușul și nordul. Rămâne loc și pentru notițe.' },
            { text: 'A4, cu casa micșorată cât să intre.', correct: false, why: 'O micșorare la întâmplare strică scara și nu mai poți măsura cu rigla. Dacă vrei neapărat A4, treci curat la 1:100.' },
          ],
        },
        {
          type: 'text',
          title: 'Rezervi locul casei',
          body: [
            'Trasezi subțire un dreptunghi cât casa la exterior, cu izolație cu tot. Nu sunt încă pereții. E doar locul lor, ca să vezi că desenul încape înainte să muncești la el.',
            'Lasă liber în jur, mai ales jos și în stânga. Acolo vin **cotele**, adică măsurile scrise. Trei centimetri sunt un reper practic, nu o regulă din normativ.',
          ],
          figure: { kind: 'plan', title: 'Aceeași foaie, cu locul casei', upTo: 'amprenta' },
        },
        {
          type: 'match',
          question: 'Unde te uiți pe foaie ca să afli fiecare lucru?',
          pairs: [
            { left: 'Ce desen e și cine l-a făcut', right: 'Cartușul' },
            { left: 'Ce cameră primește soare la prânz', right: 'Nordul' },
            { left: 'Cât e un metru pe foaia asta', right: 'Scara grafică' },
            { left: 'Cât de lată e casa', right: 'Cotele' },
          ],
          why: 'Fiecare element răspunde la altă întrebare. Dacă lipsește nordul, nu mai știi care cameră e însorită, oricât de frumos e desenat planul.',
        },
        {
          type: 'scenario',
          situation: 'Primești un plan A3 în PDF și îl tipărești acasă, pe A4. În cartuș scrie 1:50. Scara grafică de 5 m ar trebui să aibă 10 cm, dar rigla arată 7 cm.',
          question: 'Cum afli cât are un perete?',
          options: [
            { text: 'Măsor peretele cu rigla și înmulțesc cu 50.', result: 'gresit', outcome: 'Imprimanta a micșorat foaia la circa 71%. Un perete de 4 m îți iese de 2,8 m, deși în cartuș scrie tot 1:50.' },
            { text: 'Compar peretele cu scara grafică de pe foaie.', result: 'merge', outcome: 'Scara grafică s-a micșorat odată cu desenul, deci rămâne corectă. E bună pentru o verificare rapidă, dar nu pentru o comandă.' },
            { text: 'Citesc cota scrisă, iar dacă lipsește, tipăresc pe A3 la 100%.', result: 'bun', outcome: 'Cota scrisă nu depinde de imprimantă. Iar pe A3, la mărimea reală, cei 5 m au din nou 10 cm și poți măsura cu rigla.' },
          ],
        },
        {
          type: 'estimate',
          question: 'Desenezi pe hârtie cu pătrățele de 5 mm, la scara 1:50. Câte pătrățele are un perete de 4 m?',
          min: 4, max: 40, step: 1, unit: 'pătrățele', answer: 16, tolerance: 0.5,
          why: 'La 1:50, un pătrățel de 5 mm înseamnă 25 cm în realitate. Patru pătrățele fac un metru, deci 4 m au 16 pătrățele. Așa poți schița la scară fără riglă.',
        },
        {
          type: 'order',
          question: 'Pune în ordine pregătirea foii.',
          items: ['Afli lungimea și lățimea casei', 'Alegi scara', 'Alegi foaia pe care încape desenul', 'Trasezi chenarul și cartușul', 'Rezervi locul casei și al măsurilor'],
          why: 'Mărimea casei și scara hotărăsc foaia. Dacă începi cu foaia care e la îndemână, ajungi să înghesui desenul sau să îl iei de la capăt.',
        },
      ],
      remember: [
        'La 1:50, un metru are 2 cm pe hârtie. La 1:100 are 1 cm.',
        'Întâi scara, apoi foaia. Lasă loc în jurul casei pentru măsuri.',
        'La o foaie tipărită la altă mărime, scara scrisă minte. Scara grafică și cotele rămân corecte.',
      ],
      sources: [
        { title: 'Ordinul Arhitecților: ghid practic pentru piesele desenate de bază, DTAC (2026)', url: 'https://oar.archi/wp-content/uploads/2026/06/Ghid-practic-pentru-piesele-desenate-de-baza-DTAC.pdf' },
        { title: 'UTCN, laborator de grafică: formatele planșelor și chenarul', url: 'https://gdgi.utcluj.ro/scurtu%20doc/scurtu/IM_MTR/GD/Laborator_1.pdf' },
        { title: 'UPT, curs de desen tehnic: mărimile A4 și A3', url: 'https://www.ct.upt.ro/studenti/cursuri/ciutina/GADT__C2a_DT.pdf' },
        { title: 'illustrarch: de ce scara grafică rămâne corectă la micșorare', url: 'https://illustrarch.com/articles/76929-graphic-scale-architecture.html' },
      ],
    },
    {
      id: 'proiect-pereti-in-plan',
      title: 'Cum desenezi pereții la scară?',
      minutes: 10,
      goal: 'La final știi să desenezi pereții cu grosimea lor, să îi deosebești pe plan și să spui de unde până unde măsori o cameră.',
      steps: [
        {
          type: 'estimate',
          question: 'Peretele exterior al casei-model are 25 cm de cărămidă și 15 cm de vată. Cât de gros îl desenezi, la scara 1:50?',
          min: 1, max: 30, step: 1, unit: 'mm', answer: 8, tolerance: 1,
          why: '25 + 15 = 40 cm, adică 400 mm. Împărțit la 50 dă 8 mm. Un perete nu e o linie pe plan, ci o fâșie cu lățimea ei.',
        },
        {
          type: 'text',
          title: 'Pereții sunt liniile cele mai groase',
          body: [
            'Planul taie casa pe la un metru de podea. Tot ce e tăiat se desenează gros sau plin. De aceea pereții se văd primii, chiar și de la distanță.',
            'Pe desen, stratul nou e portocaliu, ca să îl găsești ușor. Pe o planșă, pereții sunt negri sau hașurați. Fâșia galbenă din jur e **izolația**, pusă la exterior.',
            'Pereții din interior sunt mai subțiri. Aici au 11,5 cm, cât o cărămidă pentru pereți despărțitori.',
          ],
          figure: { kind: 'plan', title: 'Pereții, fără uși și ferestre', upTo: 'pereti' },
        },
        {
          type: 'match',
          question: 'Ce fel de perete e, după cum arată pe plan?',
          pairs: [
            { left: 'Gros, cu o fâșie de izolație', right: 'Perete exterior' },
            { left: 'Subțire, de 11,5 cm', right: 'Perete despărțitor' },
            { left: 'De 25 cm, în mijlocul casei', right: 'Probabil perete portant' },
            { left: 'Două linii punctate', right: 'Grindă aflată deasupra' },
          ],
          why: 'Grosimea îți dă un indiciu bun, nu o dovadă. Ce ține casa în picioare scrie în planul de structură.',
        },
        {
          type: 'choice',
          question: 'Casa-model are 10,00 m la interior și 10,80 m la exterior. De unde vin cei 80 cm?',
          options: [
            { text: 'Din pereții interiori.', correct: false, why: 'Pereții interiori stau înăuntrul celor 10 m. Ei micșorează camerele, nu măresc casa.' },
            { text: 'Din cei doi pereți exteriori, câte 40 cm fiecare.', correct: true, why: 'Unul la stânga și unul la dreapta, cu tot cu izolație. La fel pe cealaltă direcție: 8,00 m devin 8,80 m.' },
            { text: 'Din rezerva pentru greșeli de șantier.', correct: false, why: 'Toleranțele există, dar nu se adună în cote. Pe plan scrii măsura pe care o vrei.' },
          ],
        },
        {
          type: 'facts',
          title: 'Trei lățimi pentru același living',
          rows: [
            { label: 'Până la axul peretelui interior', value: '6,00 m', note: 'Axul e linia din mijlocul peretelui. Pe plan, bună pentru așezarea pereților.' },
            { label: 'Între fețele de zidărie', value: '5,94 m', note: 'Scazi jumătate din peretele de 11,5 cm. Atât măsoară zidarul.' },
            { label: 'Între pereții tencuiți', value: 'cam 5,91 m', note: 'Mai scazi câte 1,5 cm de tencuială pe fiecare parte. Atât are canapeaua ta.' },
          ],
        },
        {
          type: 'estimate',
          question: 'Casa-model are 95 m² la exterior și 80 m² la interior. Cât la sută din casă ocupă pereții exteriori?',
          min: 2, max: 40, step: 1, unit: '%', answer: 16, tolerance: 2,
          why: '95 - 80 = 15 m², iar 15 / 95 înseamnă cam 16%. De aceea suprafața construită e mereu mai mare decât cea pe care calci.',
        },
        {
          type: 'order',
          question: 'Desenezi pereții casei. În ce ordine mergi?',
          items: ['Conturul interior al casei', 'Zidăria exterioară, spre afară', 'Izolația, peste zidărie', 'Pereții portanți din interior', 'Pereții despărțitori'],
          why: 'Mergi de la ce se mută greu la ce se mută ușor. Un perete despărțitor îl schimbi din două linii, unul portant schimbă și structura.',
        },
        {
          type: 'scenario',
          situation: 'Cumperi o casă și ai planul ei. Vrei să scoți peretele dintre bucătărie și living. Pe plan e la fel de subțire ca peretele de la cămară.',
          question: 'Ce faci?',
          options: [
            { text: 'Îl scot. E subțire, deci nu ține nimic.', result: 'gresit', outcome: 'Grosimea nu e o dovadă. Dacă peretele preia o parte din planșeu, afli după ce apar fisurile.' },
            { text: 'Mă uit dacă la etaj există un perete deasupra lui.', result: 'merge', outcome: 'E un semn bun de urmărit, dar nu ajunge. Lipsa unui perete deasupra nu spune totul despre planșeu.' },
            { text: 'Caut planul de structură și întreb un inginer.', result: 'bun', outcome: 'Planul de arhitectură arată unde e peretele. Planul de structură arată ce duce. Inginerul confirmă la fața locului.' },
          ],
        },
        {
          type: 'choice',
          question: 'Ai desenat toți pereții cu o singură linie, fără grosime. Ce se strică?',
          options: [
            { text: 'Nimic, e doar o schiță.', correct: false, why: 'Ca primă idee, da. Dar în clipa în care pui măsuri, fiecare perete interior îți ia peste 10 cm.' },
            { text: 'Camerele par mai mari decât ies în realitate.', correct: true, why: 'Pereții ocupă loc. Trei pereți de 11,5 cm înseamnă 35 cm lipsă, adică jumătate de dulap.' },
            { text: 'Doar aspectul planșei.', correct: false, why: 'Ar fi simplu să fie așa. Grosimea lipsă se vede la mobilă și la suprafața camerelor.' },
          ],
        },
      ],
      remember: [
        'Ce e tăiat se desenează gros. Pereții sunt fâșii, nu linii.',
        'Spune mereu de unde până unde măsori: ax, zidărie sau tencuială.',
        'Grosimea unui perete e un indiciu. Dovada e planul de structură.',
      ],
      sources: [
        { title: 'Ordinul Arhitecților: ghid practic pentru piesele desenate de bază, DTAC (2026)', url: 'https://oar.archi/wp-content/uploads/2026/06/Ghid-practic-pentru-piesele-desenate-de-baza-DTAC.pdf' },
        { title: 'Hornbach: cărămidă Porotherm de 11,5 cm', url: 'https://www.hornbach.ro/p/caramida-porotherm-500x238x115-mm/8608743/' },
        { title: 'Hornbach: construirea zidurilor', url: 'https://www.hornbach.ro/proiecte/construirea-zidurilor/' },
      ],
    },
    {
      id: 'proiect-usi-ferestre-scara',
      title: 'Cum apar ușile, ferestrele și scara?',
      minutes: 11,
      goal: 'La final știi să citești și să desenezi golurile și scara și să vezi din timp două uși care se lovesc.',
      steps: [
        {
          type: 'choice',
          question: 'Pe plan vezi un sfert de cerc lipit de un perete. Ce arată?',
          options: [
            { text: 'Un perete rotunjit.', correct: false, why: 'Un perete rotunjit ar avea grosime, ca toți pereții. Aici linia e subțire.' },
            { text: 'Locul prin care trece ușa când se deschide.', correct: true, why: 'Linia dreaptă e foaia ușii, iar arcul e drumul ei. Tot ce stă în sfertul acela va fi lovit.' },
            { text: 'Un corp de iluminat pe perete.', correct: false, why: 'Lămpile au simboluri mici și apar pe planul electric, nu pe cel de arhitectură.' },
          ],
        },
        {
          type: 'text',
          title: 'Golurile întrerup peretele',
          body: [
            '**Ușa** e un gol în perete, cu foaia desenată deschisă. **Fereastra** e tot un gol, închis cu linii subțiri: marginile și sticla.',
            'Uită-te între living și bucătărie. Peretele se oprește, dar nu apare niciun arc. E o trecere fără ușă.',
          ],
          figure: { kind: 'plan', title: 'Aceiași pereți, cu uși și ferestre', upTo: 'goluri' },
        },
        {
          type: 'facts',
          title: 'Foaia ușii și golul din zid',
          rows: [
            { label: 'Baie, în magazin', value: 'foaie de 60 cm, gol de circa 70', note: 'O mașină de spălat are și ea cam 60 cm lățime. Verifici dacă trece pe ușă.' },
            { label: 'Dormitor, în magazin', value: 'foaie de 70 cm, gol de circa 80' },
            { label: 'Ce cere normativul NP 057', value: 'cel puțin 80 cm liberi', note: 'La ușile camerelor. La intrare, 90 cm. Pentru casele P și P+1 din mediul rural e doar recomandare. O foaie de 80 cere un gol de circa 90.' },
            { label: 'De unde vine diferența', value: 'tocul și spațiul de montaj', note: 'Golurile sunt repere de magazin. Înainte de zidire, verifici fișa ușii alese și lățimea liberă.' },
          ],
        },
        {
          type: 'estimate',
          question: 'Vrei la dormitor o foaie de ușă de 80 cm. Cât de lat lași golul în zid?',
          min: 60, max: 120, step: 1, unit: 'cm', answer: 90, tolerance: 3,
          why: 'Tocul și spuma de montaj cer cam 8-10 cm în plus. Dacă lași exact 80, ușa nu mai intră sau trebuie tăiat zidul.',
        },
        {
          type: 'scenario',
          situation: 'În holul de la etaj, ușa băii și ușa dormitorului se deschid amândouă spre hol. Pe plan, arcele lor se suprapun.',
          question: 'Ce faci?',
          options: [
            { text: 'Întorc una dintre uși, ca să se deschidă în cameră.', result: 'bun', outcome: 'Holul rămâne liber și nimeni nu lovește pe nimeni. Verifici doar ce mobilă stă în spatele ușii.' },
            { text: 'Schimb una cu o ușă glisantă.', result: 'merge', outcome: 'Rezolvă ciocnirea, dar izolează mai slab la zgomot. Dacă intră în perete, peretele trebuie gândit pentru ea.' },
            { text: 'Le las. Nu le deschide nimeni în același timp.', result: 'gresit', outcome: 'Se întâmplă în prima săptămână, dimineața. Mânerele lasă urme, iar cine iese din baie primește ușa în față.' },
          ],
        },
        {
          type: 'choice',
          question: 'Fereastra băii e desenată pe plan la fel ca una din living. De unde afli că stă sus, aproape de tavan?',
          options: [
            { text: 'Din grosimea liniilor.', correct: false, why: 'Grosimea arată ce e tăiat și ce se vede, nu la ce înălțime stă un lucru.' },
            { text: 'Din parapetul scris lângă ea.', correct: true, why: 'Parapetul e distanța de la podea la fereastră. O fereastră se notează complet cu lățime, înălțime și parapet.' },
            { text: 'Nu ai cum, planul nu spune.', correct: false, why: 'Desenul singur nu arată înălțimi, dar cifrele de lângă el da. Pentru siguranță te uiți și pe fațadă.' },
          ],
        },
        {
          type: 'text',
          title: 'Scara, văzută de sus',
          body: [
            'Fiecare linie e marginea unei trepte. **Săgeata** arată încotro urci. Scara casei-model e în formă de U: urci, te întorci sus, apoi continui înapoi. Treptele ei au cam 18,4 cm, peste recomandarea de 17,5, ca să încapă în plan.',
            'Desenul nostru arată scara întreagă. În multe proiecte, la parter e tăiată de o **linie frântă**, fiindcă planul taie casa pe la un metru. Restul treptelor îl găsești pe planul etajului.',
          ],
          figure: { kind: 'plan', title: 'Scara, lângă intrare', upTo: 'scara' },
        },
        {
          type: 'estimate',
          question: 'Scara casei-model ocupă 2,00 × 2,84 m. Câți metri pătrați îi rezervi pe plan, la fiecare nivel?',
          min: 1, max: 15, step: 0.1, unit: 'm²', answer: 5.7, tolerance: 0.5,
          why: '2,00 × 2,84 = 5,68 m². La parter e scara, la etaj e golul ei. De aceea cele două planuri trebuie să o arate în același loc.',
        },
        {
          type: 'match',
          question: 'Ce înseamnă fiecare semn?',
          pairs: [
            { left: 'Perete întrerupt, cu un arc', right: 'Ușă' },
            { left: 'Perete întrerupt, cu linii subțiri', right: 'Fereastră' },
            { left: 'Perete întrerupt, fără nimic', right: 'Trecere deschisă' },
            { left: 'Linii paralele, cu o săgeată', right: 'Scară' },
          ],
          why: 'Cu semnele astea patru citești aproape orice plan de locuință. Restul sunt cifre și mobilă.',
        },
      ],
      remember: [
        'Arcul ușii arată locul care trebuie să rămână liber.',
        'Golul din zid e cu circa 10 cm mai lat decât foaia ușii.',
        'Scara și golul ei stau în același loc pe ambele planuri.',
      ],
      sources: [
        { title: 'NP 057-02, normativul pentru locuințe: lățimea ușilor (Lege5)', url: 'https://lege5.ro/Gratuit/geztinrxgmya/siguranta-in-exploatare-normativ-3-cerinte-de-calitate-conditii-tehnice-criterii-si-niveluri-de-performanta-privind-proiectarea-constructiilor-de-locuinte?dp=geydsobugyytkmq' },
        { title: 'Hornbach, catalog de uși 2025: goluri de 68, 78 și 88 cm la tocul reglabil', url: 'https://media.hornbach.ro/hb/brochure/as.180637478.pdf' },
        { title: 'Hornbach: golul de zid și foaia de ușă', url: 'https://www.hornbach.ro/proiecte/ghidul-dimensiunilor-standard-golul-de-zid-vs-foaia-de-usa/' },
        { title: 'Ordinul Arhitecților: ghid practic pentru piesele desenate de bază, DTAC (2026)', url: 'https://oar.archi/wp-content/uploads/2026/06/Ghid-practic-pentru-piesele-desenate-de-baza-DTAC.pdf' },
        { title: 'EPFL: geometralul proiectului, tăietura la un metru (în franceză)', url: 'https://infoscience.epfl.ch/record/117049/files/P1_Le%20g%C3%A9om%C3%A9tral%20du%20projet%20d%27architecture.pdf' },
      ],
    },
    {
      id: 'proiect-cotele',
      title: 'Cum pui măsurile pe plan?',
      minutes: 10,
      goal: 'La final știi să citești și să scrii șiruri de cote și să prinzi singur o cotă greșită.',
      steps: [
        {
          type: 'choice',
          question: 'Planul e deja desenat la scară. De ce mai scrii și măsurile?',
          options: [
            { text: 'Ca să arate mai profesionist.', correct: false, why: 'Un plan plin de cifre fără rost e mai greu de citit. Fiecare cotă trebuie să folosească cuiva.' },
            { text: 'Ca nimeni să nu măsoare hârtia cu rigla.', correct: true, why: 'Hârtia se micșorează la tipărire, iar o linie are și ea grosime. La 1:50, o eroare de 1 mm înseamnă 5 cm în casă.' },
            { text: 'Pentru că programul le pune automat.', correct: false, why: 'Programul le poate pune, dar tu alegi care contează. Și cotele automate se verifică.' },
          ],
        },
        {
          type: 'text',
          title: 'Cotele merg în șiruri',
          body: [
            'Un **șir de cote** e o linie împărțită în bucăți, cu măsura fiecăreia. Aproape de casă stau bucățile mici. Mai în afară stă totalul.',
            'Citește desenul de jos: 6,00 e livingul, 4,00 e bucătăria, până la axul peretelui dintre ele. Sub ele, 10,80 e casa întreagă, cu pereții exteriori.',
            'În planurile de arhitectură, măsurile se scriu de obicei în metri. La zidărie și beton întâlnești și centimetri.',
          ],
          figure: { kind: 'plan', title: 'Două șiruri jos, două în stânga', upTo: 'cote' },
        },
        {
          type: 'estimate',
          question: 'În stânga scrie 3,90 și 4,10, iar mai în afară 8,80. Cât de gros e un perete exterior?',
          min: 5, max: 100, step: 5, unit: 'cm', answer: 40, tolerance: 2,
          why: '3,90 + 4,10 = 8,00 m la interior. Până la 8,80 mai sunt 80 cm, împărțiți la doi pereți. Așa afli o măsură care nu e scrisă nicăieri.',
        },
        {
          type: 'facts',
          title: 'Ce cifre întâlnești',
          rows: [
            { label: 'O cifră pe o linie', value: '4,10', note: 'Distanța dintre două semne, în metri.' },
            { label: 'Două cifre la o ușă', value: '90 / 210', note: 'Lățimea și înălțimea golului. Forma notării diferă de la un birou la altul, deci caută legenda.' },
            { label: 'O cifră în plus la fereastră', value: 'parapetul', note: 'Cât e de la podea până la fereastră.' },
            { label: 'Cotă de nivel', value: '±0,00', note: 'Pardoseala parterului. O valoare cu minus e mai jos, de exemplu terenul.' },
          ],
        },
        {
          type: 'estimate',
          question: 'Un șir interior spune 3,20 + 2,60 + 4,40. Totalul scris lângă el e 10,00 m. Cu câți centimetri nu se potrivesc?',
          min: 0, max: 60, step: 5, unit: 'cm', answer: 20, tolerance: 2,
          why: '3,20 + 2,60 + 4,40 = 10,20 m. Una dintre cifre e greșită și nu știi care. Adunarea șirului e cea mai ieftină verificare din tot proiectul.',
        },
        {
          type: 'scenario',
          situation: 'Mâine se trasează casa pe teren. În seara asta observi că un șir de cote dă cu 20 cm mai mult decât totalul.',
          question: 'Ce faci?',
          options: [
            { text: 'Împart diferența la cele trei camere.', result: 'gresit', outcome: 'Acum toate trei pot fi greșite. Peretele de sus nu mai cade peste cel de jos, iar scara nu mai încape.' },
            { text: 'Sun proiectantul și amân trasarea până corectează planșa.', result: 'bun', outcome: 'Pierzi o zi. Primești o planșă corectată, cu dată nouă, și toți lucrează după aceeași cifră.' },
            { text: 'Compar cu celelalte planșe, ca să văd care cifră e greșită.', result: 'merge', outcome: 'Un pas bun, care scurtează discuția. Dar corectura o face tot proiectantul, altfel rămân două versiuni pe șantier.' },
          ],
        },
        {
          type: 'estimate',
          question: 'Livingul casei-model are 6,00 × 4,10 m. Câți metri pătrați sunt?',
          min: 5, max: 50, step: 0.1, unit: 'm²', answer: 24.6, tolerance: 0.6,
          why: '6,00 × 4,10 = 24,6 m². Dacă pe plan scrie altă suprafață decât iese din cote, întrebi. Una dintre ele a rămas dintr-o variantă veche.',
        },
        {
          type: 'text',
          title: 'Fiecare cameră primește nume și suprafață',
          body: [
            'Fără nume, un plan e un labirint. Cu nume și suprafață vezi imediat ce e mare și ce e mic. Aici holul are 25 m² cu tot cu scară, mai mult decât livingul. E un semn de întrebare.',
            'Pe desenul nostru, suprafețele sunt socotite până la axul pereților interiori. Suprafața utilă adevărată, fără pereți, e puțin mai mică.',
          ],
          figure: { kind: 'plan', title: 'Parterul, cu nume și suprafețe', upTo: 'nume' },
        },
        {
          type: 'order',
          question: 'Pui cotele pe un plan. Mergi dinspre casă spre exterior, apoi verifici. Care e ordinea?',
          items: ['Ușile și ferestrele', 'Camerele și pereții', 'Lungimea totală a casei', 'Aduni fiecare șir și compari cu totalul'],
          why: 'Cotele mici stau lângă ce măsoară, iar totalul stă la margine, unde se vede. Liniile de cotă nu se intersectează. Adunarea vine mereu la final.',
        },
      ],
      remember: [
        'Bucățile unui șir trebuie să dea exact totalul.',
        'Pe șantier se lucrează după cifra scrisă, nu după riglă.',
        'O cotă greșită o corectează proiectantul, pe o planșă nouă.',
      ],
      sources: [
        { title: 'Ordinul Arhitecților: ghid practic pentru piesele desenate de bază, DTAC (2026)', url: 'https://oar.archi/wp-content/uploads/2026/06/Ghid-practic-pentru-piesele-desenate-de-baza-DTAC.pdf' },
        { title: 'UPT, curs de desen tehnic: cotarea în construcții', url: 'https://www.ct.upt.ro/studenti/cursuri/ciutina/GADT__C5a_DT.pdf' },
        { title: 'Legea locuinței 114/1996: ce intră în suprafața utilă', url: 'https://lege5.ro/Gratuit/ge3dgmru/legea-locuintei-nr-114-1996' },
      ],
    },
    {
      id: 'proiect-verifici-planul',
      title: 'Cum verifici un plan și îl desenezi singur?',
      minutes: 18,
      goal: 'La final știi să treci un plan prin mobilă, lumină, uși și apă și să desenezi singur parterul unei case mici.',
      steps: [
        {
          type: 'choice',
          question: 'Planul are pereți, uși și cote corecte. Cum afli dacă se poate trăi în el?',
          options: [
            { text: 'Compari suprafețele cu ale altei case.', correct: false, why: 'O cameră de 14 m² poate fi foarte bună sau de nemobilat. Contează forma ei și unde stau ușile.' },
            { text: 'Desenezi mobila la mărimea ei reală.', correct: true, why: 'Patul, masa și dulapul au măsuri cunoscute. Dacă nu încap pe hârtie, nu încap nici în casă.' },
            { text: 'Aștepți să fie gata zidurile.', correct: false, why: 'Atunci o vezi foarte bine, dar o ușă mutată costă bani. Pe hârtie costă o radieră.' },
          ],
        },
        {
          type: 'text',
          title: 'Mobila arată ce ascund cifrele',
          body: [
            'Desenezi subțire doar mobila mare: pat, canapea, masă, dulapuri, blat, obiecte de baie. Apoi mergi cu degetul prin casă, de la o ușă la alta.',
            'În casa-model, canapeaua are loc de trecere în spate, iar masa stă aproape de bucătărie. În baie, ușa se deschide fără să atingă lavoarul.',
          ],
          figure: { kind: 'plan', title: 'Planul complet, cu mobilă', upTo: 'mobila' },
        },
        {
          type: 'estimate',
          question: 'Baia casei-model are 1,80 m lățime pe plan. Vasul de toaletă iese cam 65 cm din perete. Câți centimetri rămân liberi în fața lui?',
          min: 20, max: 160, step: 5, unit: 'cm', answer: 115, tolerance: 10,
          why: '180 - 65 = 115 cm, minus câțiva centimetri de perete și faianță. Ai nevoie de minimum 60 cm, deci stai bine.',
        },
        {
          type: 'facts',
          title: 'Cinci verificări, cu cifre',
          rows: [
            { label: 'Holul', value: 'minim 1,20 m lățime', note: 'Din anexa la Legea 114/1996.' },
            { label: 'Trecerile printre mobile', value: '80-90 cm', note: 'Pe un traseu rar poți coborî la 60 cm.' },
            { label: 'Lumina', value: 'ferestre de 15-20% din pardoseală', note: 'Reper orientativ. Sub 10% camera e întunecată.' },
            { label: 'Camera de zi și dormitorul', value: 'minim 18 și 12 m²', note: 'Pentru două persoane, din aceeași lege. Confortabil înseamnă mai mult.' },
            { label: 'Ușile', value: 'un metru liber la fiecare', note: 'Reper simplu pentru schiță: atât mătură o ușă obișnuită.' },
          ],
        },
        {
          type: 'match',
          question: 'Ai găsit o problemă pe plan. Cum o repari?',
          pairs: [
            { left: 'Dormitor fără fereastră', right: 'Îl muți la un perete exterior' },
            { left: 'Două uși care se lovesc', right: 'Întorci una dintre ele' },
            { left: 'Hol de un metru', right: 'Muți peretele, până la 1,20 m' },
            { left: 'Cote care nu dau totalul', right: 'Aduni șirul, bucată cu bucată' },
          ],
          why: 'Toate se rezolvă pe hârtie în câteva minute. Pe șantier, fiecare înseamnă demolat, materiale și zile pierdute.',
        },
        {
          type: 'scenario',
          situation: 'În casa-model, baia de la parter e într-un colț, iar camera tehnică în colțul opus. Baia de la etaj stă chiar deasupra camerei tehnice.',
          question: 'Ce schimbi pe plan?',
          options: [
            { text: 'Nimic. Instalatorul găsește un traseu.', result: 'gresit', outcome: 'Găsește, dar lung. Scurgerea are nevoie de pantă, iar panta cere înălțime în pardoseală pe toată lungimea holului.' },
            { text: 'Las baia acolo și cer un traseu separat de scurgere.', result: 'merge', outcome: 'Se poate, mai ales la parter, unde țeava coboară direct în pământ. Plătești însă două trasee și aștepți mai mult apa caldă.' },
            { text: 'Mut baia lângă camera tehnică, sub baia de la etaj.', result: 'bun', outcome: 'Apa caldă ajunge repede, iar cele două băi folosesc aceeași coloană. Holul se rearanjează, deci refaci și ușile.' },
          ],
        },
        {
          type: 'lab',
          title: 'Desenează parterul unei case mici',
          lab: 'plan',
          mission: 'Ai o casă de 9 × 7 m pentru două persoane. Fă living, bucătărie, dormitor, baie și hol, pune uși și ferestre, apoi completează cotele de jos. Oprește-te când trec toate verificările.',
        },
        {
          type: 'choice',
          question: 'Planul tău trece toate verificările din laborator. Poți construi după el?',
          options: [
            { text: 'Da, dacă îl desenez frumos la scară.', correct: false, why: 'Desenul frumos nu spune ce fundație cere terenul tău și nici dacă pereții țin la cutremur.' },
            { text: 'Nu. E un punct de pornire bun pentru arhitect.', correct: true, why: 'Arhitectul și inginerii adaugă structura, instalațiile, terenul și regulile locului. Tu vii la prima întâlnire știind ce vrei.' },
            { text: 'Da, dar numai pentru o casă fără etaj.', correct: false, why: 'Și casa pe un nivel are nevoie de autorizație și de un proiect făcut de specialiști.' },
          ],
        },
        {
          type: 'order',
          question: 'De la foaia goală la discuția cu arhitectul. Care e drumul?',
          items: ['Scara și foaia', 'Pereții, cu grosimea lor', 'Ușile, ferestrele și scara', 'Cotele și numele camerelor', 'Mobila și verificarea', 'Discuția cu arhitectul'],
          why: 'Fiecare strat se sprijină pe cel dinainte. Când verificarea găsește o problemă, te întorci la strat și refaci de acolo.',
        },
      ],
      remember: [
        'Mobila desenată la mărimea reală arată dacă planul funcționează.',
        'Holul are minimum 1,20 m, iar fiecare ușă are locul ei liber.',
        'Camerele cu apă stau aproape una de alta sau una peste alta.',
      ],
      sources: [
        { title: 'Legea locuinței 114/1996, anexa 1: suprafețe minime și lățimea holului', url: 'https://lege5.ro/Gratuit/ge3dgmru/legea-locuintei-nr-114-1996' },
        { title: 'Ordinul Arhitecților: ghid practic pentru piesele desenate de bază, DTAC (2026)', url: 'https://oar.archi/wp-content/uploads/2026/06/Ghid-practic-pentru-piesele-desenate-de-baza-DTAC.pdf' },
        { title: 'Legea 50/1991 privind autorizarea construcțiilor', url: 'https://legislatie.just.ro/Public/DetaliiDocument/1515' },
      ],
    },
  ],
  glossary: [
    { term: 'Plan', def: 'Desenul casei tăiate orizontal și privite de sus.' },
    { term: 'Secțiune', def: 'Desenul casei tăiate vertical, care arată înălțimi și straturi.' },
    { term: 'Fațadă', def: 'Vederea dreaptă a unei laturi exterioare, fără perspectivă.' },
    { term: 'Cotă', def: 'O dimensiune scrisă pe desen sau o înălțime față de ±0,00.' },
    { term: 'Scară de desen', def: 'De câte ori e micșorată realitatea pe hârtie. La 1:50, de cincizeci de ori.' },
    { term: 'Suprafață utilă', def: 'Suprafața pe care calci, fără pereți.' },
    { term: 'Suprafață construită', def: 'Amprenta unui nivel, cu tot cu pereți.' },
    { term: 'BIM', def: 'Model digital în care obiectele au informații: materiale, straturi, cantități.' },
    { term: 'DWG', def: 'Formatul de fișier folosit de AutoCAD, pe care îl schimbă între ei proiectanții.' },
    { term: 'Parapet', def: 'Peretele de sub fereastră, de la pardoseală la glaf.' },
    { term: 'Podest', def: 'Platforma plată dintre două rampe de scară.' },
    { term: 'Coloană', def: 'Țeava verticală comună prin care coboară canalizarea de la mai multe băi.' },
  ],
}

export default m
