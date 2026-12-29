import { APA, Box, Line, PARTER, Plate, Rod, Show, Soil, Tag, type Paint, type Pics, type V3 } from './macheta.tsx'

const V: V3 = [0, 4.2, 2], RIDGE: V3[] = [[-5, 5.7, 0], [4.6, 5.7, 0]], VALLEY: V3[] = [[-2, 2.7, 4], V, [2, 2.7, 4]]
const up = (p: V3, d = 0.12): V3 => [p[0], p[1] + d, p[2]]
/** Acoperiș cu două corpuri, un coș și un perete mai înalt lângă el. `bones` arată scheletul din lemn. */
function Roof({ bones, tiles = 'rooftile' }: { bones?: boolean; tiles?: Paint }) {
  const gable = (x: number) => <Plate t={0.25} m="facade" pts={[[x, 2.7, -3.6], [x, 2.7, 3.6], [x, 5.4, 0]]} />
  return <><Soil w={13} z={6.6} d={12.4} h={1} /><Box a={[-4.6, 0, -3.7]} b={[4.6, 2.75, 3.7]} m="facade" /><Box a={[-1.75, 0, 3]} b={[1.75, 2.75, 5.2]} m="facade" />{gable(-4.6)}<Plate t={0.25} m="facade" pts={[[-1.75, 2.7, 5.2], [1.75, 2.7, 5.2], [0, 4, 5.2]]} />
    <Box a={[4.6, 0, -4]} b={[6, 7.2, 3.7]} m="plaster" />{[-3.2, 3.2].map(x => <Box key={x} a={[x - 0.6, 0.9, 3.6]} b={[x + 0.6, 2.2, 3.74]} m="#4c626e" />)}<Box a={[-0.6, 0.9, 5.1]} b={[0.6, 2.2, 5.24]} m="#4c626e" />
    {bones ? <>{Array.from({ length: 13 }, (_, i) => -4.7 + i * 0.77).flatMap(x => [1, -1].map(s => { const cut = s > 0 && Math.abs(x) < 2, y = cut ? 4.2 - 0.75 * Math.abs(x) : 2.7, z = cut ? 2 + Math.abs(x) : 4; return <Rod key={`${x}${s}`} a={[x, 5.6, 0]} b={[x, y, s * z]} r={0.075} m="wood" /> }))}
      {[2.4, 3.1, 3.8, 4.5, 5.2].flatMap(z => [-1, 1].map(s => <Rod key={`${z}${s}`} a={[0, 4.1, z]} b={[s * Math.min(2, z - 2), Math.max(2.7, 4.2 - 0.75 * Math.min(2, z - 2)) - 0.05, z]} r={0.07} m="wood" />))}<Rod a={RIDGE[0]} b={RIDGE[1]} r={0.11} m="wood" /><Rod a={V} b={[0, 4.2, 5.4]} r={0.1} m="wood" />{[-1, 1].map(s => <Rod key={s} a={[-4.8, 2.68, s * 3.9]} b={[4.6, 2.68, s * 3.9]} r={0.09} m="wood" />)}</>
      : <><Plate m={tiles} pts={[[-5, 5.7, 0], [4.6, 5.7, 0], [4.6, 2.7, 4], [2, 2.7, 4], [0, 4.2, 2], [-2, 2.7, 4], [-5, 2.7, 4]].slice(0, 3).concat([[-5, 2.7, 4]]) as V3[]} /><Plate m={tiles} pts={[[-5, 5.7, 0], [4.6, 5.7, 0], [4.6, 2.7, -4], [-5, 2.7, -4]]} />{[-1, 1].map(s => <Plate key={s} m={tiles} pts={[[0, 4.23, 2], [0, 4.23, 5.6], [s * 2, 2.73, 5.6], [s * 2, 2.73, 4]]} />)}
        <Box a={[2.7, 3.4, 1.1]} b={[3.6, 6.3, 1.9]} m="brick" /><Box a={[2.62, 6.3, 1.02]} b={[3.68, 6.42, 1.98]} m="concrete" /></>}</>
}
const RING: V3[] = [[2.65, 4.92, 1.06], [3.65, 4.92, 1.06], [3.65, 4.28, 1.94], [2.65, 4.28, 1.94], [2.65, 4.92, 1.06]]
const vedere = { to: [0.4, 2.7, 1] as V3, dir: [-0.5, 0.62, 1] as V3, w: 14, h: 10.5 }

/** Desenele lecției gratuite 5. */
export const acoperis: Pics = {
  ploaie: ({ value = 0 }) => <Show scenes={[{ alt: `${value} de litri, adică ${(value / 1000).toLocaleString('ro-RO')} cuburi de câte o mie de litri.`, shot: { to: [0, 0.75, 0], dir: [0.35, 0.55, 1], w: 8.4, h: 5 }, body: <>{Array.from({ length: 10 }, (_, i) => { const x = (i % 5) * 1.35 - 3.2, z = i < 5 ? 0.35 : -1.2, f = Math.max(0, Math.min(1, value / 1000 - i)); return <group key={i}><Box a={[x, 0, z]} b={[x + 1.05, 1.05, z + 1.05]} m="#dfe9ee" o={0.35} />{f > 0.01 && <Box a={[x + 0.03, 0.02, z + 0.03]} b={[x + 1.02, 0.02 + f, z + 1.02]} m={APA} />}</group> })}<Tag at={[0, 0, 2.3]}>un cub = 1.000 de litri</Tag></> }]} />,
  acoperis: () => <Show scenes={[
    { key: 'Locurile', alt: 'Un acoperiș cu numele locurilor: coama sus, streașina jos, dolia între două fețe.', shot: vedere, floor: -1, body: <><Roof /><Line pts={RIDGE.map(p => up(p))} m="sun" r={0.09} /><Line pts={VALLEY.map(p => up(p, 0.1))} m="sun" r={0.09} /><Line pts={[[-5, 2.72, 4.05], [-2.1, 2.72, 4.05]]} m="sun" r={0.09} /><Tag at={[-2.6, 6.2, 0]}>coamă</Tag><Tag at={[-3.8, 2.3, 4.3]}>streașină</Tag><Tag at={[1.7, 3.7, 3.2]}>dolie</Tag></> },
    { key: 'Scheletul', alt: 'Scheletul din lemn al acoperișului, cu grinzile lui înclinate.', shot: vedere, floor: -1, body: <><Roof bones /><Tag at={[-3.1, 4.2, 2.4]}>căprior</Tag></> },
    { key: 'Terasa', alt: 'O casă cu acoperiș aproape drept.', shot: { to: [0, 1.4, 0], dir: [-0.6, 0.72, 1], w: 17, h: 11 }, house: { p: { ...PARTER, roof: 'terasa' }, upTo: 'finisaje', hot: ['acoperis/gravel'] } }]} />,
  doua: () => <Show scenes={[{ alt: 'O casă cu acoperiș în pantă, cu țiglă, și una cu terasă.', shot: { to: [0, 1.6, 0], dir: [-0.35, 0.6, 1], w: 11.5, h: 6.6 }, floor: -0.12, body: <><Box a={[-5.6, -0.12, -2.6]} b={[5.6, 0, 2.6]} m="grass" />
    {[-2.8, 2.8].map(x => <group key={x}><Box a={[x - 1.9, 0, -1.6]} b={[x + 1.9, 2.2, 1.6]} m="facade" />{[-0.9, 0.9].map(d => <Box key={d} a={[x + d - 0.45, 0.8, 1.55]} b={[x + d + 0.45, 1.7, 1.64]} m="#4c626e" />)}</group>)}
    {[-1.9, 1.9].map(d => <Plate key={d} t={0.2} m="facade" pts={[[-2.8 + d - Math.sign(d) * 0.01, 2.2, -1.6], [-2.8 + d - Math.sign(d) * 0.01, 2.2, 1.6], [-2.8 + d - Math.sign(d) * 0.01, 3.5, 0]]} />)}{[-1, 1].map(s => <Plate key={s} m="rooftile" pts={[[-5, 3.7, 0], [-0.6, 3.7, 0], [-0.6, 2, s * 2], [-5, 2, s * 2]]} />)}
    <Box a={[0.85, 2.2, -1.65]} b={[4.75, 2.5, 1.65]} m="steel" /><Box a={[1.05, 2.3, -1.45]} b={[4.55, 2.52, 1.45]} m="gravel" /></> }]} />,
  margini: () => <Show start={1} scenes={[
    { key: 'Câmpul', alt: 'Fața acoperișului, fără întreruperi, e galbenă.', shot: vedere, floor: -1, body: <><Roof /><Plate m="sun" t={0.03} pts={[[-4.8, 5.66, 0.2], [-2.6, 5.66, 0.2], [-2.6, 2.86, 3.93], [-4.8, 2.86, 3.93]]} /></> },
    { key: 'Întreruperile', alt: 'Locurile unde acoperișul se întrerupe: dolia, coșul și peretele mai înalt.', shot: vedere, floor: -1, body: <><Roof /><Line pts={VALLEY.map(p => up(p, 0.1))} r={0.1} /><Line pts={RING} r={0.09} /><Line pts={[[4.56, 5.8, 0], [4.56, 2.8, 4]]} r={0.1} /></> }]} />,
  pata: () => <Show scenes={[{ alt: 'Un acoperiș în pantă, tăiat. Coșul e sus, iar pata de pe tavan e mai jos pe pantă.', shot: { to: [0, 1.9, 0.6], dir: [0.25, -0.06, 1], w: 7.6, h: 4 }, floor: -0.2, body: <>
    <Plate m="rooftile" t={0.16} pts={[[-3.4, 4, -1.2], [-3.4, 4, 1], [3.4, 1.6, 1], [3.4, 1.6, -1.2]]} /><Plate m="mineralwool" t={0.3} pts={[[-3.4, 3.82, -1.2], [-3.4, 3.82, 0.98], [3.4, 1.42, 0.98], [3.4, 1.42, -1.2]]} /><Plate m="gypsum" t={0.08} pts={[[-3.4, 3.5, -1.2], [-3.4, 3.5, 1], [3.4, 1.1, 1], [3.4, 1.1, -1.2]]} />
    <Box a={[-2.2, 0, -0.7]} b={[-1.4, 4.6, 0.6]} m="brick" /><Plate m={APA} t={0.05} pts={[[0.4, 2.08, 0.2], [0.4, 2.08, 1.02], [1.9, 1.55, 1.02], [1.9, 1.55, 0.2]]} />{[0.8, 1.2, 1.55].map((x, i) => <Rod key={x} a={[x, 1.55 - i * 0.28, 0.9]} b={[x, 1.38 - i * 0.28, 0.9]} r={0.05} r2={0.005} m={APA} />)}</> }]} />,
  silicon: () => <Show scenes={[{ alt: 'Tabla de la baza coșului, lipită de cărămidă doar cu un cordon de silicon.', shot: { to: [0, 1, 0.6], dir: [0.55, 0.42, 1], w: 5.2, h: 3.4 }, floor: -1, body: <>
    <Plate m="rooftile" t={0.14} pts={[[-2.8, 1.7, -1.6], [2.8, 1.7, -1.6], [2.8, -0.4, 2.2], [-2.8, -0.4, 2.2]]} /><Box a={[-0.8, 0, -0.6]} b={[0.8, 2.9, 0.6]} m="brick" />
    <Plate m="#59646a" t={0.03} pts={[[-0.95, 0.88, 0.62], [0.95, 0.88, 0.62], [1.05, 0.28, 1.12], [-1.05, 0.28, 1.12]]} /><Plate m="#59646a" t={0.03} pts={[[0.81, 1.62, -0.62], [0.81, 0.92, 0.65], [1.15, 0.6, 0.65], [1.15, 1.3, -0.62]]} /><Line m="#f4f4f1" r={0.06} pts={[[-0.84, 0.92, 0.64], [0.84, 0.92, 0.64], [0.84, 1.62, -0.62]]} /><Tag at={[-0.2, 1.3, 0.75]}>silicon</Tag></> }]} />,
}
