# Stadiu, 25 decembrie 2026

**Gata, pe `main`:** generatorul 3D, 57 de lecții, 79 de materiale, 24 de comparații, 6 laboratoare, dicționar, recapitulare. Rulează la https://denniszamfir.github.io/building-real-estate/ și se actualizează la fiecare push pe `main`.

| Arie | Ramură | Fișiere | Stare și pasul următor |
|---|---|---|---|
| Acuratețe | `verificare-continut` | `src/content/` | Început: 22 de fișiere corectate parțial, neverificate cap-coadă. Regulile sunt în `lucru/VERIFICARE.md`, ce s-a verificat în `lucru/registru-*.md`. Rămân restul lecțiilor, `incalzire.ts`, `interior.ts`, apoi alinierea costurilor și a laboratoarelor. |
| Materiale foto | de creat | `src/lib/textures.ts`, `src/pages/materiale/`, `src/house/materials.ts`, `public/` | Doar surse alese. Texturi CC0 de la Poly Haven și ambientCG; obiecte (cabluri, țevi, centrale) din categoriile Wikimedia Commons, cu licența de pe pagina fișierului. API-ul Commons refuză rețeaua din cloud, paginile de categorie merg. |
| Case din Pinterest | de creat | `src/house/`, `src/engine/` | Board-ul Architecture: case nordice de munte, tablă fălțuită neagră, piatră naturală, streșini din lemn cald, fronton de sticlă, terasă, coș de piatră, vedere explodată. De adăugat ca stiluri. |
| Interior | de creat | `src/content/modules/interior.ts`, `src/content/materials/interior.ts` | De comparat cu cartea „The Interior Design Handbook”, Frida Ramstedt. Doar idei și cifre, cu cuvintele noastre. |

## Texturi alese (Poly Haven, dacă nu scrie altfel)
Cărămidă `red_brick`, beton `concrete_wall_008`, șapă `brushed_concrete`, EPS `polystyrene`, OSB `oriented_strand_board`, lemn `raw_plank_wall`, țiglă `clay_roof_tiles_03`, bitum `bitumen`, piatră `stacked_stone_wall` și `rustic_stone_wall`, tencuială `plastered_wall`, lut `patterned_clay_plaster`, parchet `herringbone_parquet`, `laminate_floor_02`, `wood_floor`, furnir `oak_veneer_01`, `walnut_veneer`, gresie `granite_tile`, `marble_01`, pământ `excavated_soil_wall`, pietriș `gravel_floor`, nisip `playground_sand`. ambientCG: `SolarPanel003`, `Rubber004`, `Metal009`, `Chipboard006`, `WoodChips003`.
