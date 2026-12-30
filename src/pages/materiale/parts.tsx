import { ArrowsLeftRight, Check, Plus, X } from '@phosphor-icons/react'
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { create } from 'zustand'
import { materialById } from '../../content/index.ts'
import type { Material, ModuleId, Texture } from '../../content/types.ts'
import { go, href } from '../../lib/router.ts'
import { Button, num } from '../../ui/kit.tsx'
import { ensureLook, lookCover, lookKey, lookTint } from './looks.ts'
import { count, words } from './text.ts'

/* ---------- stare: ce ai ales și unde ai rămas în bibliotecă ---------- */
export type Sort = 'categorii' | 'nume' | 'pret' | 'izolare' | 'durabilitate'
interface S { picked: string[]; query: string; cat: Material['category'] | 'toate'; sort: Sort; scroll: number; set: (p: Partial<S>) => void; toggle: (id: string) => void }
export const MAX = 3
export const useMat = create<S>(set => ({
  picked: [], query: '', cat: 'toate', sort: 'categorii', scroll: 0, set: p => set(p),
  toggle: id => set(s => ({ picked: s.picked.includes(id) ? s.picked.filter(x => x !== id) : s.picked.length < MAX ? [...s.picked, id] : s.picked })),
}))
/** Comparația făcută de tine stă tot în adresă, deci merge înapoi, înainte și ca link trimis cuiva. */
const OWN = 'alese-'
export const ownId = (ids: string[]) => OWN + ids.join('--')
export const ownFrom = (id: string) => id.startsWith(OWN) ? id.slice(OWN.length).split('--').map(materialById).filter(m => !!m).slice(0, MAX) : undefined

/* ---------- vocabular ---------- */
export type ScoreKey = keyof Material['scores']
export const KEYS: ScoreKey[] = ['cost', 'durability', 'insulation', 'ease', 'eco']
export const isGear = (m: Material) => m.category.startsWith('instalatii') || m.category === 'incalzire'
export const scoreLabel = (k: ScoreKey, gear: boolean) => ({ cost: 'Preț', durability: 'Durabilitate', insulation: gear ? 'Eficiență energetică' : 'Izolare termică', ease: 'Montaj', eco: 'Impact asupra mediului' })[k]
/** Aceleași scoruri, spuse ca lucruri pe care ți le dorești. */
export const wishLabel = (k: ScoreKey, gear: boolean) => ({ cost: 'Preț mic', durability: 'Durabilitate', insulation: scoreLabel('insulation', gear), ease: 'Montaj ușor', eco: 'Impact mic pe mediu' })[k]
/** Opțiunile fără fișă (Monofazat, Revit) au și ele desenul lor. */
export const lookId = (o: { name: string; materialId?: string }) => o.materialId ?? 'o-' + words(o.name).join('-')
const WORD: Record<ScoreKey, string[]> = {
  cost: ['foarte scump', 'scump', 'mediu', 'accesibil', 'ieftin'], durability: ['ține puțin', 'sub medie', 'ține rezonabil', 'ține mult', 'ține o viață'],
  insulation: ['foarte slabă', 'slabă', 'medie', 'bună', 'foarte bună'], ease: ['foarte greu', 'greu', 'mediu', 'ușor', 'foarte ușor'], eco: ['foarte mare', 'mare', 'moderat', 'mic', 'foarte mic'],
}
export const scoreWord = (k: ScoreKey, v: number) => WORD[k][Math.max(0, Math.min(4, Math.round(v) - 1))]
export const MODULE_OF: Record<Material['category'], ModuleId> = { zidarie: 'pereti', structura: 'structura', izolatie: 'izolatii', hidroizolatie: 'izolatii', acoperis: 'acoperis', tamplarie: 'ferestre', 'pereti-finisaj': 'finisaje', pardoseli: 'finisaje', 'instalatii-electrice': 'electric', 'instalatii-sanitare': 'sanitare', incalzire: 'incalzire' }
const dec = (v: number) => v % 1 ? 1 : 0
export const range = (p: Material['price']) => p.min === p.max ? num(p.min, dec(p.min)) : `${num(p.min, dec(p.min))}-${num(p.max, dec(p.max))}`
/** „lei/mp” pe etichetă, restul explicației în fișă */
export const unitShort = (u: string) => u.split(/[,(]/)[0].trim()
export const unitRest = (u: string) => u.slice(unitShort(u).length).replace(/^[\s,(]+|\)$/g, '').trim()

/* ---------- piese ---------- */
/** Suprafață de material. Se desenează când se apropie de ecran. */
export function Tex({ id, texture, size = 300, className, style, children }: { id?: string; texture: Texture; size?: number; className?: string; style?: CSSProperties; children?: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const io = new IntersectionObserver(e => { if (e.some(x => x.isIntersecting)) { io.disconnect(); void ensureLook(id, texture) } }, { rootMargin: '500px' })
    io.observe(ref.current!); return () => io.disconnect()
  }, [id, texture])
  return <div ref={ref} className={`mat-tex ${className ?? ''}`} style={{ backgroundColor: lookTint(texture), ...style }}>
    <div className={`mat-tex__img mat-l-${lookKey(id, texture)}`} style={{ backgroundSize: lookCover(id) ? 'cover' : `${size}px` }} />{children}
  </div>
}
export const Head = ({ here, title }: { here: 'materiale' | 'comparatii'; title: string }) => <header className="mat-head">
  <h1 className="h1--l">{title}</h1>
  <nav className="pills pills--bar mat-switch" aria-label="Materiale sau comparații">
    <a className="pill" href={href('materiale')} aria-current={here === 'materiale' ? 'page' : undefined}>Materiale</a>
    <a className="pill" href={href('comparatii')} aria-current={here === 'comparatii' ? 'page' : undefined}>Comparații</a>
  </nav>
</header>
export function PickButton({ m, text }: { m: Material; text?: boolean }) {
  const { picked, toggle } = useMat(), on = picked.includes(m.id), full = !on && picked.length >= MAX
  const label = on ? `Scoate din comparație: ${m.name}` : full ? `Ai deja ${MAX} materiale alese` : `Alege pentru comparație: ${m.name}`
  return <button type="button" className={`mat-pick ${on ? 'is-on' : ''} ${text ? 'mat-pick--text' : ''}`} aria-pressed={on} aria-label={label} title={label} disabled={full} onClick={() => toggle(m.id)}>
    {on ? <Check size={20} weight="bold" /> : <Plus size={20} />}{text && <span>{on ? 'Ales pentru comparație' : 'Compară cu altul'}</span>}
  </button>
}
export function CompareBar() {
  const { picked, toggle, set } = useMat(), ms = picked.map(materialById).filter(m => !!m), [said, say] = useState('')
  useEffect(() => { say(picked.length ? `${count(picked.length, 'material ales', 'materiale alese')} pentru comparație` : '') }, [picked.length])
  return <>
    <p className="sr" role="status">{said}</p>
    {!!ms.length && <aside className="mat-bar glass" aria-label="Materiale alese pentru comparație">
      <ul>{ms.map(m => <li key={m.id}><Tex id={m.id} texture={m.texture} size={110} className="mat-bar__tex" /><span>{m.name}</span><button type="button" className="mat-bar__x" aria-label={`Scoate ${m.name}`} title="Scoate" onClick={() => toggle(m.id)}><X size={15} weight="bold" /></button></li>)}</ul>
      {ms.length < 2 ? <span className="mat-bar__hint">Mai alege unul sau două</span>
        : <Button onClick={() => go('comparatie', ownId(picked))}><ArrowsLeftRight size={19} />Compară {ms.length} materiale</Button>}
      <button type="button" className="pill" onClick={() => set({ picked: [] })}>Golește</button>
    </aside>}
  </>
}
