# Prispa

Platformă web în română, doar pentru desktop, care generează case 3D și învață un începător cum se construiește o casă. Răspunde în limba în care e scris mesajul utilizatorului. Textele platformei rămân în română. Când menționezi un issue, spune și ce este, nu doar numărul. Termenii de project management rămân în engleză și când vorbim în română: issue, milestone, backlog, priority, pull request, merge.

Statusul, sarcinile și deciziile sunt în Linear, proiectul Prispa.
Înainte să începi, citește proiectul, «Context și decizii» și issue-ul.
Nu crea issue-uri fără aprobarea utilizatorului. Dacă munca nu are issue sau găsești altceva de făcut, spune în chat și întreabă. La început: In Progress.
La final: deschide pull request, iar după ce trec verificările fă tu merge (squash), fără să aștepți utilizatorul. Dacă pică, repară întâi. Apoi comentariu cu ce ai schimbat și Done, pus tot de tine. Dacă a rămas ceva din issue, rămâne In Progress.
În descrierea pull request-ului scrie `Ref DEN-12`, cu numărul issue-ului. Nu pune numărul în titlu sau în numele ramurii și nu scrie `Fixes`: Linear ar pune Done la merge chiar dacă mai e de lucru.
Fiecare issue are priority și dificultate, de la 0 la 7, în câmpul Estimate. Când creezi un issue, pune-le pe amândouă. Ce urmează se alege după amândouă.
Dacă Linear nu e disponibil, spune-mi și oprește-te.

## Comenzi
`npm install`, `npm run dev`. Înainte de orice commit: `npx tsc --noEmit`, `npm test`, `npm run check:content`, `npm run build`. `npm run build:local` face `Prispa.html`, care se deschide cu dublu clic.

## Unde e fiecare lucru
- `src/content/`: lecții (`modules/`), materiale, comparații, `energie.json`; contractul e în `types.ts`
- `src/engine/`: generatorul, planul, costurile. `src/house/`: casa 3D și planul cotat
- `src/labs/`: laboratoarele. `src/pages/`, `src/ui/`: paginile și exercițiile
- `src/lib/textures.ts`, `src/pages/materiale/looks.ts`: imaginile materialelor

## Reguli
- Progresul salvat (`temelie.v1` în localStorage, cheia rămâne cu numele vechi) ține de id-ul lecției și poziția pasului. Nu schimba id-uri, ordinea, numărul sau tipul pașilor.
- Textele: diacritice corecte, propoziții scurte, fără linii lungi, fără săgeți, fără emoji. Orice cifră, lege sau preț are sursă reală în `sources` sau e spusă ca estimare.
- Costurile din `src/engine/estimate.ts` și valorile din laboratoare trebuie să spună același lucru ca lecțiile.
- Design: gri de studio, panouri de sticlă, cifre mari subțiri, galben pentru selecție, portocaliu ca accent, raze X pe fundal închis.
- Imagini: doar cu licență liberă, salvate în proiect, cu autorul și licența notate. Pinterest și Dribbble sunt inspirație, nu surse de fișiere. Din cărți se iau idei, nu text.
- `three` rămâne sub 0.188, cerut de postprocessing.
- Fără documentație lungă.

## Mai multe conversații în paralel
Pe `main` se intră doar prin pull request, cu verificările trecute. Fiecare conversație lucrează pe ramura ei și atinge doar aria ei. Fișierele comune (`types.ts`, `package.json`, `src/ui/kit.tsx`) se schimbă doar dacă e nevoie, în commituri mici.
