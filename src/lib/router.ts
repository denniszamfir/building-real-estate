import { useSyncExternalStore } from 'react'

/** Rute simple în hash, doar litere, cifre și cratime: #lectie-pereti-caramida-sau-bca */
export type Route =
  | { page: 'lectii'; check?: true }
  | { page: 'casa' | 'materiale' | 'comparatii' | 'laborator' | 'dictionar' | 'recapitulare' }
  | { page: 'lectie' | 'material' | 'comparatie' | 'lab'; id: string }

const WITH_ID = ['lectie', 'material', 'comparatie', 'lab'] as const
const PLAIN = ['casa', 'lectii', 'materiale', 'comparatii', 'laborator', 'dictionar', 'recapitulare'] as const

export function parse(hash: string): Route {
  const h = hash.replace(/^#/, '')
  if (h === 'lectii-verificare') return { page: 'lectii', check: true }
  for (const p of PLAIN) if (h === p) return { page: p }
  for (const p of WITH_ID) if (h.startsWith(p + '-')) return { page: p, id: h.slice(p.length + 1) }
  return { page: 'casa' }
}
export const href = (page: Route['page'], id?: string) => `#${page}${id ? '-' + id : ''}`
export const go = (page: Route['page'], id?: string) => { location.hash = href(page, id) }

const sub = (f: () => void) => { addEventListener('hashchange', f); return () => removeEventListener('hashchange', f) }
export function useRoute(): Route { return parse(useSyncExternalStore(sub, () => location.hash)) }
