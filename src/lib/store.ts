import { create } from 'zustand'
import { DEFAULT_PARAMS, normalize, randomHouse, type HouseParams } from '../engine/params.ts'
import type { Card, Saved } from './progres.ts'

const KEY = 'temelie.v1', DAY = 864e5
/** După câte zile revine un exercițiu, pe cutii (repetiție spațiată). */
const GAPS = [1, 3, 7, 16, 35]
interface State extends Saved {
  past: HouseParams[]
  set: (p: Partial<HouseParams>) => void
  generate: () => void
  back: () => void
  finish: (lesson: string) => void
  /** ține minte la ce pas ai rămas */
  bookmark: (lesson: string, step: number) => void
  answer: (key: string, ok: boolean) => void
  /** pune în loc progresul citit dintr-un fișier */
  restore: (s: Saved) => void
}

function load(): Partial<Saved> { try { return JSON.parse(localStorage.getItem(KEY) ?? '{}') } catch { return {} } }
const s0 = load()
const midnight = (t: number) => new Date(t).setHours(0, 0, 0, 0)

export const useStore = create<State>((set, get) => ({
  params: normalize({ ...DEFAULT_PARAMS, ...s0.params }), done: s0.done ?? {}, cards: s0.cards ?? {}, at: s0.at ?? {}, past: [],
  set: p => set(s => ({ params: normalize({ ...s.params, ...p }) })),
  generate: () => set(s => ({ past: [...s.past, s.params].slice(-20), params: randomHouse(1 + Math.floor(Math.random() * 9998)) })),
  back: () => { const p = get().past.at(-1); if (p) set(s => ({ params: p, past: s.past.slice(0, -1) })) },
  finish: id => set(s => ({ done: { ...s.done, [id]: Date.now() }, at: { ...s.at, [id]: 0 } })),
  bookmark: (id, step) => set(s => ({ at: { ...s.at, [id]: step } })),
  answer: (key, ok) => set(s => {
    const old = s.cards[key]
    // un răspuns bun dat înainte de termen nu urcă fișa: altfel ai putea-o „învăța” repetând-o de cinci ori într-o seară
    if (ok && old && old.due > Date.now()) return s
    const box = ok ? Math.min(GAPS.length - 1, (old?.box ?? -1) + 1) : 0
    return { cards: { ...s.cards, [key]: { box, due: midnight(Date.now()) + GAPS[box] * DAY } } }
  }),
  restore: ({ params, done, cards, at }) => set({ params, done, cards, at, past: [] }),
}))
useStore.subscribe(({ params, done, cards, at }) => { try { localStorage.setItem(KEY, JSON.stringify({ params, done, cards, at })) } catch { /* fără stocare: merge fără progres salvat */ } })

export const dueCards = (cards: Record<string, Card>, now = Date.now()) => Object.entries(cards).filter(([, c]) => c.due <= now).sort((a, b) => a[1].due - b[1].due).map(([k]) => k)
