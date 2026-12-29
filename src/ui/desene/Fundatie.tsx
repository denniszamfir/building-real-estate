import { STOREY } from '../../engine/plan.ts'
import { Svg, T } from './iso.tsx'
import { Arrow, Box, Cut, EMBER, INK, Line, Rod, Show, Soil, Tag, type Pics, type V3 } from './macheta.tsx'

function Truck({ x, y, part, right }: { x: number; y: number; part: number; right: boolean }) {
  const body = <><rect x={.1} y={.3} width={5} height={2.1} rx={.25} /><path d="M5.3 2.4V.8h1a.5 .5 0 0 1 .4 .2l.5 .7v.7z" /><circle cx={1.1} cy={2.6} r={.42} /><circle cx={2.1} cy={2.6} r={.42} /><circle cx={6.2} cy={2.6} r={.42} /></>
  return <g transform={`translate(${x} ${y})`}><g fill={INK} opacity={.1}>{body}</g>{part > 0 && <svg width={7.3 * part} height={3.1} viewBox={`0 0 ${7.3 * part} 3.1`} fill={EMBER}>{body}</svg>}{right && <rect x={-.25} y={-.1} width={7.8} height={3.4} rx={.6} fill="none" stroke="#1f7a4d" strokeWidth={.18} />}</g>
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

/** Desenele lecției gratuite 3. */
export const fundatie: Pics = {
  greutate: ({ value = 0, answer }) => <div className="pic"><Svg box="-.5 -.5 40 19.5" label={`${value} de tone, adică vreo ${Math.round(value / 40)} camioane pline.`}>{Array.from({ length: 20 }, (_, i) => <Truck key={i} x={(i % 5) * 7.9} y={Math.floor(i / 5) * 4} part={Math.max(0, Math.min(1, value / 40 - i))} right={!!answer && i < answer / 40} />)}<T x={19.5} y={18} s={1.5} w={400}>un camion plin are cam 40 de tone</T></Svg></div>,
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
}
