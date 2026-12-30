import { ArrowLeft, ArrowUpRight, Check, LockSimple } from '@phosphor-icons/react'
import { LABS, type LabId } from '../content/types.ts'
import { Lab } from '../labs/index.tsx'
import { Peek } from '../labs/Previzualizari.tsx'
import { labOpen, usePlan } from '../lib/plan.ts'
import { href, useRoute } from '../lib/router.ts'
import { tilt, untilt } from '../ui/light.ts'

const INFO: Record<LabId, { title: string; nav: string; can: string[] }> = {
  perete: { title: 'Construiește un perete', nav: 'Perete', can: ['Pui straturile în ce ordine vrei', 'Muți izolația afară sau înăuntru', 'Vezi unde se face apă în zid'] },
  incalzire: { title: 'Cât costă căldura în 20 de ani', nav: 'Încălzire', can: ['Alegi mărimea casei și izolația', 'Pui prețurile tale la energie', 'Compari costul total, an de an'] },
  electric: { title: 'Împarte casa pe circuite', nav: 'Electric', can: ['Împarți aparatele pe circuite', 'Alegi cablul și siguranța', 'Pornești tot și vezi ce sare'] },
  scurgere: { title: 'Panta care nu se înfundă', nav: 'Scurgere', can: ['Alegi țeava și îi schimbi panta', 'Vezi ce trece și ce se depune', 'Afli cât loc îți trebuie în podea'] },
  beton: { title: 'Cât beton comanzi', nav: 'Beton', can: ['Pui cotele la talpă, placă sau stâlpi', 'Afli volumul și câți saci cumperi', 'Vezi ce strică apa în plus'] },
  camera: { title: 'Încape mobila?', nav: 'Cameră', can: ['Pui mobila la mărimea ei reală', 'O muți și o rotești în cameră', 'Vezi pe unde mai ai loc să treci'] },
  plan: { title: 'Desenează un plan', nav: 'Plan', can: ['Tragi pereții pe caroiaj', 'Pui uși, ferestre și nume', 'Afli pe loc ce ai greșit'] },
}
/** Pe laboratoarele închise: o întrebare la care răspunde laboratorul. */
const HOOK: Partial<Record<LabId, string>> = {
  camera: 'Patul încape. Tu mai ajungi la fereastră?',
  scurgere: 'De ce se înfundă o țeavă cu pantă prea mare?',
  plan: 'Găsești greșeala înainte să ridici pereții?',
  beton: 'Saci sau autobetonieră?',
  incalzire: 'Ce pare ieftin azi mai e ieftin peste 20 de ani?',
  electric: 'De ce sare siguranța când pornești cuptorul?',
}

function Index() {
  const paid = usePlan(s => s.paid)
  return <main className="page"><div className="wrap lab-index">
    <header><h1>Laborator</h1><p>Aici strici fără să coste nimic. Fiecare masă de lucru îți arată pe loc ce se întâmplă și de ce.</p>
      {!paid && <dl className="lab-index__plan"><div><dt>gratuit</dt><dd className="num">1</dd></div><div><dt>în varianta completă</dt><dd className="num">{LABS.length - 1}</dd></div></dl>}</header>
    {(['perete', 'camera', 'scurgere', 'plan', 'beton', 'incalzire', 'electric'] as LabId[]).map(id => {
      const open = labOpen(id, paid), { title, can } = INFO[id]
      return <a key={id} href={open ? href('lab', id) : href('preturi')} className={`lab-peek lab-peek--${id} ${open ? '' : 'is-locked'} ${!paid && open ? 'is-free' : ''}`} onPointerMove={e => tilt(e, 1.5)} onPointerLeave={untilt}>
        <div className="lab-peek__top"><Peek id={id} />
          {!open && <div className="lab-peek__lock"><p>{HOOK[id]}</p><span className="lab-peek__cta slide"><LockSimple size={17} aria-hidden />Vezi varianta completă</span></div>}</div>
        {!paid && open && <span className="lab-peek__free">Laborator gratuit</span>}
        <div className="lab-peek__text"><div><h2>{title}</h2><ul>{can.map(x => <li key={x}><Check size={15} weight="bold" aria-hidden />{x}</li>)}</ul></div>
          {open && (paid ? <span className="icon" aria-hidden><ArrowUpRight size={20} /></span> : <span className="lab-peek__cta">Intră în laborator<i><ArrowUpRight size={18} aria-hidden /></i></span>)}</div>
      </a> })}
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
