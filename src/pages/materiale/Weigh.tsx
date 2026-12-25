import { Crown } from '@phosphor-icons/react'
import { useState } from 'react'
import type { Texture } from '../../content/types.ts'
import { Big, Dots, Rich } from '../../ui/kit.tsx'
import { Tex } from './parts.tsx'
import { list } from './text.ts'

export interface Choice { name: string; id?: string; texture: Texture; scores: number[] }
const W = [0, 1, 3], LEVEL = ['Nu contează', 'Contează', 'Contează mult']
/** Media ponderată, 1..5. */
export const rate = (o: Choice, w: number[]) => { const t = w.reduce((a, l) => a + W[l], 0); return t ? o.scores.reduce((a, s, i) => a + s * W[w[i]], 0) / t : 0 }
const EPS = 0.005
export const rank = (os: Choice[], w: number[]) => os.map(o => ({ o, v: rate(o, w) })).sort((a, b) => b.v - a.v)

/** De ce a ieșit așa: criteriile care fac diferența, unde pierde și ce ar răsturna rezultatul. */
export function explain(os: Choice[], criteria: string[], w: number[]): string[] {
  if (!w.some(Boolean)) return ['Ai scos toate criteriile. Dă greutate măcar unuia, ca să avem ce compara.']
  const [a, b] = rank(os, w), out: string[] = [], name = (i: number) => `„${criteria[i]}”`
  if (a.v - b.v < EPS) {
    const tied = rank(os, w).filter(x => a.v - x.v < EPS).map(x => `**${x.o.name}**`), tip = criteria.map((_, i) => i).filter(i => w[i] < 2 && Math.abs(a.o.scores[i] - b.o.scores[i]) > 0)
    const even = w.every(l => l === w[0]) ? 'Când toate contează la fel, e egalitate' : 'Egalitate'
    out.push(`${even} între ${list(tied)}.`)
    if (tip.length) out.push(`Hotărăște ce contează mult pentru tine: ${list(tip.slice(0, 2).map(name))} ar face diferența.`)
    return out
  }
  const d = criteria.map((_, i) => ({ i, k: (a.o.scores[i] - b.o.scores[i]) * W[w[i]] })), up = d.filter(x => x.k > 0).sort((x, y) => y.k - x.k).slice(0, 2), down = d.filter(x => x.k < 0).sort((x, y) => x.k - y.k)[0]
  out.push(`${w.every(l => l === w[0]) ? 'Când toate contează la fel, primul loc îl ia' : 'Primul loc:'} **${a.o.name}**. Față de **${b.o.name}** câștigă la ${list(up.map(x => name(x.i)))}${down ? `, dar pierde la ${name(down.i)}` : ' și nu pierde la nimic din ce contează'}.`)
  for (let i = 0; i < criteria.length; i++) for (const l of [2, 0]) if (w[i] !== l) {
    const [x, y] = rank(os, w.map((q, j) => j === i ? l : q))
    if (x.o !== a.o && x.v - y.v >= EPS) return [...out, `Dacă ${name(i)} ${l ? 'ar conta mult' : 'nu ar conta deloc'}, ar câștiga **${x.o.name}**.`]
  }
  return [...out, 'Rezultatul e stabil: niciun criteriu schimbat singur nu îl răstoarnă.']
}

export function Weigh({ criteria, options, start = [] }: { criteria: string[]; options: Choice[]; start?: string[] }) {
  const from: number[] = criteria.map(c => (start.includes(c) ? 2 : 1)), [w, setW] = useState(from), put = (i: number, l: number) => setW(w.map((q, j) => j === i ? l : q)), order = rank(options, w), why = explain(options, criteria, w)
  const top = order[0].v, clear = top > 0 && top - order[1].v >= EPS, min = order.at(-1)!.v
  return <section className="mat-weigh" aria-labelledby="mat-weigh-t">
    <div className="mat-weigh__left">
      <div className="mat-weigh__head"><h2 id="mat-weigh-t">Ce contează pentru tine?</h2>
        {w.some((l, i) => l !== from[i]) && <button type="button" className="pill" onClick={() => setW(from)}>Reia de la început</button>}</div>
      <div className="mat-crit mat-crit--names" aria-hidden="true"><span /><span />{options.map(o => <span key={o.name}>{o.name}</span>)}</div>
      {criteria.map((c, i) => <div key={c} className={`mat-crit mat-crit--${w[i]}`}>
        <b>{c}</b>
        <div role="radiogroup" aria-label={`Cât contează: ${c}`} className="mat-level" onKeyDown={e => { const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!d) return; e.preventDefault(); const l = (w[i] + d + 3) % 3; put(i, l); (e.currentTarget.children[l] as HTMLElement).focus() }}>{LEVEL.map((t, l) => <button key={t} type="button" role="radio" aria-checked={w[i] === l} tabIndex={w[i] === l ? 0 : -1} onClick={() => put(i, l)}>{t}</button>)}</div>
        {options.map(o => <span key={o.name}><Dots score={o.scores[i]} label={o.name} /></span>)}
      </div>)}
      <p className="xs mute">Punctele sunt de la 1 la 5, iar mai mult înseamnă mai bine. „Contează mult” trage de trei ori mai tare.{!!start.length && ' Am pornit de la ce contează la o casă obișnuită. Schimbă după a ta.'}</p>
    </div>
    <div className="mat-weigh__right">
      <ol className="mat-stack">{options.map(o => { const p = order.findIndex(x => x.o === o), v = order[p].v, first = clear && p === 0
        return <li key={o.name} className={first ? 'is-first' : ''} style={{ flexGrow: top ? 0.55 + 1.6 * Math.pow((v - min) / (top - min || 1), 1.1) * Math.min(1, (top - min) / 0.5) : 1 }}>
          <Tex id={o.id} texture={o.texture} size={330} />
          <div className="mat-stack__tag glass">{first && <Crown size={20} weight="fill" />}<span>{o.name}</span>{v ? <Big value={v} dec={1} size="s" /> : <span className="mute">fără notă</span>}</div>
        </li> })}</ol>
      <div className="mat-why" aria-live="polite">{why.map((t, i) => <p key={i}><Rich text={t} /></p>)}</div>
    </div>
  </section>
}
