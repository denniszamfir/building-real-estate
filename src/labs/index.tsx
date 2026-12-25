import type { LabId } from '../content/types.ts'
import Beton from './Beton.tsx'
import Camera from './Camera.tsx'
import Electric from './Electric.tsx'
import Incalzire from './Incalzire.tsx'
import Perete from './Perete.tsx'
import Schita from './Schita.tsx'
import Scurgere from './Scurgere.tsx'
import './labs.css'

const LAB = { perete: Perete, incalzire: Incalzire, electric: Electric, scurgere: Scurgere, beton: Beton, camera: Camera, plan: Schita } satisfies Record<LabId, unknown>
/** Un laborator, folosit și în pagina Laborator, și în interiorul unei lecții (compact). */
export function Lab({ id, compact }: { id: LabId; compact?: boolean }) { const L = LAB[id]; return <L compact={compact} /> }
