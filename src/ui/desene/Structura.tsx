import type { HouseLayer } from '../../content/types.ts'
import { Arrow, Ball, Box, CASA, EMBER, INK, PARTER, Rod, Show, Soil, Tag, type Paint, type Pics, type V3 } from './macheta.tsx'

const FLAT = { ...PARTER, roof: 'terasa' as const }
/** Un nivel din zidărie confinată; piesa explicată e galbenă. */
const rama = (key: string, alt: string, upTo: HouseLayer, hot: string) => ({ key, alt, shot: { to: [0, 0.9, 0] as V3, dir: [0.7, 0.42, 1] as V3, w: 15, h: 8.4 }, house: { p: FLAT, upTo, hot: [hot] } })
/** O casă cu etaj, tăiată: zidul gros din mijloc e la fel sus și jos, cel subțire e doar la parter. */
export const Two = ({ up, slab }: { up?: boolean; slab?: boolean }) => <><Soil w={9} h={1.2} />
  {[0, 2.7, 5.4].map(y => <Box key={y} a={[-3.3, y - 0.2, -2]} b={[3.3, y || 0.02, 2.02]} m={slab && y === 2.7 ? 'sun' : 'concrete'} />)}
  {[0, 2.7].flatMap(y => [-1, 1].map(s => <Box key={`${y}${s}`} a={[s * 3.3, y, -2]} b={[s * 3, y + 2.5, 1.98]} m="hollowbrick" />))}{[0, 2.7].map(y => <Box key={y} a={[-3, y, -2]} b={[3, y + 2.5, -1.85]} m="wallpaint" />)}
  <Box a={[0.5, 0, -1.85]} b={[0.85, 2.5, 1.98]} m="sun" /><Box a={[0.5, 2.7, -1.85]} b={[0.85, 5.2, 1.98]} m={up ? 'sun' : 'hollowbrick'} /><Box a={[-1.5, 0, -1.85]} b={[-1.38, 2.5, 1.98]} m="gypsum" /></>
export const doi = { to: [0, 2.4, 0.6] as V3, dir: [0.42, 0.26, 1] as V3, w: 9.6, h: 7.8 }
/** O plasă de armătură pe cofraj. */
const Mesh = ({ x, n, m }: { x: number; n: number; m: Paint }) => <><Box a={[x - 1.7, -0.16, -1.7]} b={[x + 1.7, 0, 1.7]} m="wood" />{Array.from({ length: n }, (_, i) => { const u = -1.5 + (3 * i) / (n - 1); return <group key={i}><Rod a={[x + u, 0.1, -1.6]} b={[x + u, 0.1, 1.6]} r={0.045} m={m} /><Rod a={[x - 1.6, 0.18, u]} b={[x + 1.6, 0.18, u]} r={0.045} m={m} /></group> })}</>
const Block = ({ x }: { x: number }) => <><Box a={[x - 1.7, 0, -1.6]} b={[x + 1.7, 4.4, 1.6]} m="facade" /><Box a={[x - 1.75, 4.4, -1.65]} b={[x + 1.75, 4.55, 1.65]} m="steel" />{[0.7, 2.6].flatMap(y => [-0.8, 0.8].map(d => <Box key={`${y}${d}`} a={[x + d - 0.45, y, 1.5]} b={[x + d + 0.45, y + 1.1, 1.63]} m="#4c626e" />))}</>

/** Desenele lecției gratuite 4. */
export const structura: Pics = {
  autobuz: () => <Show scenes={[{ alt: 'Un om stă în picioare într-un autobuz.', shot: { to: [0, 1.3, 0], dir: [0.45, 0.22, 1], w: 7, h: 3.5 }, body: <>
    <Box a={[-3, 0.45, -1]} b={[3, 0.6, 1]} m="sun" /><Box a={[-3, 2.55, -1]} b={[3, 2.75, 1]} m="sun" /><Box a={[-3, 0.6, -1]} b={[3, 1.1, -0.94]} m="sun" /><Box a={[-3, 0.6, -1]} b={[-2.94, 2.55, 1]} m="sun" /><Box a={[2.94, 0.6, -1]} b={[3, 1.2, 1]} m="sun" />
    {[-3, -1, 1, 2.9].map(x => <Box key={x} a={[x, 0.6, -1]} b={[x + 0.1, 2.55, -0.92]} m="sun" />)}{[2.9].map(x => <Box key={x} a={[x, 0.6, 0.9]} b={[x + 0.1, 2.55, 1]} m="sun" />)}
    {[-1.8, 1.8].flatMap(x => [0.75, -0.95].map(z => <Rod key={`${x}${z}`} a={[x, 0.42, z]} b={[x, 0.42, z + 0.24]} r={0.42} m={INK} />))}<Rod a={[-2.9, 2.35, 0.2]} b={[2.9, 2.35, 0.2]} r={0.025} m="steel" />
    <group position={[-0.2, 0.6, 0.2]}><Rod a={[-0.1, 0, 0]} b={[-0.07, 0.7, 0]} r={0.075} m={INK} /><Rod a={[0.1, 0, 0]} b={[0.07, 0.7, 0]} r={0.075} m={INK} /><Rod a={[0, 0.66, 0]} b={[0, 1.22, 0]} r={0.15} r2={0.18} m="#3f6f8f" /><Ball at={[0, 1.45, 0]} r={0.15} m="#d9a67f" /><Rod a={[0.15, 1.15, 0]} b={[0.2, 1.74, 0]} r={0.045} m="#3f6f8f" /></group></> }]} />,
  forte: () => <Show scenes={[
    { key: 'Zi de zi', alt: 'Casa tăiată. Greutatea coboară prin pereți până în pământ.', shot: { to: [0, 3.1, 0], dir: [0.36, 0.3, 1], w: 21, h: 16.5 }, house: { upTo: 'izolatie', view: 'sectiune', cutAt: 0.5, extra: b => <>{[-1, 1].map(s => <group key={s}><Arrow a={[s * (b.outer.x + 0.7), 5.4, 0.6]} b={[s * (b.outer.x + 0.7), 0.4, 0.6]} r={0.11} /><Arrow a={[s * (b.outer.x - 0.25), -1.7, 0.3]} b={[s * (b.outer.x - 0.25), -2.4, 0.3]} r={0.09} /></group>)}</> } },
    { key: 'La cutremur', alt: 'Pământul se mișcă într-o parte, iar casa e trasă în partea cealaltă.', shot: { to: [0, 3, 0], dir: [0.36, 0.3, 1], w: 22, h: 16 }, house: { upTo: 'finisaje', extra: b => <><Arrow a={[-3.4, -0.2, b.outer.z + 2.2]} b={[3.4, -0.2, b.outer.z + 2.2]} r={0.2} /><Arrow a={[-b.outer.x + 0.6, 4.4, b.outer.z + 0.5]} b={[-b.outer.x - 2.2, 4.4, b.outer.z + 0.5]} r={0.13} m="sun" /><Tag at={[0, -0.1, b.outer.z + 3.3]}>pământul se mișcă</Tag></> } },
    { key: 'Rostul', alt: 'Două clădiri vecine, cu un spațiu liber între ele.', shot: { to: [0, 1.9, 0], dir: [0.34, 0.28, 1], w: 11, h: 8 }, floor: -1.2, body: <><Soil w={9} h={1.2} /><Block x={-1.95} /><Block x={1.95} /><Box a={[-0.2, 0, -1.6]} b={[0.2, 4.4, 1.5]} m="sun" /><Tag at={[0, 5, 1.6]} sun>rost</Tag></> }]} />,
  rama: () => <Show scenes={[rama('Stâlpișori', 'Stâlpișorii de beton de la colțurile zidurilor sunt galbeni.', 'structura', 'structura/stalpisor'), rama('Centuri', 'Centura de beton de deasupra zidurilor e galbenă.', 'structura', 'structura/centura'), rama('Planșeu', 'Placa de beton de peste centură e galbenă.', 'plansee', 'plansee/concrete'), rama('Buiandrugi', 'Grinzile de peste uși și ferestre sunt galbene.', 'structura', 'structura/buiandrug')]} />,
  armatura: () => <Show scenes={[{ alt: 'Două plase de armătură. Cea din plan e deasă, cea de pe șantier e mai rară.', shot: { to: [0, 0, 0.3], dir: [0.1, 0.75, 1], w: 8.4, h: 4.6 }, floor: -0.16, body: <><Mesh x={-2} n={10} m="steel" /><Mesh x={2} n={5} m={EMBER} /><Tag at={[-2, 0, 2.15]}>în plan</Tag><Tag at={[2, 0, 2.15]}>pe șantier</Tag></> }]} />,
  portant: () => <Show scenes={[
    { key: 'E gros', alt: 'Zidul din mijloc are 25 de centimetri. Cel de lângă el are 10.', shot: doi, floor: -1.2, body: <><Two /><Tag at={[0.7, 1.3, 2.1]} sun>25 cm</Tag><Tag at={[-1.44, 1.3, 2.1]}>10 cm</Tag></> },
    { key: 'Merge și sus', alt: 'Zidul gros continuă la etaj, în același loc.', shot: doi, floor: -1.2, body: <Two up /> },
    { key: 'Ține planșeul', alt: 'Planșeul se sprijină pe zidul gros.', shot: doi, floor: -1.2, body: <><Two slab />{[-0.9, 0.68, 2].map(x => <Arrow key={x} a={[x, 4, 1.4]} b={[x, 2.75, 1.4]} />)}</> }]} />,
  zid: () => <Show scenes={[{ alt: 'Parterul văzut de sus. Un zid gros desparte bucătăria de living.', shot: { to: [0, 0.4, 0.3], dir: [0.3, 1.2, 0.9], w: 13.5, h: 9.5 }, house: { p: CASA, upTo: 'mobilier', view: 'interior', level: 0, extra: b => {
    const has = (k: string) => b.plan.rooms.find(r => r.kind === k && r.level === 0)!, liv = has('living'), buc = has('bucatarie'), w = b.plan.inner.find(q => q.level === 0 && q.rooms.includes(liv.id) && q.rooms.includes(buc.id)), hx = b.plan.width / 2, hz = b.plan.depth / 2
    const mid = (r: typeof liv): V3 => [(r.x0 + r.x1) / 2 - hx, 1.2, (r.z0 + r.z1) / 2 - hz]
    return <>{w && (w.axis === 'z' ? <Box a={[w.pos - hx - 0.13, 0, w.from - hz]} b={[w.pos - hx + 0.13, 1.56, w.to - hz]} m="sun" /> : <Box a={[w.from - hx, 0, w.pos - hz - 0.13]} b={[w.to - hx, 1.56, w.pos - hz + 0.13]} m="sun" />)}<Tag at={mid(liv)}>living</Tag><Tag at={mid(buc)}>bucătărie</Tag></>
  } } }]} />,
}
