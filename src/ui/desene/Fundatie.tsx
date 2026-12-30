import { STOREY } from '../../engine/plan.ts'
import { APA, Arrow, Ball, Box, Colt, Cut, EMBER, INK, Line, Plate, Rod, Show, Soil, Tag, type Paint, type Pics, type V3 } from './macheta.tsx'

/** Un camion cu benă, cu fața spre dreapta. `part` e cât din benă e plin, iar cele goale rămân cenușii. */
function Camion({ x, z, part, right }: { x: number; z: number; part: number; right: boolean }) {
  const on = part > 0, gol = '#d3d8d7' as const, dark = on ? '#2b2f32' : '#bcc2c1', wall = on ? '#f4f5f4' : gol, x0 = x - 1.25, x1 = x + 0.5
  return <>{right && <Box a={[x - 1.42, 0, z - 0.68]} b={[x + 1.42, 0.03, z + 0.68]} m={VERDE} />}
    <Box a={[x - 1.25, 0.24, z - 0.34]} b={[x + 1.2, 0.36, z + 0.34]} m={dark} />{[-0.95, -0.5, 0.88].flatMap(q => [-0.46, 0.3].map(k => <Rod key={`${q}/${k}`} a={[x + q, 0.2, z + k]} b={[x + q, 0.2, z + k + 0.16]} r={0.2} m={dark} />))}
    <Box a={[x + 0.62, 0.36, z - 0.42]} b={[x + 1.25, 1.12, z + 0.42]} m={wall} /><Box a={[x + 0.86, 0.7, z - 0.43]} b={[x + 1.26, 1, z + 0.43]} m={on ? '#33434c' : dark} />
    <Box a={[x0, 0.36, z - 0.46]} b={[x1, 0.44, z + 0.46]} m={wall} />{[-0.46, 0.42].map(k => <Box key={k} a={[x0, 0.44, z + k]} b={[x1, 0.72, z + k + 0.04]} m={wall} />)}{[x0, x1 - 0.04].map(q => <Box key={q} a={[q, 0.44, z - 0.42]} b={[q + 0.04, 0.72, z + 0.42]} m={wall} />)}
    {on && <Box a={[x0 + 0.04, 0.44, z - 0.42]} b={[x0 + 0.04 + 1.67 * part, 1.02, z + 0.42]} m={EMBER} />}</>
}

const X = 2.84
const LOOK: V3 = [0.42, 0.3, 1]
const casa = { to: [0, 1.1, 0.4] as V3, dir: LOOK, w: 11, h: 9 }
const Feet = ({ sun, y = -0.18 }: { sun?: boolean; y?: number }) => <>{[-X, X].map(x => <group key={x}><Box a={[x - 0.16, y - 0.72, -1.6]} b={[x + 0.16, y, 2.03]} m={sun ? 'sun' : 'concrete'} /><Box a={[x - 0.55, y - 1.1, -1.6]} b={[x + 0.55, y - 0.72, 2.03]} m={sun ? 'sun' : 'concrete'} /></group>)}</>
/** Zidul și talpa lui, iarna. */
const Winter = ({ y }: { y: number }) => <>
  <Box a={[-3.4, -2.6, -1]} b={[3.4, -1, 1]} m="soil" /><Box a={[-3.4, -1, -1]} b={[3.4, 0, 1]} m="#a9cfe6" /><Box a={[-3.4, 0, -1]} b={[3.4, 0.14, 1]} m="#ffffff" />
  <Box a={[-0.3, y + 0.35, -1]} b={[0.3, 0.1, 1.03]} m="concrete" /><Box a={[-0.3, 0.1, -1]} b={[0.3, 2.1, 1.03]} m="hollowbrick" /><Box a={[-0.8, y, -1]} b={[0.8, y + 0.35, 1.03]} m="concrete" />
  <Tag at={[2.3, -1, 1.1]}>până aici îngheață</Tag></>
const strat = (x0: number, x1: number, z0: number, z1: number, m: 'grass' | 'soil' | 'sand', y0: number, y1: number) => <Box key={[x0, z0, y0].join()} a={[x0, y0, z0]} b={[x1, y1, z1]} m={m} />

// ---------- lecțiile plătite ----------
/** Numere amestecate, dar mereu aceleași: pietrele nu sar la redesenare. */
const rnd = (i: number, k = 0) => { const s = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return s - Math.floor(s) }
const VERDE = '#1f7a4d', PIETRE: Paint[] = ['#8a7f73', '#b9ad9b', '#77736c', '#9b8a78']
/** O bucată de beton tăiată: pietriș în pastă și, când apa e multă, pori. */
const Bloc = ({ pori }: { pori?: boolean }) => <><Box a={[-2.4, 0, -1.2]} b={[2.4, 2.6, 1.2]} m="#c3c3be" />
  {Array.from({ length: 75 }, (_, i) => { const r = 0.1 + rnd(i) * 0.14, x = -2.18 + (i % 15) * 0.31 + (rnd(i, 1) - 0.5) * 0.14, y = 0.27 + Math.floor(i / 15) * 0.51 + (rnd(i, 2) - 0.5) * 0.22; return <Ball key={i} at={[x, y, 1.2 - r * 0.85]} r={r} m={PIETRE[i % 4]} /> })}
  {Array.from({ length: 60 }, (_, i) => { const r = 0.1 + rnd(i, 3) * 0.14; return <Ball key={`s${i}`} at={[-2.18 + (i % 15) * 0.31, 2.6 - r * 0.85, -0.9 + Math.floor(i / 15) * 0.58 + (rnd(i, 4) - 0.5) * 0.2]} r={r} m={PIETRE[(i + 1) % 4]} /> })}
  {Array.from({ length: 35 }, (_, i) => { const r = 0.1 + rnd(i, 11) * 0.14; return <Ball key={`d${i}`} at={[2.4 - r * 0.85, 0.27 + Math.floor(i / 7) * 0.51 + (rnd(i, 12) - 0.5) * 0.2, -0.95 + (i % 7) * 0.31]} r={r} m={PIETRE[(i + 2) % 4]} /> })}
  {pori && Array.from({ length: 90 }, (_, i) => { const x = -2.3 + rnd(i, 5) * 4.6, y = 0.1 + rnd(i, 6) * 2.4, r = 0.03 + rnd(i, 7) * 0.045; return <Rod key={`p${i}`} a={[x, y, 1.1]} b={[x, y, 1.215]} r={r} m="#23272a" /> })}</>
const BARE: [number, number][] = [[-0.6, 0.28], [0, 0.28], [0.6, 0.28], [-0.6, 1.25], [0.6, 1.25]]
/** Cofrajul unei tălpi, tăiat în față; `h` e cât beton s-a turnat. */
const Cofraj = ({ h = 0, sun }: { h?: number; sun?: boolean }) => <><Box a={[-2.6, -0.3, -2.2]} b={[2.6, 0, 1]} m="soil" />{[-1, 1].map(s => <group key={s}><Box a={[s * 0.95, 0, -2.2]} b={[s * 1.07, 1.6, 1]} m="wood" />{[-1.8, -0.4, 0.8].map(z => <Box key={z} a={[s * 1.07, 0, z]} b={[s * 1.22, 1.5, z + 0.12]} m="wood" />)}</group>)}
  {BARE.map(([x, y]) => <Rod key={`${x}/${y}`} a={[x, y, -2.1]} b={[x, y, 1.2]} r={0.05} m="steel" />)}{[-1.7, -0.8, 0.1, 0.92].map(z => <Line key={z} r={0.03} m="steel" pts={[[-0.68, 0.2, z], [0.68, 0.2, z], [0.68, 1.33, z], [-0.68, 1.33, z], [-0.68, 0.2, z]]} />)}
  {[-1.3, 0.5].flatMap(z => [-0.4, 0.4].map(x => <Box key={`${x}/${z}`} a={[x - 0.1, 0, z - 0.1]} b={[x + 0.1, 0.2, z + 0.1]} m={sun ? 'sun' : 'concrete'} />))}{h > 0 && <Box a={[-0.95, 0, -2.2]} b={[0.95, h, 0.98]} m="concrete" />}</>
/** Zidul de afară, tăiat: în stânga pământul, în dreapta camera. */
const Zid = ({ podea = 0.12 }: { podea?: number }) => <><Box a={[-3.2, -2.3, -1.2]} b={[3, -1.6, 1]} m="soil" /><Box a={[-3.2, -1.6, -1.2]} b={[-0.2, -0.1, 1]} m="soil" /><Box a={[-3.2, -0.1, -1.2]} b={[-0.2, 0, 1]} m="grass" />
  <Box a={[0.2, -1.6, -1.2]} b={[3, podea - 0.15, 1]} m="soil" /><Box a={[0.2, podea - 0.15, -1.2]} b={[3, podea, 1]} m="floor" />
  <Box a={[-0.6, -1.6, -1.2]} b={[0.6, -1.15, 1.03]} m="concrete" /><Box a={[-0.2, -1.15, -1.2]} b={[0.2, podea, 1.03]} m="concrete" /><Box a={[-0.2, podea, -1.2]} b={[0.2, 2, 1.03]} m="hollowbrick" /></>
const zid = { to: [-0.3, -0.1, 0] as V3, dir: [-0.35, 0.32, 1] as V3, w: 6.8, h: 5 }
const Roata = ({ x, z }: { x: number; z: number }) => <Rod a={[x, 0.45, z]} b={[x, 0.45, z + 0.35]} r={0.45} m="#24282a" />
const Piatra = ({ at: [x, y, z], s, i, m }: { at: V3; s: number; i: number; m: Paint }) => <group position={[x, y, z]} rotation={[rnd(i) * 2, rnd(i, 1) * 3, rnd(i, 2) * 2]}><Box a={[-s, -s * 0.6, -s * 0.7]} b={[s, s * 0.6, s * 0.7]} m={m} /></group>

/** Desenele modulului: întâi lecția gratuită 3, apoi cele plătite. */
export const pics: Pics = {
  greutate: ({ value = 0, answer }) => <div className="pic"><Show scenes={[{ alt: `${value} de tone, adică vreo ${Math.round(value / 40)} camioane pline.`, shot: { to: [0, 0.2, 0], dir: [0.22, 1.15, 1], w: 16.8, h: 7.8 }, body: <>{Array.from({ length: 20 }, (_, i) => <Camion key={i} x={-6.2 + (i % 5) * 3.1} z={-2.7 + Math.floor(i / 5) * 1.8} part={Math.max(0, Math.min(1, value / 40 - i))} right={!!answer && i < answer / 40} />)}</> }]} /><p className="xs mute">un camion plin are cam 40 de tone</p></div>,
  talpa: () => <Show scenes={[
    { key: 'Fără talpă', alt: 'Casa stă doar pe ziduri înguste. Se afundă în pământ.', shot: casa, floor: -2.4, body: <><Soil w={9} /><Cut y={-0.3} />{[-X, X].map(x => <group key={x}><Box a={[x - 0.16, -1.2, -1.6]} b={[x + 0.16, -0.48, 2.03]} m="concrete" /><Arrow a={[x, -1.3, 2.1]} b={[x, -2.2, 2.1]} r={0.12} /></group>)}</> },
    { key: 'Cu talpă', alt: 'Sub fiecare zid e o talpă lată de beton. Greutatea se împarte pe mai mult pământ.', shot: casa, floor: -2.4, body: <><Soil w={9} /><Cut y={0.18} /><Feet sun y={0} />{[-X, X].flatMap(x => [-0.4, 0, 0.4].map(d => <Arrow key={x + d} a={[x + d, -1.18, 2.1]} b={[x + d, -1.75, 2.1]} r={0.05} />))}</> }]} />,
  fisura: () => <Show scenes={[{ alt: 'O casă cu o fisură în diagonală, pornită din colțul ferestrei.', shot: { to: [2.6, 2.6, 4.4], dir: [0.6, 0.22, 1], w: 9, h: 5.4 }, house: { upTo: 'finisaje', extra: b => {
    const o = b.plan.outer.find(q => q.side === 'sud' && q.level === 1)!.openings.at(-1)!, x = o.at + o.width - b.plan.width / 2, y = STOREY + o.sill, z = b.outer.z + 0.01
    return <Line r={0.035} pts={[[x, y, z], [x + 0.25, y - 0.2, z], [x + 0.32, y - 0.6, z], [x + 0.7, y - 0.8, z], [x + 0.85, y - 1.4, z]]} />
  } } }]} />,
  inghet: () => <Show scenes={[
    { key: 'Talpă prea sus', alt: 'Talpa stă în pământul înghețat, care o împinge în sus. Zidul crapă.', shot: { to: [0, -0.3, 0], dir: [0.4, 0.22, 1], w: 8.2, h: 5.9 }, floor: -2.6, body: <><Winter y={-0.7} />{[-0.5, 0, 0.5].map(x => <Arrow key={x} a={[x, -1.45, 1.1]} b={[x, -0.76, 1.1]} />)}<Line r={0.03} pts={[[0.04, 0.5, 1.04], [-0.12, 0.8, 1.04], [0.1, 1.05, 1.04], [-0.06, 1.35, 1.04], [0.08, 1.7, 1.04]]} /></> },
    { key: 'Talpă sub îngheț', alt: 'Talpa stă mai jos decât pământul înghețat, pe pământ care nu se mișcă.', shot: { to: [0, -0.3, 0], dir: [0.4, 0.22, 1], w: 8.2, h: 5.9 }, floor: -2.6, body: <><Winter y={-1.5} /><Box a={[-0.81, -1.51, -0.9]} b={[0.81, -1.14, 1.04]} m="sun" /></> }]} />,
  fundatii: () => <Show scenes={[
    { key: 'Tălpi', alt: 'Casa stă pe tălpi, câte una sub fiecare perete, în teren bun.', shot: casa, floor: -2.4, body: <><Soil w={9} m="sand" /><Cut y={0.18} /><Feet sun y={0} /></> },
    { key: 'Radier', alt: 'Casa stă pe o singură placă groasă de beton, în pământ slab.', shot: casa, floor: -2.4, body: <><Soil w={9} /><Cut y={0.18} /><Box a={[-3.4, -0.4, -1.7]} b={[3.4, 0.04, 2.1]} m="sun" /></> },
    { key: 'Piloți', alt: 'Casa stă pe coloane care trec prin pământul slab până la stratul tare.', shot: { ...casa, to: [0, 0.6, 0.4], h: 10 }, floor: -3.4, body: <><Soil w={9} h={3.4} at={2.4} low="sand" /><Cut y={0.18} /><Box a={[-3.3, -0.3, -1.7]} b={[3.3, 0.04, 2.08]} m="sun" />{[-X, 0, X].map(x => <Rod key={x} a={[x, -2.9, 2]} b={[x, -0.2, 2]} r={0.2} m="sun" />)}</> },
    { key: 'Izolate', alt: 'O pergolă ușoară, cu câte un bloc de beton sub fiecare stâlp.', shot: { ...casa, to: [0, 0.2, 0.4], h: 7 }, floor: -2.4, body: <><Soil w={9} m="sand" />{[-2.2, 2.2].flatMap(x => [1.85, -1.2].map(z => <group key={x + '/' + z}><Box a={[x - 0.35, -0.9, z - 0.35]} b={[x + 0.35, 0.06, z + 0.2]} m="sun" /><Box a={[x - 0.09, 0, z - 0.09]} b={[x + 0.09, 2.3, z + 0.09]} m="wood" /></group>))}{[1.85, -1.2].map(z => <Box key={z} a={[-2.8, 2.3, z - 0.07]} b={[2.8, 2.5, z + 0.07]} m="wood" />)}{Array.from({ length: 9 }, (_, i) => <Box key={i} a={[-2.5 + i * 0.62, 2.5, -1.7]} b={[-2.42 + i * 0.62, 2.64, 2.3]} m="wood" />)}</> }]} />,
  colt: () => <Show scenes={[{ alt: 'Groapa fundației. În colț, pământul e negru, moale și are moloz.', shot: { to: [0.1, -0.5, 0.2], dir: [0.45, 1.5, 1], w: 10.6, h: 6.6 }, floor: -1.6, body: <>
    {strat(-4, 4, -3, -2.4, 'grass', -0.12, 0)}{strat(-4, 4, 2.4, 3, 'grass', -0.12, 0)}{strat(-4, -3.4, -2.4, 2.4, 'grass', -0.12, 0)}{strat(3.4, 4, -2.4, 2.4, 'grass', -0.12, 0)}{strat(-2.4, 2.4, -1.4, 1.4, 'grass', -0.12, 0)}
    {strat(-4, 4, -3, -2.4, 'soil', -0.9, -0.12)}{strat(-4, 4, 2.4, 3, 'soil', -0.9, -0.12)}{strat(-4, -3.4, -2.4, 2.4, 'soil', -0.9, -0.12)}{strat(3.4, 4, -2.4, 2.4, 'soil', -0.9, -0.12)}{strat(-2.4, 2.4, -1.4, 1.4, 'soil', -0.9, -0.12)}
    {strat(-4, 4, -3, 3, 'sand', -1.6, -0.9)}<Box a={[1.5, -0.9, 0.7]} b={[3.4, -0.84, 2.4]} m="#2b221c" />
    {([[1.8, 1.9, 0.3], [2.4, 1.7, 1.1], [2.8, 2.1, 0.2], [3, 1.3, 0.8], [2.7, 0.95, 1.9]] as V3[]).map(([x, z, r]) => <group key={x} position={[x, -0.78, z]} rotation={[0.3, r, 0.2]}><Box a={[-0.13, -0.05, -0.07]} b={[0.13, 0.07, 0.07]} m="brick" /></group>)}
    <Tag at={[-2.9, -0.4, 0.4]}>argilă tare</Tag><Tag at={[2.6, 0.35, 2]} sun>pământ moale</Tag></> }]} />,
  'fundatie-volum': ({ value = 0, answer }) => <Show scenes={[{ alt: `Locul unei plăci de 10 pe 8 metri, cu ${value} cuburi de beton de câte un metru cub.`, shot: { to: [0, -0.2, 0.7], dir: [0.4, 0.8, 1], w: 14.5, h: 11 }, floor: -0.3, body: <>
    <Box a={[-6, -0.3, -5]} b={[6, 0, 5]} m="soil" />{[-1, 1].map(s => <group key={s}><Box a={[s * 5, 0, -4.1]} b={[s * 5.1, 0.25, 4.1]} m="wood" /><Box a={[-5, 0, s * 4]} b={[5, 0.25, s * 4.1]} m="wood" /></group>)}
    {Array.from({ length: value }, (_, i) => { const x = -5 + (i % 10), z = -4 + Math.floor(i / 10); return <Box key={i} a={[x + 0.04, 0, z + 0.04]} b={[x + 0.96, 0.96, z + 0.96]} m="concrete" /> })}
    {answer && <Line r={0.07} m={VERDE} pts={[[-5, 1.05, -4], [5, 1.05, -4], [5, 1.05, -4 + answer / 10], [-5, 1.05, -4 + answer / 10], [-5, 1.05, -4]]} />}
    <Tag at={[0, 0.3, 4.6]}>10 m</Tag><Tag at={[5.6, 0.3, 0.6]}>8 m</Tag></> }]} />,
  'fundatie-pori': () => <Show scenes={[
    { key: 'Apă cât trebuie', alt: 'O bucată de beton tăiată. Pietrele sunt prinse strâns în pasta de ciment.', shot: { to: [0, 1.3, 0], dir: [0.4, 0.35, 1], w: 6.4, h: 4 }, body: <><Bloc /><Tag at={[-1.2, 3.1, 0]}>pietriș</Tag><Tag at={[1.5, 0.35, 1.4]}>pastă de ciment</Tag></> },
    { key: 'Prea multă apă', alt: 'Aceeași bucată de beton, plină de goluri mici lăsate de apa evaporată.', shot: { to: [0, 1.3, 0], dir: [0.4, 0.35, 1], w: 6.4, h: 4 }, body: <><Bloc pori /><Tag at={[1.5, 0.35, 1.4]} sun>pori</Tag></> }]} />,
  'fundatie-clasa': () => <Show scenes={[{ alt: 'Un cilindru și un cub de beton, apăsate de sus până cedează. La C20/25, cilindrul ține 20 și cubul 25 de newtoni pe milimetru pătrat.', shot: { to: [0, 1.95, 0], dir: [0.3, 0.25, 1], w: 7.4, h: 5.2 }, body: <>
    <Rod a={[-1.5, 0.2, 0]} b={[-1.5, 2.7, 0]} r={0.62} m="concrete" /><Box a={[0.8, 0.2, -0.65]} b={[2.1, 1.5, 0.65]} m="concrete" />
    {([[-1.5, 2.7], [1.45, 1.5]] as const).map(([x, y]) => <group key={x}><Box a={[x - 0.95, 0, -0.95]} b={[x + 0.95, 0.2, 0.95]} m="steel" /><Box a={[x - 0.95, y, -0.95]} b={[x + 0.95, y + 0.2, 0.95]} m="steel" /><Arrow a={[x, y + 1.3, 0]} b={[x, y + 0.24, 0]} r={0.09} /></group>)}
    <Tag at={[-1.5, 1.4, 0.8]}>cilindru: 20</Tag><Tag at={[1.45, 0.85, 0.8]}>cub: 25</Tag></> }]} />,
  'fundatie-raport': () => <Show scenes={[{ alt: 'Saci cu 300 kg de ciment, găleți cu 180 de litri de apă și încă 30 de litri, puși deoparte.', shot: { to: [0, 0.4, 0], dir: [0.2, 0.6, 1], w: 7.4, h: 3.6 }, body: <>
    {Array.from({ length: 12 }, (_, i) => { const x = -2.75 + (i % 3) * 0.66, y = Math.floor(i / 6) * 0.2, z = -0.5 + (Math.floor(i / 3) % 2) * 0.62; return <Box key={i} a={[x, y, z]} b={[x + 0.6, y + 0.18, z + 0.56]} m="#c9b28f" /> })}
    {Array.from({ length: 21 }, (_, i) => { const more = i > 17, x = more ? 2.55 : -0.3 + (i % 6) * 0.42, z = -0.45 + (more ? i - 18 : Math.floor(i / 6)) * 0.45; return <group key={i}><Rod a={[x, 0, z]} b={[x, 0.36, z]} r={0.14} r2={0.18} m={more ? 'sun' : 'device'} /><Rod a={[x, 0.36, z]} b={[x, 0.37, z]} r={0.16} m={APA} /></group> })}
    <Tag at={[-1.8, 1.25, 0]}>300 kg</Tag><Tag at={[0.75, 1.25, 0]}>180 l</Tag><Tag at={[2.6, 1.25, 0]} sun>+30 l</Tag></> }]} />,
  'fundatie-turnare': () => <Show scenes={[
    { key: 'Înainte', alt: 'Cofrajul din lemn, cu armătura așezată pe distanțieri.', shot: { to: [0, 0.8, -0.3], dir: [0.45, 0.5, 1], w: 5.4, h: 3.7 }, floor: -0.3, body: <><Cofraj sun /><Tag at={[-1.35, 1.85, 0]}>cofraj</Tag><Tag at={[0.5, 1.7, -0.6]}>armătură</Tag><Tag at={[0.4, -0.12, 1.1]} sun>distanțier</Tag></> },
    { key: 'Vibrezi', alt: 'O tijă care tremură intră în betonul proaspăt, iar aerul iese la suprafață.', shot: { to: [0, 0.8, -0.3], dir: [0.45, 0.5, 1], w: 5.4, h: 3.7 }, floor: -0.3, body: <><Cofraj h={1.05} /><Line r={0.03} m="#24282a" pts={[[0.15, 2, -0.5], [0.5, 2.4, -0.7], [1.3, 2.3, -1]]} /><Rod a={[0.1, 0.7, -0.4]} b={[0.15, 2, -0.5]} r={0.08} m={EMBER} />
      {Array.from({ length: 16 }, (_, i) => <Ball key={i} at={[-0.7 + rnd(i) * 1.4, 1.06, -1.7 + rnd(i, 1) * 2.4]} r={0.03 + rnd(i, 2) * 0.05} m="#e6ecee" />)}<Tag at={[-0.6, 1.8, -0.4]}>vibrator</Tag><Tag at={[-0.3, 1.12, 0.7]}>aerul iese</Tag></> },
    { key: 'Ții umed', alt: 'Betonul turnat e acoperit cu folie și stropit cu apă.', shot: { to: [0, 0.8, -0.3], dir: [0.45, 0.5, 1], w: 5.4, h: 3.7 }, floor: -0.3, body: <><Cofraj h={1.5} /><Box a={[-1.3, 1.62, -2.3]} b={[1.3, 1.65, 0.2]} m="#bcd9e8" o={0.72} />{Array.from({ length: 14 }, (_, i) => <Ball key={i} at={[-0.8 + rnd(i) * 1.6, 1.52, 0.28 + rnd(i, 1) * 0.65]} r={0.05} m={APA} />)}
      {[-0.5, 0, 0.5].map(x => <Arrow key={x} a={[x, 2.5, 0.6]} b={[x, 1.7, 0.6]} r={0.035} m={APA} />)}<Tag at={[-0.6, 1.9, -1.2]}>folie</Tag><Tag at={[0.95, 2.3, 0.6]}>apă</Tag></> }]} />,
  'fundatie-goluri': () => <Show scenes={[{ alt: 'Un perete de beton după scoaterea cofrajului. Jos are goluri cu pietriș la vedere și bare de oțel ruginite.', shot: { to: [0, 1.05, 0], dir: [0.25, 0.15, 1], w: 4.4, h: 2.4 }, body: <>
    <Box a={[-2.8, 0, -0.5]} b={[2.8, 2.5, 0]} m="concrete" />{([[-0.1, 0.72, 1.35, 0.5]] as const).map(([cx, cy, w, h], k) => <group key={cx}>
      {Array.from({ length: 9 }, (_, i) => { const t = (i / 9) * Math.PI * 2; return <Rod key={`d${i}`} a={[cx + Math.cos(t) * w * 0.5, cy + Math.sin(t) * h * 0.5, -0.1]} b={[cx + Math.cos(t) * w * 0.5, cy + Math.sin(t) * h * 0.5, 0.006 + i * 0.0006]} r={h * (0.55 + rnd(i, k) * 0.3)} m="#3b3a37" /> })}
      {[-0.12, 0.16].map(y => <Rod key={y} a={[cx - w * 0.85, cy + y, 0.03]} b={[cx + w * 0.85, cy + y, 0.03]} r={0.035} m="#a4532a" />)}
      {Array.from({ length: 70 }, (_, i) => { const t = rnd(i, k + 8) * 6.283, q = Math.sqrt(rnd(i, k + 9)); return <Ball key={i} at={[cx + Math.cos(t) * q * w * 0.82, cy + Math.sin(t) * q * h * 0.85, 0]} r={0.045 + rnd(i, k + 10) * 0.045} m={PIETRE[i % 4]} /> })}</group>)}
    <Tag at={[-0.1, 1.75, 0.1]}>goluri cu pietriș</Tag></> }]} />,
  'fundatie-autobetoniera': () => <Show scenes={[{ alt: 'O autobetonieră. Un furtun aduce încă 100 de litri de apă în cuva cu beton.', shot: { to: [-0.3, 1.95, 0], dir: [0.4, 0.3, 1], w: 10.4, h: 6.2 }, body: <>
    <Box a={[-3.6, 0.7, -0.75]} b={[3.6, 0.95, 0.75]} m="#33373a" /><Box a={[2.1, 0.95, -0.95]} b={[3.6, 2.6, 0.95]} m="device" /><Box a={[2.7, 1.75, -0.97]} b={[3.62, 2.4, 0.97]} m="#33434c" />
    {[-2.7, -1.6, 2.8].map(x => <group key={x}><Roata x={x} z={0.65} /><Roata x={x} z={-1} /></group>)}
    <Rod a={[1.8, 1.75, 0]} b={[0.4, 2.05, 0]} r={0.75} r2={1.15} m="#d9dcdd" /><Rod a={[0.4, 2.05, 0]} b={[-0.8, 2.3, 0]} r={1.15} m="#d9dcdd" /><Rod a={[0.1, 2.11, 0]} b={[-0.35, 2.206, 0]} r={1.17} m={EMBER} /><Rod a={[-0.8, 2.3, 0]} b={[-2.6, 2.68, 0]} r={1.15} r2={0.5} m="#d9dcdd" />
    <Box a={[-2.3, 0.95, -0.5]} b={[-2.1, 2.1, 0.5]} m="#33373a" /><Line r={0.06} m={APA} pts={[[-4.3, 0.1, 1.2], [-4.4, 2.2, 0.9], [-4, 3.6, 0.4], [-3.4, 3.7, 0.1]]} /><Arrow a={[-3.4, 3.7, 0.1]} b={[-2.7, 2.95, 0]} r={0.08} m={APA} />
    <Tag at={[-2.6, 4.1, 0]} sun>+100 l de apă</Tag><Tag at={[-0.2, 2.2, 1.3]}>5 mc de beton</Tag></> }]} />,
  'fundatie-igrasie': () => <Show scenes={[{ alt: 'O cameră cu pereții uzi jos, până la 80 de centimetri, de jur împrejur.', shot: { to: [-0.1, 1.1, 0], dir: [0.5, 0.4, 1], w: 6.4, h: 3.5 }, body: <><Colt />
    {Array.from({ length: 25 }, (_, i) => <Box key={i} a={[-2.5 + i * 0.2, 0, -1.7]} b={[-2.3 + i * 0.2, 0.76 + rnd(i) * 0.1, -1.688]} m="#a08d72" />)}{Array.from({ length: 17 }, (_, i) => <Box key={i} a={[-2.5, 0, -1.7 + i * 0.2]} b={[-2.488, 0.76 + rnd(i, 3) * 0.1, -1.5 + i * 0.2]} m="#a08d72" />)}
    <Line r={0.02} pts={[[1.6, 0, -1.6], [1.6, 0.8, -1.6]]} /><Tag at={[2.05, 0.42, -1.6]} sun>80 cm</Tag></> }]} />,
  'fundatie-drumuri': () => <Show scenes={[
    { key: 'Urcă', alt: 'Apa din pământ urcă prin fundație și prin zid.', shot: zid, floor: -2.3, body: <><Zid /><Box a={[-0.21, 0.12, -1.2]} b={[0.21, 0.95, 1.035]} m="#7d3f2a" />{[-0.1, 0.1].map(x => <Arrow key={x} a={[x, -1.5, 1.12]} b={[x, 0.9 + x, 1.12]} r={0.04} m={APA} />)}<Tag at={[0.75, 0.6, 1.1]}>zid ud</Tag></> },
    { key: 'Împinge', alt: 'Apa din pământul ud apasă din lateral pe peretele îngropat.', shot: zid, floor: -2.3, body: <><Zid />{[-0.4, -0.75, -1.05].map(y => <Arrow key={y} a={[-1.7, y, 1.06]} b={[-0.24, y, 1.06]} r={0.05} m={APA} />)}<Tag at={[-2.3, -0.75, 1.1]}>pământ ud</Tag></> },
    { key: 'Sare', alt: 'Ploaia lovește trotuarul și stropii udă baza peretelui.', shot: zid, floor: -2.3, body: <><Zid /><Box a={[-1.4, 0, -1.2]} b={[-0.2, 0.05, 1.01]} m="screed" />{[-1.3, -0.95, -0.6].flatMap(x => [0.6, -0.3].map(z => <Rod key={`${x}/${z}`} a={[x - 0.35, 1.9, z]} b={[x - 0.1, 0.7, z]} r={0.018} m={APA} />))}{[0.75, 0.1].flatMap(z => [0.35, 0.6].map(y => <Arrow key={`${z}/${y}`} a={[-0.95, 0.08, z]} b={[-0.24, y, z]} r={0.03} m={APA} />))}<Tag at={[-1.6, 0.2, 1.1]}>trotuar</Tag></> }]} />,
  'fundatie-drenaj': () => <Show scenes={[
    { key: 'Fără drenaj', alt: 'Apa se adună în pământ lângă fundație și apasă pe perete.', shot: zid, floor: -2.3, body: <><Zid /><Box a={[-1.5, -1.6, 0.9]} b={[-0.6, -0.45, 1.02]} m={APA} o={0.6} /><Box a={[-0.6, -1.15, 0.9]} b={[-0.2, -0.45, 1.02]} m={APA} o={0.6} />{[-0.65, -0.95].map(y => <Arrow key={y} a={[-1.2, y, 1.1]} b={[-0.24, y, 1.1]} r={0.04} m={APA} />)}<Tag at={[-2.2, -0.8, 1.1]}>apa stă</Tag></> },
    { key: 'Cu drenaj', alt: 'Lângă talpă e un strat de pietriș cu un tub galben, prin care pleacă apa.', shot: zid, floor: -2.3, body: <><Zid /><Box a={[-1.25, -1.6, -1.2]} b={[-0.6, -0.1, 1.02]} m="gravel" /><Box a={[-0.6, -1.15, -1.2]} b={[-0.2, -0.1, 1.02]} m="gravel" /><Box a={[-1.29, -1.6, -1.2]} b={[-1.25, -0.1, 1.03]} m="#f2f3f2" />
      <Rod a={[-0.92, -1.4, -1.2]} b={[-0.92, -1.4, 1.3]} r={0.17} m="#e9b21c" /><Rod a={[-0.92, -1.4, 1.3]} b={[-0.92, -1.4, 1.305]} r={0.13} m="#24282a" />{[-1.08, -0.45].map(x => <Arrow key={x} a={[x, -0.3, 1.1]} b={[x < -1 ? -1 : -0.84, -1.12, 1.1]} r={0.035} m={APA} />)}
      <Tag at={[-2.05, -1.4, 1.2]} sun>tub de drenaj</Tag><Tag at={[-1.95, -0.6, 1.1]}>pietriș</Tag></> }]} />,
  'fundatie-panta': ({ value = 0, answer }) => {
    const y = (cm: number) => -1.2 - cm / 20, Tub = ({ cm, m }: { cm: number; m: Paint }) => <Rod a={[-11, -1.2, 2.1]} b={[12.6, y(cm), 2.1]} r={0.16} m={m} />
    return <div className="pic"><Show scenes={[{ alt: `Un tub de drenaj lung de 25 de metri, care coboară ${value} cm până la cămin.`, shot: { to: [0.4, -1.3, 0], dir: [0.12, 0.2, 1], w: 34, h: 15 }, floor: -7.4, body: <>
      <Box a={[-14, -0.15, -3]} b={[15, 0, 2]} m="grass" /><Box a={[-14, -7.4, -3]} b={[15, -0.15, 2]} m="soil" /><Box a={[-14, -1.5, -2]} b={[-11.4, 3, 2.04]} m="hollowbrick" /><Box a={[-14, -2, -2]} b={[-11, -1.5, 2.06]} m="concrete" />
      <Box a={[12.6, -7, 0.4]} b={[14, 0.15, 2.05]} m="concrete" /><Box a={[12.8, -6.8, 0.6]} b={[13.8, 0, 2.07]} m="#33373a" />
      {Array.from({ length: 20 }, (_, i) => <Rod key={i} a={[-10.8 + i * 1.18, -1.2, 2.08]} b={[-10.2 + i * 1.18, -1.2, 2.08]} r={0.04} m="#ffffff" />)}<Tub cm={value} m="#e9b21c" />{answer && <Tub cm={answer} m={VERDE} />}
      <Rod a={[12.1, -1.2, 2.2]} b={[12.1, y(value), 2.2]} r={0.07} m={EMBER} /><Tag at={[10, y(value) - 1.1, 2.2]} sun>{`${value} cm`}</Tag><Tag at={[0, 0.9, 2]}>25 m</Tag><Tag at={[12.4, 1.4, 2]}>cămin</Tag></> }]} /><p className="xs mute">Coborârea e desenată de 5 ori mai mare, ca să se vadă.</p></div>
  },
  'fundatie-straturi': () => <Show scenes={[
    { key: 'În pământ', alt: 'Peretele de fundație, cu straturile puse pe rând: amorsă, hidroizolație, XPS, folie cu crampoane și pietriș.', shot: { to: [0, 0.1, 0.3], dir: [0.38, 0.32, 1], w: 7.4, h: 3.9 }, floor: -1.3, body: <>
      <Box a={[-3.2, -1.3, -0.5]} b={[3.2, 1.3, 0]} m="concrete" /><Box a={[-3.2, -1.3, 0]} b={[2.1, 1.25, 0.02]} m="#5a5f62" /><Box a={[-3.2, -1.3, 0.02]} b={[1, 1.2, 0.08]} m="#15181a" /><Box a={[-3.2, -1.3, 0.08]} b={[-0.1, 1.1, 0.42]} m="xps" /><Box a={[-3.2, -1.3, 0.42]} b={[-1.2, 1, 0.47]} m="#4a3f38" />
      {Array.from({ length: 54 }, (_, i) => <Ball key={i} at={[-2.05 + (i % 6) * 0.15, -1.15 + Math.floor(i / 6) * 0.25, 0.47]} r={0.045} m="#4a3f38" />)}<Box a={[-3.2, -1.3, 0.47]} b={[-2.2, 0.85, 1.2]} m="gravel" />
      <Tag at={[2.65, 0.9, 0.1]}>beton</Tag><Tag at={[1.55, 0.45, 0.1]}>amorsă</Tag><Tag at={[0.45, -0.05, 0.15]} sun>hidroizolație</Tag><Tag at={[-0.65, 0.75, 0.5]}>XPS</Tag><Tag at={[-1.55, -0.45, 0.6]}>folie</Tag><Tag at={[-2.7, 0.2, 1.3]}>pietriș</Tag></> },
    { key: 'Soclul', alt: 'Baza peretelui, deasupra pământului: XPS cu tencuială, trotuar înclinat spre curte și pardoseala la 30 cm peste teren.', shot: { to: [-0.5, 0.1, 0], dir: [-0.35, 0.3, 1], w: 5.6, h: 3.6 }, floor: -2.3, body: <><Zid podea={0.5} />
      <Box a={[-0.23, -1.15, -1.2]} b={[-0.2, 0.5, 1.04]} m="#15181a" /><Box a={[-0.45, -1.1, -1.2]} b={[-0.23, 0.5, 1.05]} m="xps" /><Box a={[-0.49, 0.02, -1.2]} b={[-0.45, 0.5, 1.06]} m="sun" /><Box a={[-0.42, 0.5, -1.2]} b={[-0.2, 2, 1.05]} m="eps" /><Box a={[-0.45, 0.5, -1.2]} b={[-0.42, 2, 1.06]} m="wallpaint" />
      <Plate m="screed" t={0.1} pts={[[-0.5, 0.12, 1.02], [-0.5, 0.12, -1.2], [-2, 0.04, -1.2], [-2, 0.04, 1.02]]} /><Arrow a={[-0.7, 0.3, 0.6]} b={[-1.8, 0.24, 0.6]} r={0.035} m={APA} />
      {[0.25, 0.45, 0.65, 0.85].map(x => <Rod key={x} a={[x, 0, 1.04]} b={[x + 0.12, 0, 1.04]} r={0.015} m="#ffffff" />)}<Line r={0.025} pts={[[0.6, 0.02, 1.08], [0.6, 0.5, 1.08]]} /><Tag at={[1.05, 0.26, 1.1]}>30 cm</Tag><Tag at={[-1, 0.75, 1.1]} sun>soclu</Tag><Tag at={[-2.1, -0.3, 1.1]}>trotuar</Tag></> }]} />,
  'fundatie-prag': () => <Show scenes={[{ alt: 'O ușă mare de sticlă. Terasa și podeaua livingului sunt la același nivel, iar pe terasă e apă de la ploaie.', shot: { to: [0, 0.95, 0.2], dir: [0.4, 0.42, 1], w: 7, h: 3.9 }, floor: -0.2, body: <>
    <Box a={[-3, -0.2, -2.4]} b={[3, 0, -0.15]} m="floor" /><Box a={[-3, -0.2, -0.15]} b={[3, 0, 2.2]} m="screed" /><Box a={[-3, 0, -0.3]} b={[-1.5, 2.5, 0]} m="wallpaint" /><Box a={[1.5, 0, -0.3]} b={[3, 2.5, 0]} m="wallpaint" /><Box a={[-1.5, 2.2, -0.3]} b={[1.5, 2.5, 0]} m="wallpaint" />
    {[-1.5, 0, 1.42].map(x => <Box key={x} a={[x, 0, -0.18]} b={[x + 0.08, 2.2, -0.1]} m="frame" />)}<Box a={[-1.5, 2.12, -0.18]} b={[1.5, 2.2, -0.1]} m="frame" /><Box a={[-1.42, 0, -0.15]} b={[0, 2.12, -0.13]} m="pane" />
    {([[-0.4, 0.9, 0.75], [0.35, 1.05, 0.6], [0.9, 0.8, 0.42]] as const).map(([x, z, r], i) => <Rod key={x} a={[x, 0, z]} b={[x, 0.012 + i * 0.002, z]} r={r} m="#8fc0dc" />)}{Array.from({ length: 12 }, (_, i) => { const x = -1.8 + rnd(i) * 3.8, z = 0.6 + rnd(i, 1) * 1.3, y = 0.5 + rnd(i, 2) * 1.6; return <Rod key={i} a={[x, y + 0.35, z + 0.08]} b={[x, y, z]} r={0.012} m={APA} /> })}
    <Tag at={[0.75, 0.1, -1]}>living</Tag><Tag at={[-1.9, 0.1, 1.5]}>terasă</Tag></> }]} />,
  'fundatie-umplere': () => <Show scenes={[{ alt: 'Groapa de lângă fundația cu hidroizolație neagră. Alături e o grămadă de pământ cu moloz și bolovani.', shot: { to: [0.2, 0, 0.2], dir: [0.4, 0.5, 1], w: 7.6, h: 4.2 }, floor: -1.6, body: <>
    <Box a={[-3.6, -1.6, -1.8]} b={[3.6, -1.3, 2]} m="soil" /><Box a={[-3.6, -1.3, -1.8]} b={[3.6, 0.7, -1.4]} m="concrete" /><Box a={[-3.6, -1.3, -1.4]} b={[3.6, 0.3, -1.36]} m="#15181a" /><Box a={[-3.6, 0.7, -1.75]} b={[3.6, 1.3, -1.45]} m="hollowbrick" />
    <Box a={[-3.6, -1.3, 0.2]} b={[3.6, -0.12, 2]} m="soil" /><Box a={[-3.6, -0.12, 0.2]} b={[3.6, 0, 2]} m="grass" /><Rod a={[1.6, 0, 1.1]} b={[1.6, 1.1, 1.1]} r={1.25} r2={0.15} m="soil" /><Rod a={[0.6, 0, 1.25]} b={[0.6, 0.65, 1.25]} r={0.85} r2={0.15} m="soil" />
    {Array.from({ length: 26 }, (_, i) => { const t = rnd(i, 4) * 6.283, q = 0.25 + rnd(i, 5) * 0.85; return <Piatra key={i} i={i} at={[1.5 + Math.cos(t) * q, 1.12 * (1 - q / 1.25), 1.1 + Math.sin(t) * q * 0.8]} s={0.07 + rnd(i, 6) * 0.11} m={i % 3 ? PIETRE[i % 4] : 'brick'} /> })}
    <Tag at={[-1.8, -0.45, -1.3]}>hidroizolație</Tag><Tag at={[1.6, 1.55, 1.1]} sun>moloz și bolovani</Tag></> }]} />,
}
