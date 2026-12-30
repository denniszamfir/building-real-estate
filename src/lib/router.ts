import { useSyncExternalStore } from 'react'
import { BASE } from './adresa.ts'

/** Adrese adevărate: `/lectie/pereti-caramida-sau-bca/`. În fișierul din `build:local` nu există server, deci acolo rămân cu `#`. */
export type Route =
  | { page: 'start' | 'casa' | 'lectii' | 'materiale' | 'comparatii' | 'laborator' | 'dictionar' | 'preturi' | 'date-si-limite' }
  | { page: 'lectie' | 'material' | 'comparatie' | 'lab'; id: string }

const WITH_ID = ['lectie', 'material', 'comparatie', 'lab'] as const
const PLAIN = ['start', 'casa', 'lectii', 'materiale', 'comparatii', 'laborator', 'dictionar', 'preturi', 'date-si-limite'] as const
const LOCAL = import.meta.env?.MODE === 'fisier'
/** Linkul de verificare rămâne cu `#`: îl citește plan.ts. */
export const VERIFICARE = '#lectii-verificare'

/** Linkurile vechi, cu `#`. Întoarce `null` dacă nu e unul de-al nostru. */
export function parseHash(hash: string): Route | null {
  const h = hash.replace(/^#/, '')
  if (hash === VERIFICARE) return { page: 'lectii' } // deschide și ce e plătit: plan.ts
  if (h === 'recapitulare') return { page: 'lectii' } // pagina a fost scoasă; linkurile vechi duc la lecții
  for (const p of PLAIN) if (h === p) return { page: p }
  for (const p of WITH_ID) if (h.startsWith(p + '-')) return { page: p, id: h.slice(p.length + 1) }
  return null
}
/** O cale de pe site, cu tot cu `BASE`. Ce nu cunoaște duce la prima pagină. */
export function parsePath(path: string): Route {
  const [page, id, more] = path.slice(BASE.length).replace(/(^|\/)index\.html$/, '').split('/').filter(Boolean)
  if (!more) {
    for (const p of PLAIN) if (page === p && !id) return { page: p }
    for (const p of WITH_ID) if (page === p && id) return { page: p, id }
  }
  return { page: 'start' }
}
/** Calea fără `BASE`: '' pentru prima pagină, `lectie/id/` pentru o lecție. */
export const pathOf = (page: Route['page'], id?: string) => page === 'start' ? '' : id ? `${page}/${id}/` : `${page}/`
export const href = (page: Route['page'], id?: string) => LOCAL ? `#${page}${id ? '-' + id : ''}` : BASE + pathOf(page, id)

const listeners = new Set<() => void>()
const moved = () => listeners.forEach(f => f())
const show = (url: string) => { if (url !== location.pathname + location.search + location.hash) history.pushState(null, '', url); moved() }
export const go = (page: Route['page'], id?: string) => { const to = href(page, id); if (LOCAL) location.hash = to; else show(to) }
/** Schimbă pagina fără să lase una în urmă, la „înapoi”. */
export const swap = (page: Route['page']) => { history.replaceState(null, '', href(page)); moved() }

if (typeof window !== 'undefined') {
  const old = () => {
    const r = LOCAL ? null : parseHash(location.hash)
    if (r) history.replaceState(null, '', href(r.page, 'id' in r ? r.id : undefined) + (location.hash === VERIFICARE ? VERIFICARE : ''))
    moved()
  }
  old()
  addEventListener('hashchange', old); addEventListener('popstate', moved)
  // Linkurile sunt <a> obișnuite. Un clic simplu schimbă pagina pe loc, ca să nu se încarce totul din nou.
  if (!LOCAL) document.addEventListener('click', e => {
    if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    const a = (e.target as Element).closest?.('a')
    if (!a?.href || a.target || a.hasAttribute('download') || a.origin !== location.origin || !a.pathname.startsWith(BASE)) return
    e.preventDefault(); show(a.pathname + a.search + a.hash)
  })
}

const sub = (f: () => void) => { listeners.add(f); return () => { listeners.delete(f) } }
export function useRoute(): Route {
  const at = useSyncExternalStore(sub, () => LOCAL ? location.hash : location.pathname)
  return LOCAL ? parseHash(at) ?? { page: 'start' } : parsePath(at)
}
