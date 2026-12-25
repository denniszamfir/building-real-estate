import { useRoute } from '../lib/router.ts'
import Biblioteca from './materiale/Biblioteca.tsx'
import { Comparatie, Intrebari } from './materiale/Comparatii.tsx'
import Fisa from './materiale/Fisa.tsx'
import './materiale/materiale.css'

/** Pagina „Materiale”: biblioteca, fișa unui material, comparațiile. */
export default function Materiale() {
  const r = useRoute()
  if (r.page === 'material') return <Fisa id={r.id} />
  if (r.page === 'comparatii') return <Intrebari />
  if (r.page === 'comparatie') return <Comparatie key={r.id} id={r.id} />
  return <Biblioteca />
}
