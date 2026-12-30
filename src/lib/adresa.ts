/**
 * Adresa site-ului, întreagă și cu „/” la capăt. E singurul loc unde se schimbă când se mută pe alt domeniu:
 * de aici vin calea fișierelor (`base` din vite.config.ts), adresele din pagini și sitemap-ul.
 */
export const SITE = 'https://denniszamfir.github.io/building-real-estate/'
export const BASE = new URL(SITE).pathname
/** Imaginea care apare când trimiți un link: casa 3D din aplicație, desfăcută. 1200 x 630 px, cât cer rețelele sociale. */
export const IMAGINE = { url: `${SITE}prispa.jpg`, width: 1200, height: 630, alt: 'Casă 3D desfăcută pe bucăți, de la teren la acoperiș, lângă textul: Înveți cum se construiește o casă' }
