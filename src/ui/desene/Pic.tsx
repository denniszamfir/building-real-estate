import type { PicId } from '../../content/types.ts'
import { acoperis } from './Acoperis.tsx'
import { ferestre } from './Ferestre.tsx'
import { fundatie } from './Fundatie.tsx'
import { finisaje } from './Finisaje.tsx'
import { incalzire } from './Incalzire.tsx'
import { instalatii } from './Instalatii.tsx'
import { Plan } from './Plan.tsx'
import type { Pics } from './macheta.tsx'
import { renovare } from './Renovare.tsx'
import { structura } from './Structura.tsx'
import { Teren } from './Teren.tsx'
import './pic.css'

/** `value` e estimarea din clipa asta, iar `answer` apare după ce ai răspuns. */
export interface PicProps { name: PicId; value?: number; answer?: number }
const TEREN: PicId[] = ['verificari', 'limite', 'pot', 'loturi', 'fundatie', 'oferta']
const REST: Pics = { ...fundatie, ...structura, ...acoperis, ...ferestre, ...instalatii, ...incalzire, ...finisaje, ...renovare }
/** Desenul unui pas de lecție. Fiecare lecție își ține desenele în fișierul ei. */
export const Pic = (p: PicProps) => REST[p.name]?.(p) ?? (TEREN.includes(p.name) ? <Teren {...p} /> : <Plan {...p} />)
