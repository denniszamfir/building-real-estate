import { CheckCircle, Info, Warning, WarningOctagon } from '@phosphor-icons/react'
import { useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { Big, num, Rich } from '../ui/kit.tsx'

export type Tone = 'bun' | 'atentie' | 'pericol' | 'info'
const ICON = { bun: CheckCircle, atentie: Warning, pericol: WarningOctagon, info: Info }
/** Propoziția vie: ce se întâmplă acum și de ce. */
export function Say({ tone, title, text }: { tone: Tone; title: string; text: string }) {
  const I = ICON[tone]
  return <div className={`lab-say lab-say--${tone}`} role="status" aria-live="polite"><I size={26} weight="fill" aria-hidden /><p><b>{title}</b> <Rich text={text} /></p></div>
}
export const Tag = ({ tone, children }: { tone: Tone; children: ReactNode }) => { const I = ICON[tone]; return <span className={`lab-tag lab-tag--${tone}`}><I size={16} weight="fill" aria-hidden />{children}</span> }
export const Stat = ({ label, value, dec, unit, size = 's', children }: { label: string; value: number; dec?: number; unit?: string; size?: 's' | 'l'; children?: ReactNode }) =>
  <div className="lab-stat"><span className="lab-stat__label">{label}</span><Big value={value} dec={dec} unit={unit} size={size} />{children}</div>

/** Mărimea reală a unui element, ca desenele să fie la scară și textul să rămână lizibil. */
export function useSize<T extends HTMLElement>() {
  const ref = useRef<T>(null), [s, set] = useState({ w: 0, h: 0 })
  useLayoutEffect(() => {
    const el = ref.current; if (!el) return
    const f = () => set(p => { const w = el.clientWidth, h = el.clientHeight; return p.w === w && p.h === h ? p : { w, h } })
    f(); const o = new ResizeObserver(f); o.observe(el); return () => o.disconnect()
  }, [])
  return [ref, s] as const
}
export const calm = () => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches
export const low = (s: string) => /^(BCA|EPS|XPS|PIR|OSB|TV)/.test(s) ? s : s[0].toLowerCase() + s.slice(1)

/** Glisorul din kit, cu nume pe input: acolo <label> se leagă de <output>, deci cititorul de ecran aude doar cifra. */
export function Slider({ label, value, min, max, step = 1, unit = '', onChange, format }: { label: string; value: number; min: number; max: number; step?: number; unit?: string; onChange: (v: number) => void; format?: (v: number) => string }) {
  const text = format ? format(value) : `${num(value, value % 1 ? 1 : 0)}${unit && (unit === '%' ? '' : '\u00a0') + unit}`
  return <div className="slider" style={{ '--fill': `${((value - min) / (max - min || 1)) * 100}%` } as CSSProperties}>
    <span className="slider__head" aria-hidden><span>{label}</span><output>{text}</output></span>
    <input type="range" aria-label={label} aria-valuetext={text} min={min} max={max} step={step} value={value} onChange={e => onChange(+e.target.value)} />
  </div>
}
