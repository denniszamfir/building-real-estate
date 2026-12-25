# Status, 25 decembrie 2026

**Gata, pe `main`:** generatorul 3D, 57 de lecții, 79 de materiale, 24 de comparații, 6 laboratoare, dicționar, recapitulare. Lecțiile, materialele și comparațiile au fost verificate (fără interior; ce a rămas nesigur e în registre), iar costurile și laboratoarele sunt aliniate cu ele. 18 materiale și casa 3D au fotografii reale, iar țeava de cupru o imagine generată cu AI. Rulează la https://denniszamfir.github.io/building-real-estate/ și se actualizează la fiecare push pe `main`.

**Dificultate**, de la 1 la 10, după câți tokeni ar consuma. E o estimare: verificarea unei jumătăți din lecții a luat 220.000-350.000 de tokeni.
1-2: sub 100.000. 3-4: 100.000-250.000. 5-6: 250.000-500.000. 7-8: 500.000-1.000.000. 9-10: peste 1.000.000, în mai multe chaturi.

| Arie | Dificultate | Ramură | Fișiere | Stare și pasul următor |
|---|---|---|---|---|
| Case din Pinterest | 7 | de creat | `src/house/`, `src/engine/`, `src/pages/Casa.tsx` | Următoarea. Stil „Nordic de munte”: două ape, tablă fălțuită neagră, uneori coborâtă pe pereții lungi, fronton de sticlă cu montanți negri, streșini adânci cu lemn cald dedesubt, volume și coș de piatră, terasă cât casa, balcon acoperit cu balustradă de sticlă, tavan de lemn pe pantă. Vedere explodată. Casa în A și cea cu o apă foarte înclinată rămân pentru mai târziu, cer alt plan. |
| Planul casei, de la zero | 5 | `claude/tender-mayer-m8x3j5` | `src/content/modules/proiect.ts`, `src/house/Plan2D.tsx`, `PlanSheet.tsx`, `ModelFurniture.tsx`, `src/labs/Schita.tsx`, `schita.ts` | Gata pe ramură, de unit în `main`. 5 lecții noi la sfârșitul modulului `proiect` (62 în total) și laboratorul `plan`, al 7-lea. |
| Interior | 4 | de creat | `src/content/modules/interior.ts`, `src/content/materials/interior.ts` | De verificat și de comparat cu cartea din `resurse/`. Doar idei și cifre, cu cuvintele noastre. |
| Materiale foto | 4 | de creat | `src/pages/materiale/looks.ts`, `src/lib/credite.ts`, `src/assets/foto/` | Pentru mai târziu. 60 de materiale au încă desen: izolațiile, ferestrele, electricele, sanitarele, încălzirea și o parte din zidărie, acoperiș și finisaje. O poză nouă: fișierul în `src/assets/foto/`, creditul în `credite.ts`, `photo` în `looks.ts` (`cover: true` la obiecte). Imaginile generate cu AI sunt bune, marcate cu `ai: true`. Obiecte: categoriile Wikimedia Commons, imaginile de pe `upload.wikimedia.org`. |
| Acuratețe, rest | 3 | de creat | `lucru/registru-*.md` | Ce scrie „neverificat” sau „neconfirmat” în registre: mai ales prețuri (cupru, fose, CLT, piatră, acoperiș), adâncimi de îngheț pe orașe, textele oficiale I7, C 58, NP 063. |

### Planul casei, de la zero
- Figura `{ kind: 'plan', title, upTo }` desenează casa-model (`MODEL_HOUSE`, 10,80 × 8,80 m) până la un strat din `PLAN_LAYERS`. Cifrele ei sunt scrise în lecții, deci nu se schimbă, iar mobila din `ModelFurniture.tsx` se potrivește doar pe ea.
- Regulile laboratorului sunt în `checkPlan`. Minimele vin din anexa 1 la Legea 114/1996, pentru 2 persoane în 2 camere.
- De verificat la sursă: lățimile ușilor (ghid Hornbach) și cursurile UPT și UTCN au fost găsite prin căutare, paginile nu s-au putut deschide de aici.
- „Case din Pinterest” schimbă și ea `src/house/`: pornește după ce ramura asta ajunge în `main`.

## Idei pentru mai târziu
Niciuna nu e începută. Câte un chat și o ramură pentru fiecare.

| Idee | Dificultate | De ce |
|---|---|---|
| **Casa după alegerile tale** (detalii mai jos) | 10 | alegi ce casă vrei, apoi vezi cum se construiește |
| Compară două case una lângă alta: cost, căldură, suprafață | 5 | se vede ce schimbă o decizie |
| Dosarul casei în PDF: plan, costuri, materiale, etape | 5 | merge la arhitect sau la constructor |
| Listă de verificare pe șantier, pentru fiecare etapă | 4 | lecțiile devin utile și când construiești |
| Mută progresul pe alt calculator, printr-un fișier | 2 | acum rămâne doar în browser |
| Parcurgere ca începător, de la prima pagină la prima lecție | 3 | arată ce e neclar înainte să adăugăm altele |
| Casa în A și casa cu o apă foarte înclinată | 8 | apar pe board, dar cer alt plan al camerelor |

### Casa după alegerile tale
Utilizatorul descrie casa, iar platforma o generează și arată cum se construiește. „Generează altă casă” rămâne pentru inspirație. De discutat cu utilizatorul înainte de cod.

- **Ce alege:** niveluri, dormitoare, băi, birou, cămară, bucătărie deschisă sau închisă; garaj, terasă, curte și mărimea ei; stilul; mărimea sau bugetul.
- **Ce primește:** 2-3 variante de plan, cu suprafață și cost, din care alege una. Dacă alegerile nu încap, i se spune ce nu încape și ce poate schimba.
- **Apoi:** aceeași casă trece prin etapele construcției, cu lecțiile legate de alegerile făcute.
- **Partea grea:** `src/engine/plan.ts` are azi câte o împărțire fixă a camerelor pentru parter și pentru etaj. Trebuie un generator de plan care pornește de la lista de camere și păstrează testele: camere fără suprapuneri, acces din hol, lumină naturală.
- **Pe bucăți:** 1) alegerile și planul pentru numărul de camere; 2) garaj, terasă, curte; 3) stilurile, după casele nordice; 4) variante și buget.

## Texturi alese (Poly Haven, dacă nu scrie altfel)
Cărămidă `red_brick`, beton `concrete_wall_008`, șapă `brushed_concrete`, EPS `polystyrene`, OSB `oriented_strand_board`, lemn `raw_plank_wall`, țiglă `clay_roof_tiles_03`, bitum `bitumen`, piatră `stacked_stone_wall` și `rustic_stone_wall`, tencuială `plastered_wall`, lut `patterned_clay_plaster`, parchet `herringbone_parquet`, `laminate_floor_02`, `wood_floor`, furnir `oak_veneer_01`, `walnut_veneer`, gresie `granite_tile`, `marble_01`, pământ `excavated_soil_wall`, pietriș `gravel_floor`, nisip `playground_sand`. ambientCG: `SolarPanel003`, `Rubber004`, `Metal009`, `Chipboard006`, `WoodChips003`.
