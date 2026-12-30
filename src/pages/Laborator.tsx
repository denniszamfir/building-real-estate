import { ArrowLeft, ArrowUpRight, LockSimple } from '@phosphor-icons/react'
import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { LABS, type LabId } from '../content/types.ts'
import { Lab } from '../labs/index.tsx'
import { BETON_DEFAULT, checks, circuitState, FUEL_PRICE, heating, layer, ROOMS, wall, widestPath, type Circuit, type Room } from '../labs/calc.ts'
import { PourStage, useFill } from '../labs/Beton.tsx'
import { Plan } from '../labs/Camera.tsx'
import { Breaker } from '../labs/Electric.tsx'
import { HeatChart } from '../labs/Incalzire.tsx'
import { calm } from '../labs/parts.tsx'
import { WallStage } from '../labs/Perete.tsx'
import { SketchPlan } from '../labs/Schita.tsx'
import { checkPlan, FAULTY, GOOD } from '../labs/schita.ts'
import { DrainStage } from '../labs/Scurgere.tsx'
import { labOpen, usePlan } from '../lib/plan.ts'
import { href, useRoute } from '../lib/router.ts'

const INFO: Record<LabId, { title: string; nav: string; text: string }> = {
  perete: { title: 'Construiește un perete', nav: 'Perete', text: 'Pui straturi, muți izolația și vezi unde se face apă.' },
  incalzire: { title: 'Cât costă căldura în 20 de ani', nav: 'Încălzire', text: 'Compari sistemele la prețurile tale.' },
  electric: { title: 'Împarte casa pe circuite', nav: 'Electric', text: 'Alegi cablul și siguranța, apoi pornești tot.' },
  scurgere: { title: 'Panta care nu se înfundă', nav: 'Scurgere', text: 'Prea mică se depune, prea mare fuge apa.' },
  beton: { title: 'Cât beton comanzi', nav: 'Beton', text: 'Volum, saci și ce strică un strop de apă în plus.' },
  camera: { title: 'Încape mobila?', nav: 'Cameră', text: 'Tragi piesele și vezi pe unde mai treci.' },
  plan: { title: 'Desenează un plan', nav: 'Plan', text: 'Tragi pereții pe caroiaj și afli pe loc ce ai greșit.' },
}
/** Un ceas lent pentru previzualizări; stă pe loc dacă omul a cerut mișcare redusă. */
const useBeat = (n: number, ms: number) => { const [i, set] = useState(0); useEffect(() => { if (calm()) return; const t = setInterval(() => set(x => (x + 1) % n), ms); return () => clearInterval(t) }, [n, ms]); return i }

function PWall() {
  const b = useBeat(2, 3600), out = useMemo(() => [layer('deco'), layer('vata', 120), layer('caramida'), layer('interior')], []), inn = useMemo(() => [layer('ciment'), layer('caramida'), layer('vata', 120), layer('gips')], []), l = b ? inn : out
  return <><WallStage mini layers={l} tOut={-10} res={wall(l, -10)} /><span className="lab-peek__note">{b ? 'Izolația înăuntru: apă în spatele ei' : 'Izolația afară: zidul rămâne uscat'}</span></>
}
function PDrain() { const b = useBeat(3, 7000), s = [1, 2.5, 9][b]; return <><DrainStage mini d={110} slope={s} reset={b} /><span className="lab-peek__note">{['1 cm pe metru: se depune', '2,5 cm pe metru: trece tot', '9 cm pe metru: apa fuge'][b]}</span></> }
function PRoom() { const b = useBeat(2, 3600), r = useMemo<Room[]>(() => { const a = ROOMS.dormitor(), c = structuredClone(a); c.items[0] = { ...c.items[0], w: 140, y: 80 }; c.items[2] = { ...c.items[2], w: 100, d: 50, y: 290 }; return [a, c] }, []), d = useMemo(() => r.map(x => ({ p: widestPath(x), c: checks(x) })), [r]); return <Plan mini room={r[b]} path={d[b].p} marks={d[b].c} /> }
function PPlan() { const b = useBeat(2, 3600), s = b ? GOOD : FAULTY, m = useMemo(() => checkPlan(s), [s]); return <><SketchPlan mini s={s} marks={m} /><span className="lab-peek__note">{b ? 'Fiecare ușă are loc' : 'Două uși se lovesc'}</span></> }
function PBeton() { const b = useBeat(2, 5200), f = useFill(String(b), 3200); return <PourStage mini shape={b ? 'stalp' : 'talpa'} dims={b ? { ...BETON_DEFAULT.stalp, n: 3 } : BETON_DEFAULT.talpa} fill={f} /> }
function PHeat() { const b = useBeat(3, 2600), pair = ([['centrala-electrica', 'pompa-caldura-aer-apa'], ['centrala-peleti', 'centrala-lemne'], ['centrala-electrica', 'centrala-peleti']] as [string, string][])[b], rows = useMemo(() => heating({ m2: 130, need: 60, floor: true, prices: FUEL_PRICE, distribution: false, replace: false }).rows, []); return <HeatChart mini rows={rows} pair={pair} year={15} /> }
function PBoard() { const b = useBeat(2, 1900), cs: Circuit[] = [{ section: 1.5, breaker: 10 }, { section: 2.5, breaker: 16 }, { section: 6, breaker: 32 }].map((x, i) => ({ key: i, rcd: true, items: ['iluminat', 'cuptor', 'plita'].slice(i, i + 1), tripped: i === 1 && b === 1, ...x }) as Circuit); return <div className="lab-peek__rail">{cs.map((c, i) => <Breaker key={i} c={c} st={circuitState(c, new Set())} i={i} />)}</div> }
const PEEK: Record<LabId, () => ReactNode> = { perete: PWall, scurgere: PDrain, camera: PRoom, beton: PBeton, incalzire: PHeat, electric: PBoard, plan: PPlan }

function Index() {
  const paid = usePlan(s => s.paid)
  return <main className="page"><div className="wrap lab-index">
    <header><h1>Laborator</h1><p>Aici strici fără să coste nimic. Fiecare masă de lucru îți arată pe loc ce se întâmplă și de ce.</p></header>
    {(['perete', 'camera', 'scurgere', 'plan', 'beton', 'incalzire', 'electric'] as LabId[]).map(id => { const P = PEEK[id], look = `lab-peek lab-peek--${id}`, body = <><div className="lab-peek__pic" aria-hidden inert><P /></div><div className="lab-peek__text"><h2>{INFO[id].title}</h2><p>{INFO[id].text}</p></div></>
      return labOpen(id, paid) ? <a key={id} href={href('lab', id)} className={look}>{body}<span className="icon" aria-hidden><ArrowUpRight size={20} /></span></a>
        : <a key={id} href={href('preturi')} className={`${look} is-soon`}>{body}<span className="lab-peek__soon"><LockSimple size={16} aria-hidden />În curând</span></a> })}
  </div></main>
}

export default function Laborator() {
  const r = useRoute(), id = r.page === 'lab' && (LABS as readonly string[]).includes(r.id) ? (r.id as LabId) : null, paid = usePlan(s => s.paid)
  if (!id || !labOpen(id, paid)) return <Index />
  return <main className="page lab-page"><div className="lab-page__in">
    <header className="lab-page__head"><a className="icon" href={href('laborator')} aria-label="Înapoi la laboratoare"><ArrowLeft size={20} /></a><h1>{INFO[id].title}</h1>
      {paid && <nav className="pills pills--card pills--small" aria-label="Laboratoare">{LABS.map(l => <a key={l} className="pill" href={href('lab', l)} aria-current={l === id ? 'page' : undefined}>{INFO[l].nav}</a>)}</nav>}</header>
    <Lab key={id} id={id} />
  </div></main>
}
