# Prispa

Platformă web în română, doar pentru desktop: generează case 3D și învață un începător cum se construiește o casă.

Răspunde în limba utilizatorului; textele platformei rămân în română. Termenii de project management rămân în engleză. Când menționezi un issue, spune și ce este.

## Citește puțin
- Din Linear, citește doar proiectul Prispa, «Context și decizii» și issue-ul tău. Lista de issue-uri o deschizi doar când alegi ce urmează sau creezi unul.
- Caută întâi în cod, apoi citește doar liniile de care ai nevoie. O lecție întreagă poate trece de 10.000 de tokeni.

## Cum lucrezi
Fără Linear, spune-mi și oprește-te.
1. Nu crea issue-uri fără aprobarea utilizatorului. Dacă munca nu are issue sau găsești altceva de făcut, spune în chat și întreabă. Orice issue are priority și dificultate (0-7, în Estimate); ce urmează se alege după amândouă.
2. Pune-l In Progress. Lucrează pe ramura ta, doar în aria ta. Fișierele comune (`types.ts`, `package.json`, `src/ui/kit.tsx`) se schimbă doar la nevoie, în commituri mici.
3. Înainte de commit: `npx tsc --noEmit`, `npm test`, `npm run check:content`, `npm run build`.
4. Pe `main` se intră doar prin pull request, cu `Ref DEN-12` (numărul tău) în descriere. Fără număr în titlu sau în ramură și fără `Fixes`: Linear ar pune Done prea devreme.
5. După ce trec verificările, fă tu merge (squash), fără să aștepți. Dacă pică, repară întâi.
6. Comentează în issue ce ai schimbat și pune Done. Dacă a rămas ceva, rămâne In Progress.

## Unde e fiecare lucru
- `src/content/`: lecții (`modules/`), materiale, comparații; contractul e în `types.ts`
- Lecțiile plătite: `src/content/platite/`, câte un fișier de modul. Apar închise în listă, ca și laboratoarele plătite; `#lectii-verificare` arată butonul Gratuit/Plătit (`src/lib/plan.ts`). Ce se numără și ce urmează: `src/lib/drum.ts`. Desenele: fișierul modulului din `src/ui/desene/`, în `pics`, cu nume care încep cu id-ul modulului (`fundatie-beton`)
- `src/engine/`: generatorul, planul, costurile. `src/house/`: casa 3D, planul cotat
- `src/labs/`: laboratoarele. `src/pages/`, `src/ui/`: paginile, exercițiile
- Plata: `server/plata.ts` (vorbește cu Stripe) și `src/lib/plata.ts` (pagina). Merge doar în `npm run dev`, cu `STRIPE_SECRET_KEY` de test în `.env.local`; cheile reale sunt refuzate
- Adresa site-ului se schimbă doar în `src/lib/adresa.ts`. Titlul și descrierea fiecărei pagini: `src/lib/pagini.ts`; build-ul scrie câte un fișier pentru fiecare adresă și sitemap-ul
- Imaginile materialelor: `src/lib/textures.ts`, `src/pages/materiale/looks.ts`

## Reguli
- Nu schimba id-urile lecțiilor, nici ordinea, numărul sau tipul pașilor: de ele ține progresul salvat (`temelie.v1`, cheia păstrează numele vechi).
- Texte: diacritice, propoziții scurte, fără linii lungi, săgeți sau emoji. Orice cifră, lege sau preț are sursă în `sources` sau e spusă ca estimare.
- Costurile din `src/engine/estimate.ts` și laboratoarele spun același lucru ca lecțiile.
- Design: gri de studio, panouri de sticlă, cifre mari subțiri, galben la selecție, accent portocaliu, raze X pe fundal închis.
- Culori: portocaliu plin doar pentru „aici ești sau de aici începi”, galben ce a ales omul, verde gata sau inclus, roșu greșit, negru butonul principal și controlul pornit.
- Butoane, din `kit.tsx`: un singur `solid` pe ecran, restul `soft`, `line` pentru ce e rar. La hover, controalele iau doar `--gri`; lumina de sub cursor e a cardurilor: `lit`, iar pe cele mari `lit--big`.
- Titlul paginii: 52 px, sau `h1--l` (76 px) pe paginile cu liste. Titlurile și cifrele mari au grosimea 250. Colțuri: `--r-small`, `--r-card`, `--r-panel`. Umbra de hover: `--shadow-up`. Portocaliul plin: `warm`.
- Imagini: doar cu licență liberă, salvate în proiect, cu autor și licență. Pinterest și Dribbble sunt doar inspirație. Din cărți se iau idei, nu text.
- `three` rămâne sub 0.188, cerut de postprocessing.
- Fără documentație lungă.
