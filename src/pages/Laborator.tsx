import { ArrowLeft, ArrowUpRight, LockSimple } from '@phosphor-icons/react'
import { LABS, type LabId } from '../content/types.ts'
import { Lab } from '../labs/index.tsx'
import { Peek } from '../labs/Previzualizari.tsx'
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
      {!paid && <p className="lab-index__plan">Primul laborator e gratuit. Celelalte șase vor fi în varianta completă.</p>}</header>
    {(['perete', 'camera', 'scurgere', 'plan', 'beton', 'incalzire', 'electric'] as LabId[]).map(id => {
      const open = labOpen(id, paid), { title, text } = INFO[id]
      return <a key={id} href={open ? href('lab', id) : href('preturi')} className={`lab-peek lab-peek--${id} ${open ? '' : 'is-locked'}`}>
        <Peek id={id} />
        {!open && <div className="lab-peek__lock"><p>{HOOK[id]}</p><span className="lab-peek__cta"><LockSimple size={17} aria-hidden />Vezi varianta completă</span></div>}
        {!paid && open && <span className="lab-peek__free">Laborator gratuit</span>}
        <div className="lab-peek__text"><div><h2>{title}</h2>{open && <p>{text}</p>}</div>
          {open ? !paid ? <span className="lab-peek__cta">Intră în laborator<ArrowUpRight size={18} aria-hidden /></span> : <span className="icon" aria-hidden><ArrowUpRight size={20} /></span> : <span className="lab-peek__soon">În curând</span>}</div>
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
