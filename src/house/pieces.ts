import type { HouseParams } from '../engine/params.ts'
import { CLEAR, STOREY } from '../engine/plan.ts'
import { GROUND, type Pin } from './build.ts'

/** O bucată a casei desfăcute: eticheta ei, pusă pe un colț al casei, și cu cât urcă față de locul în care stă de fapt. */
export interface Piece extends Pin { level: number; lift: number }

/** Bucățile casei, de jos în sus. Sub acoperișul în pantă nu e planșeu, ci doar grinzi, care rămân pe pereți. */
export function piecesOf(p: HouseParams, outer: { x: number; z: number }): Piece[] {
  const { x, z } = outer, two = p.floors === 2, flat = p.roof === 'terasa', out: Piece[] = []
  let lift = 0
  /** `gap` e cât urcă bucata peste cea de sub ea */
  const add = (layer: Pin['layer'], level: number, gap: number, y: number, title: string, text: string) => { lift += gap; out.push({ layer, level, lift, at: [x, y, z], title, text }) }
  add('teren', 0, 0, GROUND, 'Terenul', 'Groapa coboară până la pământul bun, sub adâncimea de îngheț.')
  add('fundatie', 0, 2.3, -0.2, 'Fundația', 'Stă în groapă. Primește greutatea de la pereți și o împarte pe pământ.')
  for (let l = 0; l < p.floors; l++) {
    add('pereti', l, 1.7, l * STOREY + 1.35, !two ? 'Pereții' : l ? 'Pereții de la etaj' : 'Pereții de la parter', l ? 'Stau peste pereții de la parter, ca greutatea să coboare drept.' : 'Stau pe fundație și duc la ea greutatea de deasupra.')
    if (l + 1 < p.floors || flat) add('plansee', l, 1.4, l * STOREY + CLEAR + 0.11, !two ? 'Planșeul' : l ? 'Planșeul de peste etaj' : 'Planșeul de peste parter', l + 1 < p.floors ? 'Se sprijină pe pereți. E tavan pentru parter și podea pentru etaj.' : 'Se sprijină pe pereți și ține straturile acoperișului.')
  }
  add('acoperis', p.floors - 1, flat ? 1.2 : 2, p.floors * STOREY + (flat ? 0.3 : 0.5), 'Acoperișul', flat ? 'Izolația și membrana stau pe planșeu și țin apa afară.' : 'Se sprijină pe pereți și trimite apa dincolo de ei.')
  return out
}
