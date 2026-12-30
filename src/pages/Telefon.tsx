import { PaperPlaneTilt } from '@phosphor-icons/react'
import { lazy, Suspense, useState } from 'react'
import casa from '../assets/telefon/casa-desfacuta.webp'
import { href, parsePath, useRoute } from '../lib/router.ts'
import { trimite, type Trimis } from '../lib/trimite.ts'
import { Button } from '../ui/kit.tsx'
import { Mark } from '../ui/Mark.tsx'
import './telefon.css'

const SPUS: Record<Trimis, string> = { trimis: '', renuntat: '', copiat: 'Linkul e copiat. Lipește-l într-un mesaj către tine.', 'de-mana': 'Copiază linkul de mai jos și trimite-l ție.' }

const DateLimite = lazy(() => import('./DateLimite.tsx'))

/** Titlul și descrierea paginii la care duce linkul, scrise în pagină la build. Pe prima pagină nu spun nimic nou. */
const tinta = () => ['start', 'casa', 'date-si-limite'].includes(parsePath(location.pathname).page) ? null : { titlu: document.title.replace(/ \| Prispa$/, ''), text: document.querySelector<HTMLMetaElement>('meta[name=description]')?.content }

/** Ce vede cine deschide Prispa pe telefon: ce e și cum ajunge la ea de pe calculator. */
export default function Telefon() {
  const [st, setSt] = useState<Trimis>('renuntat'), [la] = useState(tinta)
  // singura pagină care se citește și pe telefon: ce nu înlocuiește Prispa și ce date rămân la tine
  if (useRoute().page === 'date-si-limite') return <Suspense fallback={<div className="page" />}><a className="brand tel__acasa" href={href('start')}><Mark />Prispa</a><DateLimite /></Suspense>
  return <main className="page tel">
    <p className="brand"><Mark />Prispa</p>
    <h1>Înveți cum se construiește o casă</h1>
    <img src={casa} width="900" height="900" alt="Casă 3D desfăcută pe bucăți: acoperișul, etajul, parterul, fundația și terenul" />
    <p className="tel__what">Generezi o casă 3D, o desfaci strat cu strat și faci lecții scurte cu exerciții, de la teren la mobilă.</p>
    <section className="glass panel tel__go">
      <h2>Deschide Prispa pe calculator</h2>
      <p>Casa 3D și lecțiile au nevoie de un ecran mare. Trimite-ți linkul și continuă de acolo.</p>
      {la && <p><b>{la.titlu}</b><br />{la.text}</p>}
      {/* linkul de acum, cu tot cu lecția la care duce */}
      <Button onClick={async () => setSt(await trimite(location.href, navigator))}><PaperPlaneTilt size={18} />Trimite-ți linkul</Button>
      <p className="small" role="status">{SPUS[st]}</p>
      {st === 'de-mana' && <p className="small tel__url">{location.href}</p>}
    </section>
    <p className="small mute">E gratuită și nu îți cere cont. <a href={href('date-si-limite')}>Date și limite</a></p>
  </main>
}
