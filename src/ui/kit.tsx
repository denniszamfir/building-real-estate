import { ArrowRight, MagnifyingGlass, X } from '@phosphor-icons/react'
import { Fragment, useContext, useEffect, useRef, type ButtonHTMLAttributes, type CSSProperties, type ReactNode, type Ref, type RefObject } from 'react'
import type { Texture } from '../content/types.ts'
import { textureUrl } from '../lib/textures.ts'
import { mark, TermsCtx } from './Terms.tsx'

const cx = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(' ')

/** Un singur buton principal (`solid`) pe ecran, restul `soft`; `line` pentru ce se folosește rar. */
type BtnProps = ButtonHTMLAttributes<HTMLButtonElement> & { ref?: Ref<HTMLButtonElement>; kind?: 'solid' | 'soft' | 'line' }
export const Button = ({ kind = 'solid', className, ...p }: BtnProps) => <button type="button" className={cx('btn', `btn--${kind}`, className)} {...p} />
export const LinkButton = ({ kind = 'solid', href, children, className }: { kind?: BtnProps['kind']; href: string; children: ReactNode; className?: string }) => <a className={cx('btn', `btn--${kind}`, className)} href={href}>{children}</a>
/** Butonul principal al unui ecran. Enter îl apasă; la hover se deschide și arată, cuvânt cu cuvânt, ce urmează (`peek`). */
export function PeekButton({ label, peek, joined, arrow = true, enter = true, disabled, href, onClick }: { label: string; peek?: string; /** `peek` continuă propoziția din etichetă */ joined?: boolean; arrow?: boolean; /** Enter îl apasă de oriunde de pe ecran */ enter?: boolean; disabled?: boolean; /** cu `href` e un link */ href?: string; onClick?: () => void }) {
  const ref = useRef<HTMLButtonElement & HTMLAnchorElement>(null), words = peek?.split(' ') ?? []
  useEffect(() => {
    if (!enter) return
    const f = (e: KeyboardEvent) => { if (e.key === 'Enter' && !(e.target as HTMLElement).closest('button, a, summary')) { e.preventDefault(); ref.current?.click() } }
    addEventListener('keydown', f); return () => removeEventListener('keydown', f)
  }, [enter])
  const look = cx('peekbtn', joined && 'peekbtn--joined'), body = <><span>{label}</span>
    {/* la textele lungi pauza dintre cuvinte scade, ca totul să se așeze la fel de repede */}
    {!!words.length && <span className="peek" style={{ '--gap': `${Math.round(Math.min(100, 320 / words.length))}ms` } as CSSProperties}><span>{words.map((w, i) => <span key={i}> <span className="peek__w" style={{ '--w': i } as CSSProperties}>{w}</span></span>)}</span></span>}
    {arrow && <ArrowRight size={17} weight="bold" />}</>
  return href ? <a ref={ref} className={cx('btn btn--solid', look)} href={href}>{body}</a> : <Button ref={ref} className={look} onClick={onClick} disabled={disabled}>{body}</Button>
}
/** Buton rotund; `label` e obligatoriu, fiindcă nu are text. */
export const IconButton = ({ label, badge, clear, className, children, ...p }: ButtonHTMLAttributes<HTMLButtonElement> & { label: string; badge?: number; clear?: boolean }) =>
  <button type="button" className={cx('icon', clear && 'icon--clear', className)} aria-label={label} title={label} {...p}>{children}{!!badge && <span className="icon__badge">{badge}</span>}</button>

/** Câmpul de căutare. Escape sau X îl golesc. */
export const SearchField = ({ ref, value, onChange, label, placeholder }: { ref: RefObject<HTMLInputElement | null>; value: string; onChange: (v: string) => void; label: string; placeholder: string }) =>
  <div className="search" role="search"><MagnifyingGlass size={21} aria-hidden="true" />
    <input ref={ref} type="text" value={value} placeholder={placeholder} aria-label={label} onChange={e => onChange(e.target.value)} onKeyDown={e => e.key === 'Escape' && onChange('')} />
    {value && <button type="button" aria-label="Șterge căutarea" onClick={() => { onChange(''); ref.current?.focus() }}><X size={17} weight="bold" /></button>}</div>

/** Alege una din mai multe variante. */
export function Pills<T extends string | number>({ label, value, options, onChange, small, className }: { label: string; value: T; options: { value: T; label: ReactNode }[]; onChange: (v: T) => void; small?: boolean; className?: string }) {
  return <div role="radiogroup" aria-label={label} className={cx('pills pills--card', small && 'pills--small', className)}>
    {options.map(o => <button key={String(o.value)} type="button" role="radio" aria-checked={o.value === value} className="pill" onClick={() => onChange(o.value)}>{o.label}</button>)}
  </div>
}
export function Slider({ label, value, min, max, step = 1, unit = '', onChange, format, id }: { label: string; value: number; min: number; max: number; step?: number; unit?: string; onChange: (v: number) => void; format?: (v: number) => string; id?: string }) {
  return <label className="slider" style={{ '--fill': `${((value - min) / (max - min || 1)) * 100}%` } as CSSProperties}>
    <span className="slider__head"><span>{label}</span><output>{format ? format(value) : `${num(value, step < 1 ? 1 : 0)}${unit && ' ' + unit}`}</output></span>
    <input id={id} type="range" min={min} max={max} step={step} value={value} onChange={e => onChange(+e.target.value)} />
  </label>
}
export const Switch = ({ label, on, onChange }: { label: string; on: boolean; onChange: (v: boolean) => void }) =>
  <button type="button" role="switch" aria-checked={on} className="switch" onClick={() => onChange(!on)}><span>{label}</span><i /></button>

/** 1234.5 → „1.234,5” */
export const num = (v: number, dec = 0) => v.toLocaleString('ro-RO', { minimumFractionDigits: dec, maximumFractionDigits: dec })
/** Cifră mare cu zecimalele estompate. */
export function Big({ value, dec = 0, unit, size, className }: { value: number; dec?: number; unit?: string; size?: 's' | 'l'; className?: string }) {
  const [a, b] = num(value, dec).split(',')
  return <span className={cx('big', size && `big--${size}`, className)}>{a}{b && <span className="big__dec">,{b}</span>}{unit && <span className="big__unit">{unit}</span>}</span>
}
/** Card de termoviziune. heat: 0 rece/bun .. 1 fierbinte/risipă. */
export const Thermal = ({ heat, children, className, style }: { heat: number; children: ReactNode; className?: string; style?: CSSProperties }) =>
  <div className={cx('thermal', className)} style={{ '--heat': Math.min(1, Math.max(0, heat)), ...style } as CSSProperties}>{children}</div>
export const Swatch = ({ texture, className, style, size = 120 }: { texture: Texture; className?: string; style?: CSSProperties; size?: number }) =>
  <div className={cx('swatch', className)} style={{ backgroundImage: textureUrl(texture), backgroundSize: `${size}px`, ...style }} />
/** Scor 1-5. */
export const Dots = ({ score, label }: { score: number; label?: string }) => <span className="dots" role="img" aria-label={`${label ? label + ': ' : ''}${score} din 5`}>{[1, 2, 3, 4, 5].map(i => <i key={i} className={i <= score ? 'is-on' : ''} />)}</span>
/** Text cu **bold**. În lecții, termenii din dicționar se pot apăsa. */
export function Rich({ text }: { text: string }) {
  const hits = useContext(TermsCtx)?.inline.get(text); let at = 0
  return <>{text.split(/\*\*(.+?)\*\*/g).map((t, i) => { const pad = i % 2 ? 2 : 0, from = at + pad, body = hits ? mark(t, from, hits) : t; at = from + t.length + pad; return pad ? <b key={i}>{body}</b> : <Fragment key={i}>{body}</Fragment> })}</>
}
export const Pros = ({ items }: { items: string[] }) => <ul className="plus">{items.map(t => <li key={t}><Rich text={t} /></li>)}</ul>
export const Cons = ({ items }: { items: string[] }) => <ul className="minus">{items.map(t => <li key={t}><Rich text={t} /></li>)}</ul>
