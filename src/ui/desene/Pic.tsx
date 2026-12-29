import type { PicId } from '../../content/types.ts'
import { Fundatie } from './Fundatie.tsx'
import { Plan } from './Plan.tsx'
import { Teren } from './Teren.tsx'
import './pic.css'

/** `value` e estimarea din clipa asta, iar `answer` apare după ce ai răspuns. */
export interface PicProps { name: PicId; value?: number; answer?: number }
const TEREN: PicId[] = ['verificari', 'limite', 'pot', 'loturi', 'fundatie', 'oferta'], FUNDATIE: PicId[] = ['greutate', 'talpa', 'fisura', 'inghet', 'fundatii', 'colt']
/** Desenul unui pas de lecție. Fiecare lecție își ține desenele în fișierul ei. */
export const Pic = (p: PicProps) => (TEREN.includes(p.name) ? <Teren {...p} /> : FUNDATIE.includes(p.name) ? <Fundatie {...p} /> : <Plan {...p} />)
