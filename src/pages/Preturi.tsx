import { ArrowRight, Check } from '@phosphor-icons/react'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { isExercise, MATERIALS, MODULES, PAID } from '../content/index.ts'
import { LABS } from '../content/types.ts'
import { FREE, nextLesson } from '../lib/drum.ts'
import { PRET, usePlan } from '../lib/plan.ts'
import { confirma, cumpara, intors, PLATA, reverifica, type Stare } from '../lib/plata.ts'
import { href } from '../lib/router.ts'
import { useStore } from '../lib/store.ts'
import { LinkButton, PeekButton } from '../ui/kit.tsx'
import { follow } from '../ui/light.ts'
import { count as say } from './materiale/text.ts'
import './preturi.css'

const exercises = (ls: typeof PAID) => say(ls.reduce((a, l) => a + l.steps.filter(isExercise).length, 0), 'exercițiu', 'exerciții')
const lessons = (n: number) => say(n, 'lecție', 'lecții')

/** Câte o coloană de modul, cu lecția gratuită jos. */
const Blocks = ({ label }: { label: string }) => <div className="plan__blocks" role="img" aria-label={label}>{MODULES.map(m => <span key={m.id}>{PAID.filter(l => l.module.id === m.id).map(l => <i key={l.id} />)}<i className="is-free" /></span>)}</div>
const List = ({ items }: { items: ReactNode[] }) => <ul>{items.map((x, i) => <li key={i}><Check size={20} weight="bold" aria-hidden />{x}</li>)}</ul>

const Yours = () => <span className="plan__yours">Planul tău</span>

/** Cine a plătit vede doar ce are: nimic de cumpărat a doua oară. */
function Owned() {
  const { done, at } = useStore(), card = useRef<HTMLElement>(null), open = PAID.filter(l => l.steps.length)
  const next = open.find(l => at[l.id] && !done[l.id]) ?? nextLesson(done, at) ?? open.find(l => !done[l.id]), begun = [...FREE, ...open].some(l => done[l.id] || at[l.id])
  useEffect(() => follow(card.current!), [])
  useEffect(() => { if (PLATA) void reverifica() }, [])
  return <main className="page"><div className="wrap plans">
    <header><h1>Ai varianta completă.</h1><p>Toate lecțiile și laboratoarele sunt deschise.<br />Nu mai ai nimic de plătit.</p></header>
    <section ref={card} className="plan plan--full plan--owned glow" aria-labelledby="plan-complet">
      <div className="plan__side">
        <h2 id="plan-complet">Complet<Yours /></h2>
        <div className="plan__price"><p className="big big--l">Plătit</p><p>O singură dată, fără abonament</p></div>
        <div className="plan__what"><Blocks label={`${MODULES.length} module, cu toate lecțiile deschise`} /><p>Toate cele {lessons(FREE.length + PAID.length)}</p></div>
        <LinkButton className="peekbtn" href={next ? href('lectie', next.id) : href('lectii')}>{!next ? 'Vezi lecțiile' : begun ? 'Continuă lecțiile' : 'Începe prima lecție'}<ArrowRight size={17} weight="bold" /></LinkButton>
      </div>
      <div className="plan__plus"><p><b>Ce ai în plan:</b></p>
        <List items={[`${lessons(FREE.length + PAID.length)}, cu ${exercises([...FREE, ...PAID])}`, `${say(LABS.length, 'laborator', 'laboratoare')}: perete, plan, mobilă, scurgere, beton, căldură și circuite`, 'Casa 3D, pe care o schimbi cum vrei', `${say(MATERIALS.length, 'material', 'materiale')}, cu poză și ce sunt`, 'Compari variantele de zid, acoperiș, izolație și încălzire', 'Împarți banii pe etape și știi ce să ceri meșterilor']} /></div>
    </section>
  </div></main>
}

const SPUNE: Record<Stare, string> = {
  nimic: '', deschid: 'Se deschide pagina de plată.', verific: 'Verificăm plata.',
  indisponibila: 'Plata nu e disponibilă încă. Nu ai plătit nimic.',
  anulata: 'Ai renunțat la plată. Nu ai plătit nimic.',
  neplatita: 'Plata nu a fost făcută. Poți încerca din nou.',
  stripe: 'Nu am putut vorbi cu serviciul de plată. Încearcă din nou.', cerere: 'Ceva nu a mers. Încearcă din nou.',
  // astea două apar doar pe calculatorul de lucru
  'fara-cheie': 'Lipsește cheia Stripe de test din .env.local.', 'cheie-reala': 'Cheia Stripe nu e de test. Folosește una din sandbox.',
}

/** Plata se face pe pagina Stripe. La întoarcere, serverul întreabă Stripe dacă s-a plătit. Lista spune doar ce e închis acum. */
function Offer() {
  const { done, at } = useStore(), next = nextLesson(done, at), begun = FREE.some(l => done[l.id] || at[l.id])
  const full = useRef<HTMLElement>(null), [stare, setStare] = useState<Stare>(() => !PLATA || !intors() ? 'nimic' : intors() === 'anulata' ? 'anulata' : 'verific')
  useEffect(() => follow(full.current!), [])
  useEffect(() => {
    const id = PLATA && intors(); if (!id) return
    // numărul plății nu rămâne în adresă decât dacă verificarea nu a mers, ca reîncărcarea să încerce din nou
    const curat = () => history.replaceState(null, '', location.pathname)
    if (id === 'anulata') return curat()
    let on = true
    void confirma(id).then(s => { if (s !== 'stripe' && intors() === id) curat(); if (on) setStare(s) })
    return () => { on = false }
  }, [])
  // „înapoi” de pe pagina Stripe poate reda pagina așa cum era, cu butonul oprit
  useEffect(() => { const f = (e: PageTransitionEvent) => { if (e.persisted) setStare('nimic') }; addEventListener('pageshow', f); return () => removeEventListener('pageshow', f) }, [])
  const buy = () => { if (!PLATA) return setStare('indisponibila'); setStare('deschid'); void cumpara().then(setStare) }
  return <main className="page"><div className="wrap plans">
    <header><h1>Începe gratuit. Continuă când alegi.</h1><p>Gratuit înveți cum funcționează o casă.<br />În varianta plătită înveți ce să alegi pentru a ta.</p></header>
    <section className="plan glass" aria-labelledby="plan-gratuit">
      <h2 id="plan-gratuit">Gratuit<Yours /></h2>
      <div className="plan__price"><p className="big big--l">0<span className="big__unit">lei</span></p><p>Fără cont și fără card</p></div>
      <div className="plan__what"><Blocks label={`${MODULES.length} module, cu prima lecție deschisă în fiecare`} /><p>Prima lecție din fiecare modul</p></div>
      {next ? <LinkButton kind="soft" href={href('lectie', next.id)}>{begun ? 'Continuă lecțiile' : 'Începe prima lecție'}<ArrowRight size={18} /></LinkButton> : <LinkButton kind="soft" href={href('lectii')}>Vezi lecțiile<ArrowRight size={18} /></LinkButton>}
      <List items={[`${lessons(FREE.length)}, cu ${exercises(FREE)}`, 'Casa 3D, pe care o schimbi cum vrei', 'Laboratorul în care construiești un perete', `${say(MATERIALS.length, 'material', 'materiale')}, cu poză și ce sunt`, 'Comparații între materiale']} />
    </section>
    <section ref={full} className="plan plan--full glow" aria-labelledby="plan-complet">
      <h2 id="plan-complet">Complet</h2>
      <div className="plan__price"><p className="big big--l">{PRET}<span className="big__unit">lei</span></p><p>Plătești o singură dată, fără abonament</p></div>
      <div className="plan__what"><Blocks label={`${MODULES.length} module, cu toate lecțiile deschise`} /><p>Toate cele {lessons(FREE.length + PAID.length)}</p></div>
      <div className="plan__buy"><PeekButton label="Cumpără" peek="varianta completă" joined enter={false} disabled={stare === 'deschid' || stare === 'verific'} onClick={buy} />
        <p role="status">{SPUNE[stare] && <span key={stare}>{SPUNE[stare]}</span>}</p></div>
      <div className="plan__plus"><p><b>Tot ce e gratuit, plus:</b></p>
        <List items={[`Încă ${lessons(PAID.length)}, cu ${exercises(PAID)}`, `Încă ${say(LABS.length - 1, 'laborator', 'laboratoare')}: plan, mobilă, scurgere, beton, căldură și circuite`, 'Compari variantele de zid, acoperiș, izolație și încălzire', 'Împarți banii pe etape și știi ce să ceri meșterilor']} /></div>
    </section>
    <p className="plans__safe"><b>Ce ține de siguranță rămâne gratuit:</b> ziduri portante, armătură, gaz, curent și azbest. <a href={href('date-si-limite')}>Date și limite</a></p>
  </div></main>
}

export default function Preturi() { return usePlan(s => s.paid) ? <Owned /> : <Offer /> }
