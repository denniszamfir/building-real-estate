/**
 * Adresa site-ului, întreagă și cu „/” la capăt. E singurul loc unde se schimbă când se mută pe alt domeniu:
 * de aici vin calea fișierelor (`base` din vite.config.ts), adresele din pagini și sitemap-ul.
 */
export const SITE = 'https://denniszamfir.github.io/building-real-estate/'
export const BASE = new URL(SITE).pathname
