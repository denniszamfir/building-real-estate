import { CookingPot, LightbulbFilament, Oven } from '@phosphor-icons/react'
import { useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import type { LabId } from '../content/types.ts'
import { PourStage } from './Beton.tsx'
import { BETON_DEFAULT, checks, circuitState, FUEL_PRICE, heating, layer, ROOMS, wall, widestPath, YEARS, type Check, type Circuit, type PathResult, type Room } from './calc.ts'
import { Plan } from './Camera.tsx'
import { Breaker } from './Electric.tsx'
import { HeatChart } from './Incalzire.tsx'
import { calm } from './parts.tsx'
import { WallStage } from './Perete.tsx'
import { SketchPlan } from './Schita.tsx'
import { checkPlan, FAULTY, GOOD, type Sketch } from './schita.ts'
import { DrainStage } from './Scurgere.tsx'

/** Secunde de la pornire, de 30 de ori pe secundă. Cine a cerut mișcare redusă vede o singură clipă, `still`. */
function useClock(still: number) {
  const [t, set] = useState(() => calm() ? still : 0)
  useEffect(() => {
    if (calm()) return
    let raf = 0, last = 0, sum = 0
    const go = (n: number) => { raf = requestAnimationFrame(go); const d = last ? n - last : 33; if (d < 30) return; last = n; sum += Math.min(d, 100) / 1000; set(sum) }
    raf = requestAnimationFrame(go); return () => cancelAnimationFrame(raf)
  }, [])
  return t
}
const ease = (x: number) => { const k = Math.min(1, Math.max(0, x)); return k * k * (3 - 2 * k) }
/** Merge lin între 0 și 1 și înapoi: stă `hold` secunde la capete, se mută în `move`. */
const swing = (t: number, hold: number, move: number) => { const p = t % (2 * (hold + move)), half = hold + move; return p < half ? ease((p - hold) / move) : 1 - ease((p - half - hold) / move) }
const Note = ({ children }: { children: ReactNode }) => <span className="lab-peek__note">{children}</span>

/** Vata trece treptat dintr-o parte în cealaltă a zidului, iar gerul de afară urcă și coboară. */
function PWall() {
  const t = useClock(0), k = swing(t, 3.2, 2.6), out = Math.round((-10 + 3 * Math.sin(t * 0.9)) * 10) / 10
  const base = useMemo(() => [layer('deco'), layer('vata', 120), layer('caramida'), layer('vata', 120), layer('interior')], [])
  const l = base.map((x, i) => i === 1 ? { ...x, mm: 120 * (1 - k) } : i === 3 ? { ...x, mm: 120 * k } : x).filter(x => x.mm >= 1)
  return <><WallStage mini layers={l} tOut={out} res={wall(l, out)} /><Note>{k > 0.5 ? 'Izolația înăuntru: apă în spatele ei' : 'Izolația afară: zidul rămâne uscat'}</Note></>
}

const SLOPES = [1, 2.5, 9], SLOPE_NOTE = ['1 cm pe metru: se depune', '2,5 cm pe metru: trece tot', '9 cm pe metru: apa fuge']
function PDrain() {
  const t = useClock(8), n = Math.floor(t / 7), i = n % 3, from = n ? SLOPES[(i + 2) % 3] : SLOPES[i]
  return <><DrainStage mini d={110} slope={from + (SLOPES[i] - from) * ease((t % 7) / 1.2)} reset={n} /><Note>{SLOPE_NOTE[i]}</Note></>
}

/** Drumul se caută greu, deci fiecare poziție a mobilei se calculează o singură dată. */
const STEPS = 24, seen = new Map<number, { room: Room; path: PathResult; marks: Check[] }>()
function roomAt(k: number) {
  const hit = seen.get(k); if (hit) return hit
  const a = ROOMS.dormitor(), f = k / STEPS, mix = (x: number, y: number) => x + (y - x) * f, [bed, , desk] = a.items
  Object.assign(bed, { w: mix(bed.w, 140), y: mix(bed.y, 80) }); Object.assign(desk, { w: mix(desk.w, 100), d: mix(desk.d, 50), y: mix(desk.y, 290) })
  a.items.forEach((x, i) => { x.key = i })
  const v = { room: a, path: widestPath(a), marks: checks(a) }; seen.set(k, v); return v
}
function PRoom() { const v = roomAt(Math.round(swing(useClock(0), 1.6, 2.6) * STEPS)); return <Plan mini room={v.room} path={v.path} marks={v.marks} /> }

/** Planul se desenează singur: pereții pe rând, apoi ferestrele, ușile și numele. */
const EDGE = 0.09, PART = 0.28
function PPlan() {
  const t = useClock(1e6), draw = GOOD.walls.length * EDGE, wins = draw + GOOD.wins.length * PART, doors = wins + GOOD.doors.length * PART, all = doors + 7.5
  const p = calm() ? all - 0.1 : t % all, right = p > doors + 3.6, src = right ? GOOD : FAULTY
  const nw = Math.floor(p / EDGE), nf = Math.max(0, Math.floor((p - draw) / PART)), nd = Math.max(0, Math.floor((p - wins) / PART)), done = p >= doors
  const s = useMemo<Sketch>(() => done ? src : { ...src, walls: src.walls.slice(0, nw), wins: src.wins.slice(0, nf), doors: src.doors.slice(0, nd), names: [] }, [src, done, nw, nf, nd]), marks = useMemo(() => done ? checkPlan(s) : [], [s, done])
  const last = nw && p < draw ? s.walls.at(-1) : undefined, [x, y] = last ? last.slice(1).split(',').map(Number) : [0, 0]
  return <><SketchPlan mini s={s} marks={marks} cursor={last ? (last[0] === 'h' ? [x + 1, y] : [x, y + 1]) : null} />{done && <Note>{right ? 'Fiecare ușă are loc' : 'Două uși se lovesc'}</Note>}</>
}

function PBeton() {
  const t = useClock(4), col = Math.floor(t / 6) % 2 === 1
  return <PourStage mini shape={col ? 'stalp' : 'talpa'} dims={col ? { ...BETON_DEFAULT.stalp, n: 3 } : BETON_DEFAULT.talpa} fill={ease((t % 6) / 5.2)} />
}

const PAIRS: [string, string][] = [['centrala-electrica', 'pompa-caldura-aer-apa'], ['centrala-peleti', 'centrala-lemne'], ['centrala-electrica', 'centrala-peleti']]
function PHeat() {
  const t = useClock(6), rows = useMemo(() => heating({ m2: 130, need: 60, floor: true, prices: FUEL_PRICE, distribution: false, replace: false }).rows, [])
  return <HeatChart mini rows={rows} pair={PAIRS[Math.floor(t / 6.5) % 3]} year={YEARS * ease((t % 6.5) / 5.4)} />
}

const LOADS = [LightbulbFilament, Oven, CookingPot], WIRES = [{ section: 1.5, breaker: 10, item: 'iluminat' }, { section: 2.5, breaker: 16, item: 'cuptor' }, { section: 6, breaker: 32, item: 'plita' }]
function PBoard() {
  const t = useClock(1) % 6.4, tripped = t > 3.8
  return <div className="lab-peek__rail">{WIRES.map(({ item, ...x }, i) => {
    const c = { key: i, rcd: true, items: [item], tripped: i === 1 && tripped, ...x } as Circuit, Load = LOADS[i], on = !c.tripped && t > 0.5 + i * 0.5
    return <div key={i} className={`lab-peek__run ${on ? 'is-live' : ''} ${i === 1 && t > 2.4 && !tripped ? 'is-hot' : ''}`} style={{ '--thick': `${5 + i * 3}px` } as CSSProperties}><Breaker c={c} st={circuitState(c, new Set())} i={i} /><i className="lab-peek__wire" /><span><Load size={24} /></span></div>
  })}</div>
}

const PEEK: Record<LabId, () => ReactNode> = { perete: PWall, scurgere: PDrain, camera: PRoom, beton: PBeton, incalzire: PHeat, electric: PBoard, plan: PPlan }
/** Rulează doar cât se vede pe ecran. */
export function Peek({ id }: { id: LabId }) {
  const ref = useRef<HTMLDivElement>(null), [near, set] = useState(false), P = PEEK[id]
  // prima dată măsoară direct, altfel cardurile ar apărea o clipă goale
  useLayoutEffect(() => { const b = ref.current!.getBoundingClientRect(); set(b.bottom > -80 && b.top < innerHeight + 80) }, [])
  useEffect(() => { const o = new IntersectionObserver(e => set(e[e.length - 1].isIntersecting), { rootMargin: '80px' }); o.observe(ref.current!); return () => o.disconnect() }, [])
  return <div ref={ref} className="lab-peek__pic" aria-hidden inert><div className="lab-peek__scene">{near && <P />}</div></div>
}
