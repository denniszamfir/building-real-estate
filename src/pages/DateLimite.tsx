import { ArrowSquareOut, ChartBar, Cookie, FloppyDisk, HardDrives } from '@phosphor-icons/react'
import type { ReactNode } from 'react'
import { CREDITS, type Credit } from '../lib/credite.ts'
import { href } from '../lib/router.ts'
import './date-limite.css'

/** DE COMPLETAT înainte de publicare: adresa de email de pe pagină. Cât timp lipsește, pagina o spune vizibil. */
const EMAIL: string | null = null

const GITHUB = 'https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages#data-collection'
const GITHUB_DATE = 'https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement'
const Out = ({ to, children }: { to: string; children: ReactNode }) => <a href={to} target="_blank" rel="noreferrer">{children}<ArrowSquareOut size={14} aria-label="se deschide în altă filă" /></a>

const foto = Object.values(CREDITS).filter((c): c is Credit => !('ai' in c)).filter((c, i, all) => all.findIndex(x => x.source === c.source) === i)
const cuAi = Object.values(CREDITS).some(c => 'ai' in c)

/** Ce nu este Prispa, ce se întâmplă cu datele și de unde sunt imaginile. Ce scrie la date trebuie să rămână adevărat în cod. */
export default function DateLimite() {
  return <main className="page"><div className="wrap limite">
    <header><h1>Date și limite</h1><p>Ce nu înlocuiește Prispa și ce știe despre tine.</p></header>
    <section className="glass" aria-labelledby="limite-limite">
      <h2 id="limite-limite">Ce nu este</h2>
      <p className="limite__mare">Prispa e pentru învățat. Nu ține loc de proiect, de arhitect sau de inginer.</p>
      <p>Casa 3D și planurile te ajută să înțelegi, dar nu construi după ele. Costurile și valorile tehnice sunt orientative, din decembrie 2026. Pentru casa ta, întreabă un arhitect și un inginer, iar pentru gaz și curent, un instalator și un electrician autorizați.</p>
    </section>
    <section className="glass" aria-labelledby="limite-contact">
      <h2 id="limite-contact">Ai găsit o greșeală?</h2>
      <p>Scrie-ne și o corectăm. La fel și pentru o cifră veche.</p>
      <p className="limite__mare">{EMAIL ? <a href={`mailto:${EMAIL}`}>{EMAIL}</a> : <mark>De completat: adresa de email</mark>}</p>
    </section>
    <section className="glass limite__lat" aria-labelledby="limite-date">
      <h2 id="limite-date">Datele tale</h2>
      <ul className="limite__date">
        <li><FloppyDisk size={24} aria-hidden /><h3>Progresul stă la tine</h3><p>Casa, lecțiile făcute și răspunsurile se salvează doar în browserul tău. Dacă ștergi datele site-ului, dispar. Le poți păstra într-un fișier, din pagina <a href={href('lectii')}>Lecții</a>.</p></li>
        <li><Cookie size={24} aria-hidden /><h3>Fără cont și fără cookie-uri</h3><p>Prispa nu îți cere numele sau emailul și nu pune cookie-uri.</p></li>
        <li><HardDrives size={24} aria-hidden /><h3>GitHub îți vede adresa IP</h3><p>Site-ul stă pe GitHub Pages. GitHub <Out to={GITHUB}>păstrează adresa IP</Out> a vizitatorilor, pentru securitate, după <Out to={GITHUB_DATE}>regulile lui</Out>.</p></li>
        <li><ChartBar size={24} aria-hidden /><h3>Fără statistici</h3><p>Acum nu numărăm vizitele și nu urmărim ce faci pe site. Dacă se schimbă, scriem aici.</p></li>
      </ul>
    </section>
    <section className="glass limite__lat" aria-labelledby="limite-imagini">
      <h2 id="limite-imagini">De unde sunt imaginile</h2>
      <p>Casa 3D și desenele sunt făcute în Prispa. Fotografiile materialelor au licență liberă și sunt micșorate, unele și cu lumina sau culoarea schimbate.{cuAi && ' O imagine făcută cu AI e marcată în fișa ei.'}</p>
      <details><summary>Autorii celor {foto.length} fotografii</summary><ul className="limite__foto">{foto.map(c => <li key={c.source}><Out to={c.source}>{c.title}</Out><span className="xs mute">{c.author}, <a href={c.licenseUrl} target="_blank" rel="noreferrer">{c.license}</a></span></li>)}</ul></details>
      <p className="small mute">Fontul e Geologica, cu licența OFL. Iconițele sunt Phosphor, cu licența MIT.</p>
    </section>
  </div></main>
}
