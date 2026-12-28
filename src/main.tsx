import '@fontsource-variable/geologica/wght.css'
import { createRoot } from 'react-dom/client'

/** Telefon: se atinge cu degetul și are o latură prea mică pentru casa 3D. Un calculator cu fereastra îngustă nu intră aici. */
const telefon = matchMedia('(pointer: coarse) and (max-width: 700px), (pointer: coarse) and (max-height: 500px)').matches
// Fiecare se încarcă separat, ca telefonul să nu descarce casa 3D și lecțiile.
// Ordinea contează, și între ramuri: stilurile paginilor, apoi base.css, apoi pagina de telefon.
const pagina = !telefon
  ? Promise.all([import('./App.tsx'), import('./styles/base.css')]).then(([m]) => m.App)
  : Promise.all([import('./styles/base.css'), import('./pages/Telefon.tsx')]).then(([, m]) => m.default)
void pagina.then(Pagina => createRoot(document.getElementById('root')!).render(<Pagina />))
