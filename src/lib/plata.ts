import type { Eroare } from '../../server/plata.ts'
import { BASE } from './adresa.ts'
import { setPaid } from './plan.ts'

/** Plata merge doar în `npm run dev`, cu bani de probă. Site-ul publicat nu are încă server, deci acolo „Cumpără” spune că nu e disponibilă. */
export const PLATA = import.meta.env.DEV
export type Stare = 'nimic' | 'indisponibila' | 'deschid' | 'verific' | 'anulata' | 'neplatita' | Eroare

const API = `${BASE}api/plata`, KEY = 'prispa.plata'
const cere = async <T>(url: string, init?: RequestInit): Promise<T | { eroare: Eroare }> => {
  try { return await (await fetch(url, init)).json() } catch { return { eroare: 'stripe' } }
}
/** Plata făcută în fila asta. Când sunt gata conturile, o ține minte contul. */
const facuta = () => { try { return sessionStorage.getItem(KEY) } catch { return null } }
const tine = (id: string | null) => { try { if (id) sessionStorage.setItem(KEY, id); else sessionStorage.removeItem(KEY) } catch { /* fără stocare */ } }

/** Ce scrie în adresă după întoarcerea de la Stripe: numărul plății sau „anulata”. */
export const intors = (search = location.search) => new URLSearchParams(search).get('plata')

/** Deschide pagina Stripe. Întoarce ceva doar când nu a reușit. */
export async function cumpara(): Promise<Stare> {
  const r = await cere<{ url: string }>(API, { method: 'POST' })
  if ('eroare' in r) return r.eroare
  location.assign(r.url)
  return 'deschid'
}

/** Deschide varianta completă doar dacă Stripe spune că s-a plătit. */
export async function confirma(id: string): Promise<Stare> {
  const r = await cere<{ platit: boolean }>(`${API}?sesiune=${encodeURIComponent(id)}`)
  if ('eroare' in r) return r.eroare
  if (r.platit) { tine(id); setPaid(true) }
  return r.platit ? 'nimic' : 'neplatita'
}

/** Dacă banii au fost dați înapoi, varianta completă se închide. O eroare de rețea nu închide nimic. */
export async function reverifica() {
  const id = facuta()
  if (id && await confirma(id) === 'neplatita') { tine(null); setPaid(false) }
}
