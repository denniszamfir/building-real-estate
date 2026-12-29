import { APA, Ball, Box, CASA, EMBER, GEAM, INK, PARTER, Rod, Show, Tag, type Pics, type V3 } from './macheta.tsx'

/** O cameră tăiată, cu geamul spre stânga și soarele afară. */
function Room({ low, shade }: { low?: boolean; shade: 'copertina' | 'rulou' | 'jaluzea' }) {
  const rays: [V3, V3][] = low ? [1.1, 1.6, 2.1].map(y => [[-4.4, y + 0.3, 0.6], [shade === 'rulou' ? -1.95 : 1, y - (shade === 'rulou' ? 0 : 0.35), 0.6]]) : [0, 0.45, 0.9].map(d => [[-4.1 + d, 4.4, 0.6], [-2.5 + d, 2.95, 0.6]])
  return <><Box a={[-6, -0.3, -2]} b={[3.6, -0.02, 1.6]} m="grass" /><Box a={[-1.5, -0.2, -2]} b={[3.4, 0.02, 1.4]} m="floor" /><Box a={[-1.5, 0.02, -2]} b={[3.4, 2.8, -1.85]} m="wallpaint" /><Box a={[3.2, 0.02, -2]} b={[3.4, 2.8, 1.4]} m="hollowbrick" /><Box a={[-1.6, 2.8, -2]} b={[3.4, 3, 1.4]} m="concrete" />
    <Box a={[-1.5, 0.02, -2]} b={[-1.3, 0.4, 1.4]} m="hollowbrick" /><Box a={[-1.5, 2.5, -2]} b={[-1.3, 2.8, 1.4]} m="hollowbrick" /><Box a={[-1.42, 0.4, -1.9]} b={[-1.37, 2.5, 1.38]} m={GEAM} o={0.45} /><Box a={[1.2, 0.02, -1.5]} b={[2.9, 0.4, 0.4]} m="fabric" /><Box a={[2.6, 0.4, -1.5]} b={[2.9, 0.85, 0.4]} m="fabric" />
    <Ball at={low ? [-4.9, 2.2, 0.6] : [-4.4, 4.7, 0.6]} r={0.42} m="sun" />{rays.map(([a, b], i) => <Rod key={i} a={a} b={b} r={0.035} m={EMBER} />)}
    {shade === 'copertina' && <Box a={[-3, 2.8, -2]} b={[-1.5, 2.94, 1.4]} m="sun" />}{shade === 'rulou' && <Slats x={-1.75} />}{shade === 'jaluzea' && <><Slats x={-1.1} /><Box a={[-1, 0.04, -1.8]} b={[3.1, 2.75, 1.2]} m="#ff8a3c" o={0.16} /></>}</>
}
const Slats = ({ x }: { x: number }) => <>{Array.from({ length: 13 }, (_, i) => <Box key={i} a={[x - 0.05, 0.42 + i * 0.162, -1.9]} b={[x + 0.03, 0.55 + i * 0.162, 1.38]} m="sun" />)}</>
const camera = { to: [-1.1, 1.8, 0] as V3, dir: [-0.28, 0.26, 1] as V3, w: 10, h: 6.4 }
/** O bucată de zid cu polistiren; grosimea lui e în centimetri. */
const Wall = ({ x, cm }: { x: number; cm: number }) => { const e = cm / 25; return <><Box a={[x, 0, -1.2]} b={[x + 1, 2.4, 1]} m="hollowbrick" /><Box a={[x - e, 0, -1.2]} b={[x, 2, 1]} m="sun" /><Box a={[x + 1, 0, -1.2]} b={[x + 1.06, 2.4, 1]} m="plaster" /><Tag at={[x - e / 2, -0.25, 1.1]} sun>{`${cm} cm`}</Tag></> }

/** Desenele lecției gratuite 6. */
export const ferestre: Pics = {
  laturi: () => <Show scenes={[{ alt: 'O casă văzută de sus, cu laturile ei: nord, sud, est și vest.', shot: { to: [0, 0.6, 0.4], dir: [0.001, 1.5, 0.75], w: 23, h: 17.5 }, house: { p: CASA, upTo: 'finisaje', extra: b => <>{([[0, -b.outer.z - 2.2, 'N'], [0, b.outer.z + 2.4, 'S'], [b.outer.x + 2, 0, 'E'], [-b.outer.x - 2, 0, 'V']] as const).map(([x, z, t]) => <Tag key={t} at={[x, 0, z]}>{t}</Tag>)}</> } }]} />,
  geam: () => <Show scenes={[{ alt: 'O casă pe parter, cu ferestrele galbene.', shot: { to: [0, 1.7, 0], dir: [0.8, 0.45, 1], w: 16, h: 8.6 }, house: { p: PARTER, upTo: 'finisaje', hot: ['ferestre'] } }]} />,
  umbrire: () => <Show scenes={[
    { key: 'Sud', alt: 'Soarele e sus, iar copertina de deasupra geamului îl oprește.', shot: camera, floor: -0.3, body: <Room shade="copertina" /> },
    { key: 'Vest', alt: 'Soarele e jos, iar ruloul de afară îl oprește înainte de geam.', shot: camera, floor: -0.3, body: <Room low shade="rulou" /> },
    { key: 'Din casă', alt: 'Jaluzeaua e în cameră. Căldura a trecut deja prin geam.', shot: camera, floor: -0.3, body: <Room low shade="jaluzea" /> }]} />,
  tripan: () => <Show scenes={[{ alt: 'Un geam cu trei foi, tăiat. Pe foaia dinspre afară sunt picături.', shot: { to: [0, 1.15, 0], dir: [-0.75, 0.35, 1], w: 6, h: 3.7 }, body: <><Box a={[-0.75, 0, -1.3]} b={[0.75, 0.35, 1.3]} m={INK} />{[-0.5, 0, 0.5].map(x => <Box key={x} a={[x - 0.035, 0.3, -1.2]} b={[x + 0.035, 2.4, 1.2]} m={GEAM} o={0.5} />)}
    {Array.from({ length: 26 }, (_, i) => <Ball key={i} at={[-0.55, 0.5 + ((i * 0.61) % 1.75), -1.05 + ((i * 0.37) % 2.1)]} r={0.035 + (i % 3) * 0.012} m={APA} />)}<Tag at={[-1.7, 0.5, 0.6]}>afară</Tag><Tag at={[1.7, 0.5, 0.6]}>în casă</Tag></> }]} />,
  izolatie: () => <Show scenes={[{ alt: 'Același zid, o dată cu 10 și o dată cu 15 centimetri de polistiren.', shot: { to: [0, 1, 0], dir: [-0.35, 0.4, 1], w: 7, h: 4.4 }, body: <><Wall x={-1.55} cm={10} /><Wall x={1.05} cm={15} /></> }]} />,
}
