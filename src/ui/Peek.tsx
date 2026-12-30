import { ArrowRight } from '@phosphor-icons/react'
import { useEffect, useRef, type CSSProperties } from 'react'
import { Button } from './kit.tsx'
import './peek.css'

/** Butonul principal al unui ecran. Enter îl apasă; la hover se deschide și arată, cuvânt cu cuvânt, ce urmează (`peek`). */
export function PeekButton({ label, peek, joined, arrow = true, enter = true, disabled, onClick }: { label: string; peek?: string; /** `peek` continuă propoziția din etichetă */ joined?: boolean; arrow?: boolean; /** Enter îl apasă de oriunde de pe ecran */ enter?: boolean; disabled?: boolean; onClick: () => void }) {
  const ref = useRef<HTMLButtonElement>(null), words = peek?.split(' ') ?? []
  useEffect(() => {
    if (!enter) return
    const f = (e: KeyboardEvent) => { if (e.key === 'Enter' && !(e.target as HTMLElement).closest('button, a, summary')) { e.preventDefault(); ref.current?.click() } }
    addEventListener('keydown', f); return () => removeEventListener('keydown', f)
  }, [enter])
  return <Button ref={ref} className={`peekbtn ${joined ? 'peekbtn--joined' : ''}`} onClick={onClick} disabled={disabled}><span>{label}</span>
    {/* la textele lungi pauza dintre cuvinte scade, ca totul să se așeze la fel de repede */}
    {!!words.length && <span className="peek" style={{ '--gap': `${Math.round(Math.min(100, 320 / words.length))}ms` } as CSSProperties}><span>{words.map((w, i) => <span key={i}> <span className="peek__w" style={{ '--w': i } as CSSProperties}>{w}</span></span>)}</span></span>}
    {arrow && <ArrowRight size={17} weight="bold" />}</Button>
}
