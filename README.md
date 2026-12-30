# Prispa

Generezi o casă, o desfaci strat cu strat și înveți cum se construiește. Pentru desktop.

Deschide-o în browser: https://denniszamfir.github.io/building-real-estate/

```bash
npm install
npm run dev
```

Ai nevoie de Node.js 22 sau mai nou. După `npm run dev`, deschide în browser adresa afișată, de obicei http://localhost:5173/building-real-estate/.

Fără instalare: `npm run build:local` face `dist-local/Prispa.html`, un singur fișier care se deschide cu dublu clic.

`npm run build` scoate un site static în `dist/`, pentru adresa din `src/lib/adresa.ts`. Dacă muți site-ul pe alt domeniu, o schimbi doar acolo. La fiecare push pe `main`, `.github/workflows/pages.yml` îl publică pe GitHub Pages (o dată: Settings, Pages, Source: GitHub Actions).

Lecțiile, materialele și prețurile sunt în `src/content/`. După ce le modifici, rulează `npm run check:content`. Costurile și valorile tehnice sunt orientative, din decembrie 2026, și nu țin loc de proiect.
