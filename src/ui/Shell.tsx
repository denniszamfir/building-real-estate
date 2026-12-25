import { ArrowsClockwise } from '@phosphor-icons/react'
import type { ReactNode } from 'react'
import { href, useRoute, type Route } from '../lib/router.ts'
import { dueCards, useStore } from '../lib/store.ts'
import { LESSONS } from '../content/index.ts'

const NAV: { page: Route['page']; label: string; also?: Route['page'][] }[] = [
  { page: 'casa', label: 'Casa' }, { page: 'lectii', label: 'Lecții', also: ['lectie', 'recapitulare'] }, { page: 'materiale', label: 'Materiale', also: ['material', 'comparatii', 'comparatie'] },
  { page: 'laborator', label: 'Laborator', also: ['lab'] }, { page: 'dictionar', label: 'Dicționar' },
]
export const Mark = () => <svg width="26" height="26" viewBox="0 0 26 26" aria-hidden="true"><path d="M13 1 24 9.4V13H2V9.4Z" fill="currentColor" /><path d="M2 15h22v3.4H2z" fill="#ff6a24" /><path d="M0 20.4h26V25H0z" fill="currentColor" /></svg>

export function Shell({ children, dark }: { children: ReactNode; dark?: boolean }) {
  const { page } = useRoute(), cards = useStore(s => s.cards), done = useStore(s => s.done), due = dueCards(cards).length
  const n = LESSONS.filter(l => done[l.id]).length
  return <div className={dark ? 'raze' : undefined} style={{ height: '100%', color: 'var(--ink)' }}>
    <header className="top">
      <a className="brand" href={href('casa')}><Mark />Temelie</a>
      <nav className="pills pills--bar glass" aria-label="Secțiuni">{NAV.map(i => <a key={i.page} className="pill" href={href(i.page)} aria-current={page === i.page || i.also?.includes(page) ? 'page' : undefined}>{i.label}</a>)}</nav>
      <div className="top__end">
        <span className="small num">{n} din {LESSONS.length} lecții</span>
        <a className="icon" href={href('recapitulare')} aria-label={due ? `Recapitulare, ${due} exerciții de repetat` : 'Recapitulare'} title="Recapitulare"><ArrowsClockwise size={20} />{!!due && <span className="icon__badge">{due}</span>}</a>
      </div>
    </header>
    {children}
  </div>
}
