import { Fragment, useContext, type ButtonHTMLAttributes, type CSSProperties, type ReactNode, type Ref } from 'react'
import type { Texture } from '../content/types.ts'
import { textureUrl } from '../lib/textures.ts'
import { mark, TermsCtx } from './Terms.tsx'

const cx = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(' ')

type BtnProps = ButtonHTMLAttributes<HTMLButtonElement> & { ref?: Ref<HTMLButtonElement>; kind?: 'solid' | 'soft' | 'line' | 'sun' }
export const Button = ({ kind = 'solid', className, ...p }: BtnProps) => <button type="button" className={cx('btn', `btn--${kind}`, className)} {...p} />
export const LinkButton = ({ kind = 'solid', href, children, className }: { kind?: BtnProps['kind']; href: string; children: ReactNode; className?: string }) => <a className={cx('btn', `btn--${kind}`, className)} href={href}>{children}</a>
/** Buton rotund; `label` e obligatoriu, fiindcă nu are text. */
export const IconButton = ({ label, badge, clear, className, children, ...p }: ButtonHTMLAttributes<HTMLButtonElement> & { label: string; badge?: number; clear?: boolean }) =>
  <button type="button" className={cx('icon', clear && 'icon--clear', className)} aria-label={label} title={label} {...p}>{children}{!!badge && <span className="icon__badge">{badge}</span>}</button>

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
