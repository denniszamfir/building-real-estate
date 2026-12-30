import { ArrowsClockwise } from '@phosphor-icons/react'
import type { ReactNode } from 'react'
import { href, useRoute, type Route } from '../lib/router.ts'
import { dueCards, useStore } from '../lib/store.ts'
import { count } from '../lib/drum.ts'
import { setPaid, usePlan } from '../lib/plan.ts'
import { Pills } from './kit.tsx'
import { Mark } from './Mark.tsx'

const NAV: { page: Route['page']; label: string; also?: Route['page'][] }[] = [
  { page: 'casa', label: 'Casa' }, { page: 'lectii', label: 'Lecții', also: ['lectie', 'recapitulare'] }, { page: 'materiale', label: 'Materiale', also: ['material', 'comparatii', 'comparatie'] },
  { page: 'laborator', label: 'Laborator', also: ['lab'] }, { page: 'dictionar', label: 'Dicționar' }, { page: 'preturi', label: 'Prețuri' },
]

export function Shell({ children, dark }: { children: ReactNode; dark?: boolean }) {
  const { page } = useRoute(), cards = useStore(s => s.cards), done = useStore(s => s.done), due = dueCards(cards).length, plan = usePlan()
  const { n, total } = count(done)
  return <div className={dark ? 'raze' : undefined} style={{ height: '100%', color: 'var(--ink)' }}>
    <header className="top">
      <div className="top__start"><a className="brand" href={href('casa')}><Mark />Prispa</a>
        {plan.test && <Pills small className="glass top__plan" label="Varianta de test" value={plan.paid ? 'platit' : 'gratuit'} options={[{ value: 'gratuit', label: 'Gratuit' }, { value: 'platit', label: 'Plătit' }]} onChange={v => setPaid(v === 'platit')} />}</div>
      <nav className="pills pills--bar glass" aria-label="Secțiuni">{NAV.map(i => <a key={i.page} className="pill" href={href(i.page)} aria-current={page === i.page || i.also?.includes(page) ? 'page' : undefined}>{i.label}</a>)}</nav>
      <div className="top__end">
        {page !== 'lectii' && <span className="small num">{n} din {total} lecții</span>}
        <a className="icon" href={href('recapitulare')} aria-label={due ? `Recapitulare, ${due} exerciții de repetat` : 'Recapitulare'} title="Recapitulare"><ArrowsClockwise size={20} />{!!due && <span className="icon__badge">{due}</span>}</a>
      </div>
    </header>
    {children}
  </div>
}
