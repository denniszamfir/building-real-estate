import { APA, Arrow, Box, EMBER, INK, Line, Rod, Show, Soil, Tag, TOATA, type Paint, type Pics, type V3 } from './macheta.tsx'

const ALB = '#f3f4f2', TEAVA = '#b9bfc1'
export const Priza = ({ at: [x, y, z], m = ALB }: { at: V3; m?: Paint }) => <><Box a={[x - 0.13, y - 0.13, z]} b={[x + 0.13, y + 0.13, z + 0.05]} m={m} />{[-0.045, 0.045].map(d => <Rod key={d} a={[x + d, y, z + 0.05]} b={[x + d, y, z + 0.056]} r={0.018} m={INK} />)}</>
const ROWS = [-1.02, -0.52, -0.06, 0.26, 0.58, 0.9]
/** Tabloul electric deschis: întrerupătorul general, diferențialul și patru siguranțe. */
const Tablou = ({ hot = [], extra }: { hot?: number[]; extra?: boolean }) => <><Box a={[-2.2, 0.2, -0.2]} b={[2.2, 3.1, 0]} m="wallpaint" /><Box a={[-1.4, 0.9, 0]} b={[1.4, 2.3, 0.14]} m="#dfe3e4" />
  {ROWS.map((x, i) => { const w = i < 2 ? 0.2 : 0.13, on = hot.includes(i); return <group key={x}><Box a={[x - w, 1.25, 0.14]} b={[x + w, 1.95, 0.34]} m={on ? 'sun' : ALB} /><Box a={[x - 0.06, 1.55, 0.34]} b={[x + 0.06, 1.75, 0.44]} m={INK} /><Rod a={[x, 2.3, 0.07]} b={[x, 3.1, 0.07]} r={i < 2 ? 0.045 : 0.03} m={on ? EMBER : '#6c7478'} /></group> })}{extra && <Priza at={[1.8, 1.4, 0]} />}</>
const tablou = { to: [0, 1.7, 0] as V3, dir: [0.32, 0.12, 1] as V3, w: 4.8, h: 3.5 }
/** Mașina de spălat, cu firul de împământare dus în pământ. */
const Masina = ({ defect }: { defect?: boolean }) => <><Soil w={5} z={1.4} d={2.8} h={1.7} /><Box a={[-2.5, 0, -1.4]} b={[2.5, 0.1, 1.4]} m="concrete" /><Box a={[-2.5, 0.1, -1.4]} b={[2.5, 2.4, -1.25]} m="wallpaint" />
  <Box a={[-1.5, 0.1, -1.1]} b={[-0.1, 1.6, 0.2]} m={ALB} /><Rod a={[-0.8, 0.78, 0.2]} b={[-0.8, 0.78, 0.27]} r={0.45} m={INK} /><Rod a={[-0.8, 0.78, 0.27]} b={[-0.8, 0.78, 0.3]} r={0.33} m="#7f9ba8" /><Box a={[-1.4, 1.35, 0.2]} b={[-0.6, 1.5, 0.23]} m="#cfd4d6" /><Priza at={[0.9, 1.2, -1.25]} />
  <Line m={INK} r={0.03} pts={[[-0.1, 0.9, -0.9], [0.4, 0.8, -1.1], [0.9, 1.15, -1.18]]} /><Line m="sun" r={0.045} pts={[[-0.1, 0.5, 0], [0.9, 0.5, 0.4], [1.5, 0.14, 1.45], [1.5, -0.6, 1.45]]} /><Rod a={[1.5, -1.5, 1.45]} b={[1.5, -0.5, 1.45]} r={0.07} m="steel" />
  {defect && <Line r={0.04} pts={[[-0.35, 1.15, 0.24], [-0.2, 1.3, 0.24], [-0.28, 1.05, 0.24], [-0.12, 1.2, 0.24]]} />}</>
const masina = { to: [0.1, 0.15, 0] as V3, dir: [0.4, 0.28, 1] as V3, w: 6.6, h: 5.6 }

type Hot = 'panta' | 'sifon' | 'aer'
/** Chiuveta și vasul de WC, legate prin podea la coloană. */
const Baie = ({ hot, vent }: { hot?: Hot; vent?: boolean }) => { const c = (h: Hot): Paint => (hot === h ? 'sun' : TEAVA); return <>
  <Box a={[-2.6, -0.2, -1.1]} b={[2.4, 0, 0.9]} m="tile" /><Box a={[-2.6, 0, -1.1]} b={[2.4, 2.5, -1]} m="wallpaint" />{vent && <Box a={[-2.6, 2.5, -1.1]} b={[2.4, 2.65, 0.9]} m="concrete" />}
  <Box a={[-2.2, 0.85, -1]} b={[-1.2, 1.02, -0.3]} m={ALB} /><Rod a={[-1.7, 1.02, -0.9]} b={[-1.7, 1.25, -0.9]} r={0.03} m="steel" /><Rod a={[-1.7, 1.25, -0.9]} b={[-1.7, 1.22, -0.65]} r={0.03} m="steel" />
  <Line m={c('sifon')} r={0.055} pts={[[-1.7, 0.85, -0.5], [-1.7, 0.45, -0.5], [-1.6, 0.32, -0.5], [-1.45, 0.32, -0.5], [-1.35, 0.45, -0.5], [-1.35, 0.6, -0.5], [-1.1, 0.6, -0.5]]} /><Line m={TEAVA} r={0.055} pts={[[-1.1, 0.6, -0.5], [-1.1, -0.4, 0.2]]} /><Line m={c('panta')} r={0.07} pts={[[-1.1, -0.4, 0.2], [1.8, -0.8, 0.2]]} />
  <Box a={[0.2, 0, -0.65]} b={[0.65, 0.42, 0.05]} m={ALB} /><Box a={[0.1, 0.42, -0.7]} b={[0.75, 0.48, 0.1]} m={ALB} /><Box a={[0.1, 0.42, -1]} b={[0.75, 1.05, -0.7]} m={ALB} /><Rod a={[0.42, 0, -0.1]} b={[0.42, -0.6, 0.2]} r={0.1} m={TEAVA} />
  <Rod a={[1.8, -1.7, 0.2]} b={[1.8, vent ? 3.3 : 0.12, 0.2]} r={0.13} m={c('aer')} /></> }
const baie = { to: [0, 0.6, 0] as V3, dir: [0.25, 0.2, 1] as V3, w: 6.6, h: 5.6 }

/** Desenele lecției gratuite 7. */
export const instalatii: Pics = {
  fierbator: ({ value = 8 }) => <Show scenes={[{ alt: 'Un fierbător de apă pe blat, băgat în priză.', shot: { to: [0, 0.75, 0], dir: [0.3, 0.3, 1], w: 3.6, h: 2.1 }, body: <><Box a={[-1.7, 0, -0.7]} b={[1.7, 0.14, 0.7]} m="wood" /><Box a={[-1.7, 0.14, -0.8]} b={[1.7, 2, -0.7]} m="tile" />
    <Rod a={[-0.5, 0.14, 0]} b={[-0.5, 0.2, 0]} r={0.36} m={INK} /><Rod a={[-0.5, 0.2, 0]} b={[-0.5, 1, 0]} r={0.33} r2={0.23} m="steel" /><Rod a={[-0.5, 1, 0]} b={[-0.5, 1.07, 0]} r={0.22} r2={0.05} m={INK} /><Rod a={[-0.72, 0.8, 0]} b={[-1, 0.98, 0]} r={0.09} r2={0.04} m="steel" /><Line m={INK} r={0.04} pts={[[-0.26, 0.92, 0], [0.05, 0.86, 0], [0.05, 0.4, 0], [-0.2, 0.34, 0]]} />
    <Priza at={[0.95, 1.1, -0.7]} /><Line r={0.018 + value * 0.0016} pts={[[-0.2, 0.18, 0.1], [0.4, 0.17, 0.25], [0.85, 0.18, -0.2], [0.95, 0.6, -0.6], [0.95, 1.08, -0.62]]} /></> }]} />,
  curent: () => <Show scenes={[
    { key: 'Contorul', alt: 'Cablul din stradă ajunge la contor, la gard, apoi merge pe sub pământ în casă.', shot: { to: [0, 1.7, 0], dir: [0.3, 0.35, 1], w: 11, h: 7.6 }, floor: -1, body: <><Soil w={9.6} z={1.8} d={4} h={1} />
      <Rod a={[-4.2, 0, -0.8]} b={[-4.2, 5, -0.8]} r={0.1} m="concrete" /><Line m={INK} r={0.03} pts={[[-4.2, 4.7, -0.8], [-3.2, 3.2, 0], [-2.2, 1.7, 0.4]]} /><Box a={[-3.2, 0, 0.3]} b={[-1.4, 1, 0.42]} m="wood" /><Box a={[-2.5, 0.6, 0.42]} b={[-1.9, 1.7, 0.7]} m="sun" /><Tag at={[-2.2, 2.15, 0.7]} sun>contor</Tag>
      <Line r={0.06} pts={[[-2.2, 0.6, 0.6], [-2.2, -0.45, 1.85], [1.6, -0.45, 1.85], [1.6, 0.2, 1.2]]} /><Box a={[1, 0, -1.8]} b={[4.4, 2.4, 1.1]} m="facade" /><Box a={[2.4, 0, 1.08]} b={[3.2, 1.9, 1.16]} m="wood" />{[-1, 1].map(s => <Box key={s} a={[0.8, 2.4, s < 0 ? -2 : -0.4]} b={[4.6, 2.55, s < 0 ? -0.4 : 1.3]} m="steel" />)}</> },
    { key: 'Tabloul', alt: 'Tabloul electric deschis. Din el pleacă în sus câte un cablu pentru fiecare circuit.', shot: tablou, floor: 0.2, body: <><Tablou hot={[2, 3, 4, 5]} /><Tag at={[-1.02, 1.05, 0.45]}>general</Tag><Tag at={[0.42, 1.05, 0.45]} sun>circuite</Tag></> },
    { key: 'Toată casa', alt: 'Casa cu raze X. Se văd tabloul și cablurile din pereți.', shot: TOATA, house: { upTo: 'mobilier', view: 'raze', focus: 'electric' } }]} />,
  protectii: () => <Show scenes={[
    { key: 'Siguranța', alt: 'Siguranțele din tablou, câte una pe circuit, sunt galbene.', shot: tablou, floor: 0.2, body: <><Tablou hot={[2, 3, 4, 5]} /><Tag at={[0.42, 1.05, 0.45]} sun>apără cablul</Tag></> },
    { key: 'Diferențialul', alt: 'Diferențialul din tablou e galben.', shot: tablou, floor: 0.2, body: <><Tablou hot={[1]} /><Tag at={[-0.52, 1.05, 0.45]} sun>te apără pe tine</Tag></> },
    { key: 'Împământarea', alt: 'Un fir galben leagă carcasa mașinii de spălat de o bară de metal din pământ.', shot: masina, floor: -1.7, body: <><Masina /><Tag at={[0.55, -1.1, 1.5]}>metal îngropat</Tag></> }]} />,
  masina: () => <Show scenes={[{ alt: 'O mașină de spălat cu un defect. Un fir îi leagă carcasa de pământ.', shot: { ...masina, w: 5.8, h: 4.4 }, floor: -1.7, body: <Masina defect /> }]} />,
  scurgere: () => <Show scenes={[
    { key: 'Panta', alt: 'Țeava de sub podea coboară ușor spre coloană.', shot: baie, floor: -1.7, body: <><Baie hot="panta" vent /><Arrow a={[-0.8, -0.75, 0.5]} b={[1.2, -1.02, 0.5]} m={APA} r={0.05} /></> },
    { key: 'Sifonul', alt: 'Cotul de sub chiuvetă păstrează apă și oprește mirosul.', shot: { to: [-1.4, 0.6, -0.4], dir: [0.3, 0.12, 1], w: 2.4, h: 1.9 }, floor: 0, body: <><Baie hot="sifon" vent /><Tag at={[-1.52, 0.18, -0.4]}>dop de apă</Tag></> },
    { key: 'Aerul', alt: 'Coloana urcă peste acoperiș și trage aer de acolo.', shot: { ...baie, to: [0.2, 0.9, 0], h: 6.2 }, floor: -1.7, body: <><Baie hot="aer" vent /><Arrow a={[2.5, 3.9, 0.2]} b={[1.86, 3.4, 0.2]} m={APA} r={0.06} /><Tag at={[1.8, 1.3, 0.4]} sun>coloană</Tag></> },
    { key: 'Toată casa', alt: 'Casa cu raze X. Se văd țevile de apă și de scurgere.', shot: TOATA, house: { upTo: 'mobilier', view: 'raze', focus: 'sanitare' } }]} />,
  chiuveta: () => <Show scenes={[{ alt: 'O chiuvetă și un vas de WC legate la aceeași coloană.', shot: { to: [-0.1, 0.35, 0], dir: [0.25, 0.2, 1], w: 5.6, h: 3.4 }, floor: -1.7, body: <Baie /> }]} />,
  siguranta: () => <Show scenes={[{ alt: 'Un tablou electric. Vecinul propune o siguranță de 25 de amperi în locul celei de 16.', shot: { to: [0.3, 1.65, 0], dir: [0.3, 0.1, 1], w: 4, h: 2.3 }, floor: 0.2, body: <><Tablou hot={[5]} /><Tag at={[0.9, 1.05, 0.45]} sun>16 A</Tag><Box a={[1.6, 1.25, 0.3]} b={[1.9, 1.95, 0.55]} m={EMBER} /><Box a={[1.69, 1.55, 0.55]} b={[1.81, 1.75, 0.65]} m={INK} /><Tag at={[1.75, 1.05, 0.6]}>25 A</Tag></> }]} />,
}
