import { APA, Arrow, Box, Colt, Cut, EMBER, GEAM, INK, Line, Plate, Rod, Show, Soil, Tag, TOATA, type Pics, type V3 } from './macheta.tsx'

const ALB = '#f3f4f2', NEA = '#fbfcfc'
const casa = { to: [0, 1.9, 0.6] as V3, dir: [0.42, 0.26, 1] as V3, w: 11, h: 8.6 }
/** Casa tăiată, la ger. Cu izolație, săgețile de căldură sunt subțiri. */
const Iarna = ({ izolat, caldura = true }: { izolat?: boolean; caldura?: boolean }) => { const r = izolat ? 0.05 : 0.15, l = izolat ? 0.8 : 1.4, x = izolat ? 3.4 : 3.05; return <><Soil w={9.4} z={2} d={4.4} h={1.3} /><Box a={[-4.72, -0.05, -2.42]} b={[4.72, 0.06, 2.02]} m={NEA} /><Cut y={0.25} />
  {[-1, 1].map(s => <Plate key={s} m={NEA} t={0.12} pts={[[0, 5.04, -1.9], [0, 5.04, 2.1], [s * 3.55, 2.79, 2.1], [s * 3.55, 2.79, -1.9]]} />)}
  {izolat && <>{[-1, 1].map(s => <Box key={s} a={[s * 3, 0.06, -1.58]} b={[s * 3.36, 2.6, 2.02]} m="sun" />)}<Box a={[-2.68, 2.55, -1.38]} b={[2.68, 2.95, 2]} m="sun" /><Box a={[-3, -0.15, -1.58]} b={[3, 0.07, 2.03]} m="sun" /></>}
  {caldura && <>{[-1, 1].map(s => <Arrow key={s} a={[s * x, 1.5, 1.7]} b={[s * (x + l), 1.5, 1.7]} r={r} />)}{[-1, 1].map(s => <Arrow key={s} a={[s * 1.3, 4.5, 1.9]} b={[s * (1.3 + l * 0.5), 4.5 + l * 0.85, 1.9]} r={r} />)}<Arrow a={[0, -0.05, 2.1]} b={[0, -0.05 - l * 0.8, 2.1]} r={r} /></>}</> }
/** Podeaua caldă, tăiată strat cu strat. */
const Pardoseala = () => <><Box a={[-2.4, 0, -1.6]} b={[2.4, 0.3, 1.6]} m="concrete" /><Box a={[-2.4, 0.3, -1.6]} b={[2.4, 0.65, 1.6]} m="eps" />
  <Line r={0.06} pts={Array.from({ length: 9 }, (_, i) => -1.35 + i * 0.34).flatMap((z, i): V3[] => (i % 2 ? [[2.2, 0.74, z], [-2.1, 0.74, z]] : [[-2.1, 0.74, z], [2.2, 0.74, z]]))} />
  <Box a={[-2.4, 0.65, -1.6]} b={[0.4, 0.95, 1.6]} m="screed" /><Box a={[-2.4, 0.95, -1.6]} b={[-0.9, 1.03, 1.6]} m="tile" /></>
const Radiator = () => <><Colt /><Box a={[-0.9, 1.15, -1.72]} b={[0.9, 2.25, -1.66]} m={GEAM} /><Box a={[-1, 1.05, -1.7]} b={[1, 1.12, -1.55]} m={ALB} />{Array.from({ length: 13 }, (_, i) => <Box key={i} a={[-0.95 + i * 0.147, 0.2, -1.62]} b={[-0.84 + i * 0.147, 0.9, -1.42]} m={ALB} />)}
  <Line m={EMBER} r={0.035} pts={[[1.05, 0.8, -1.52], [1.35, 0.8, -1.52], [1.35, 0, -1.52]]} /><Line m={APA} r={0.035} pts={[[1.05, 0.3, -1.52], [1.2, 0.3, -1.52], [1.2, 0, -1.52]]} />{[-0.6, 0, 0.6].map(x => <Arrow key={x} a={[x, 1, -1.3]} b={[x, 1.75, -1.1]} r={0.045} />)}<Tag at={[2, 0.8, -1.4]}>tur, 50 °C</Tag><Tag at={[1.9, 0.2, -1.1]}>retur</Tag></>
/** Un dormitor pentru doi. */
const Dormitor = () => <><Colt /><Box a={[-2.55, 0.95, -0.9]} b={[-2.47, 2.1, 0.7]} m={GEAM} /><Box a={[1.5, 0, -1.72]} b={[2.35, 2.05, -1.64]} m="wood" /><Box a={[-1.5, 0, -1.6]} b={[0.5, 0.35, 0.6]} m="wood" /><Box a={[-1.45, 0.35, -1.55]} b={[0.45, 0.58, 0.55]} m={ALB} /><Box a={[-1.5, 0, -1.68]} b={[0.5, 1, -1.6]} m="wood" />
  <Box a={[-1.47, 0.5, -0.75]} b={[0.47, 0.64, 0.58]} m="fabric" />{[-0.98, -0.02].map(x => <group key={x}><Box a={[x - 0.36, 0.58, -1.5]} b={[x + 0.36, 0.7, -1.05]} m={NEA} /><Rod a={[x, 0.68, -0.8]} b={[x, 0.68, 0.35]} r={0.2} r2={0.13} m="fabric" /><Rod a={[x, 0.78, -1.32]} b={[x, 0.78, -1.1]} r={0.12} m="#d9a67f" /></group>)}</>
/** Pompă de căldură, partea de afară. */
const Pompa = ({ x, k, t }: { x: number; k: number; t: string }) => <><Box a={[x - 0.75 * k, 0.12, -0.35]} b={[x + 0.75 * k, 0.12 + 1.1 * k, 0.35]} m={ALB} /><Rod a={[x - 0.15 * k, 0.12 + 0.55 * k, 0.35]} b={[x - 0.15 * k, 0.12 + 0.55 * k, 0.4]} r={0.42 * k} m={INK} /><Rod a={[x - 0.15 * k, 0.12 + 0.55 * k, 0.4]} b={[x - 0.15 * k, 0.12 + 0.55 * k, 0.43]} r={0.1 * k} m={ALB} />{[-0.55, 0.55].map(d => <Box key={d} a={[x + d * k - 0.06, 0, -0.3]} b={[x + d * k + 0.06, 0.12, 0.3]} m={INK} />)}<Tag at={[x, 0.32 + 1.1 * k + 0.12, 0.3]}>{t}</Tag></>

/** Desenele lecției gratuite 8. */
export const incalzire: Pics = {
  ger: () => <Show scenes={[{ alt: 'O casă iarna, cu zăpadă pe acoperiș.', shot: { ...casa, w: 10, h: 6.6 }, floor: -1.3, body: <Iarna caldura={false} izolat /> }]} />,
  pierderi: () => <Show scenes={[
    { key: 'Neizolată', alt: 'O casă neizolată. Căldura iese prin acoperiș, pereți și podea.', shot: casa, floor: -1.3, body: <><Iarna /><Tag at={[0, 1.4, 2.1]}>120 W pe mp</Tag></> },
    { key: 'Izolată', alt: 'Aceeași casă, cu izolație galbenă de jur împrejur. Iese mult mai puțină căldură.', shot: casa, floor: -1.3, body: <><Iarna izolat /><Tag at={[0, 1.4, 2.1]}>35 W pe mp</Tag></> }]} />,
  podul: () => <Show scenes={[{ alt: 'O casă veche, neizolată. Căldura iese pe peste tot.', shot: { ...casa, w: 10.5, h: 6.8 }, floor: -1.3, body: <Iarna /> }]} />,
  tur: () => <Show scenes={[
    { key: 'Pardoseala', alt: 'Podeaua tăiată strat cu strat: beton, izolație, țevi, șapă și gresie.', shot: { to: [0, 0.5, 0], dir: [0.35, 0.65, 1], w: 6.4, h: 4.6 }, body: <><Pardoseala /><Tag at={[1.6, 0.95, 0.9]}>țevi, 35 °C</Tag><Tag at={[-0.25, 1.1, 0.9]}>șapă</Tag><Tag at={[-1.7, 1.2, 0.9]}>gresie</Tag></> },
    { key: 'Radiatorul', alt: 'Un radiator sub fereastră. Apa caldă intră pe tur și iese mai rece, pe retur.', shot: { to: [0.2, 1.1, -0.6], dir: [0.3, 0.25, 1], w: 5.6, h: 3.7 }, body: <Radiator /> },
    { key: 'Toată casa', alt: 'Casa cu raze X. Se văd țevile de încălzire.', shot: TOATA, house: { upTo: 'mobilier', view: 'raze', focus: 'incalzire' } }]} />,
  aer: () => <Show scenes={[
    { key: 'O cameră', alt: 'Un dormitor pentru doi. Intră aer proaspăt și iese aer folosit.', shot: { to: [0, 1.1, -0.2], dir: [0.3, 0.35, 1], w: 6.6, h: 4.6 }, body: <><Dormitor /><Arrow a={[-1.6, 2.7, -0.4]} b={[-0.9, 1.6, -0.4]} m={APA} r={0.07} /><Arrow a={[1.2, 1.3, -0.6]} b={[2, 2.4, -0.6]} r={0.07} /><Tag at={[-1.6, 2.95, -0.4]}>proaspăt</Tag><Tag at={[2, 2.75, -0.6]}>folosit</Tag></> },
    { key: 'Toată casa', alt: 'Casa cu raze X. Se văd tuburile de ventilație.', shot: TOATA, house: { upTo: 'mobilier', view: 'raze', focus: 'ventilatie' } }]} />,
  dormitor: () => <Show scenes={[{ alt: 'Un dormitor pentru doi, cu ușa și fereastra închise.', shot: { to: [0, 0.95, -0.2], dir: [0.3, 0.45, 1], w: 5.8, h: 3.4 }, body: <Dormitor /> }]} />,
  oferte: () => <Show scenes={[{ alt: 'Trei pompe de căldură: una mare de 16 kW, una de 7 kW și una de 5 kW.', shot: { to: [0, 0.85, 0], dir: [0.2, 0.22, 1], w: 6.2, h: 2.9 }, body: <><Box a={[-2.9, -0.1, -0.9]} b={[2.9, 0, 0.9]} m="concrete" /><Pompa x={-1.7} k={1.25} t="16 kW" /><Pompa x={0.45} k={0.9} t="7 kW" /><Pompa x={2} k={0.78} t="5 kW" /></> }]} />,
}
