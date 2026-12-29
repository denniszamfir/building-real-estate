import { useState, type ReactNode } from 'react'
import { Box, Dim, Fence, Grass, Ground, Line, Pole, rect, SUN, Svg, Tag, xy } from './iso.tsx'
import { Arrow, Ball, Box as Bloc, APA, CASA, Colt, Cut, EMBER, GEAM, INK, PARTER, Plate, Rod, Show, Soil, Tag as Nume, TOATA, type Paint, type Pics, type V3 } from './macheta.tsx'
import { GROUND } from '../../house/build.ts'
import type { PicProps } from './Pic.tsx'

/** Lotul de 20 × 25 m, cu grupuri care se pot evidenția. */
function Layers({ keys, label }: { keys: [string, string, ReactNode][]; label: string }) {
  const [on, setOn] = useState(-1)
  return <div className="pic pic--pick"><Svg box="-25 -9 45.5 39" label={label}><Ground w={20} d={25} dim={on >= 0 && keys[on][0] !== 'sub'} /><Grass w={20} d={25} />{keys.map(([k, , g], i) => <g key={k} className="pic__g" opacity={on < 0 || on === i ? 1 : .14}>{g}</g>)}</Svg>
    <div className="pic__keys" role="group" aria-label="Arată pe desen">{keys.map(([k, t], i) => <button key={k} type="button" aria-pressed={on === i} onClick={() => setOn(on === i ? -1 : i)} onPointerEnter={e => e.pointerType === 'mouse' && setOn(i)} onPointerLeave={e => e.pointerType === 'mouse' && setOn(-1)}><i className="num">{i + 1}</i>{t}</button>)}</div></div>
}
const ghost = { top: 'rgba(255,255,255,.75)', left: 'rgba(255,255,255,.5)', right: 'rgba(255,255,255,.32)', line: '#15181a' }
const Bore = () => <g><Line a={[7, 25, 5]} b={[7, 25, -5.6]} strokeWidth={.9} stroke="#fff" /><Line a={[7, 25, 5]} b={[7, 25, -5.6]} strokeWidth={.4} stroke="#15181a" strokeDasharray=".7 .5" /><Line a={[5.2, 25]} b={[7, 25, 5]} strokeWidth={.3} /><Line a={[8.8, 25]} b={[7, 25, 5]} strokeWidth={.3} /><circle cx={xy(7, 25, -5.6)[0]} cy={xy(7, 25, -5.6)[1]} r={.8} fill="#ff6a24" /></g>
function Lots() {
  const lot = (w: number, d: number, name: string, front: string) => <><Ground w={w} d={d} /><Grass w={w} d={d} />
    {[0, w - 3].map(x => <polygon key={x} points={rect(x, 0, 3, d, .05)} fill="#ff6a24" fillOpacity={.62} />)}<Fence w={w} d={d} /><Pole x={w - 1} y={d + 1.5} /><Dim a={[0, d + 3.4, -6]} b={[w, d + 3.4, -6]} text={front} off={2.6} k={2.1} /><Tag x={xy(w / 2, d / 2)[0]} y={xy(w / 2, d / 2)[1]} text={name} sun k={2.1} /></>
  return <div className="pic"><Svg box="-52 -5 97 54" label="Două loturi văzute de sus. Lotul A e îngust și lung, cu 11 metri la stradă. Lotul B are 20 de metri la stradă. Fâșiile portocalii sunt cei 3 metri liberi din fiecare parte."><g className="pic__big">{lot(11, 54.5, 'A', '11 m')}</g><g className="pic__big" transform="translate(25 6)">{lot(20, 25, 'B', '20 m')}</g></Svg><p className="xs mute">Portocaliu: cei 3 m liberi din fiecare parte.</p></div>
}

/** Desenele lecției gratuite 1: același lot, privit de fiecare dată altfel. */
function Teren({ name, value = 0, answer }: PicProps) {
  if (name === 'verificari') return <Layers label="Un lot cu limitele marcate, cu volumul de casă permis și cu un foraj în pământ." keys={[
    ['acte', 'Al cui e', <Fence w={20} d={25} />], ['voie', 'Ce ai voie', <Box x={4} y={5} w={12} d={14} h={6} {...ghost} />], ['sub', 'Ce e dedesubt', <Bore />]]} />
  if (name === 'limite') return <Layers label="Un lot pe care se văd suprafața casei la sol, înălțimea ei și distanțele până la vecini." keys={[
    ['pot', 'POT', <polygon points={rect(4, 5, 12, 14, .1)} fill="#ffc93c" />],
    ['inalt', 'Înălțime', <><Box x={4} y={5} w={12} d={14} h={3} {...ghost} /><Box x={4} y={5} w={12} d={14} h={3} z={3} {...ghost} /></>],
    ['retrageri', 'Retrageri', <><Fence w={20} d={25} /><Dim a={[16, 15, .1]} b={[20, 15, .1]} text="vecin" off={-2.6} /><Dim a={[9, 19, .1]} b={[9, 25, .1]} text="stradă" off={2.2} /></>]]} />
  if (name === 'pot') {
    const side = (v: number): [number, number] => { const w = Math.sqrt(v * .8); return [w, v / w] }, [w, d] = side(value), t = answer ? side(answer) : null
    return <div className="pic"><Svg box="-25 -7 45.5 37" label={`Lotul de 500 mp, cu o casă care ocupă ${value} mp.`}><Ground w={20} d={25} /><Grass w={20} d={25} /><Fence w={20} d={25} /><Box x={10 - w / 2} y={12.5 - d / 2} w={w} d={d} h={3} {...SUN} o={t ? .55 : 1} />{t && <polygon points={rect(10 - t[0] / 2, 12.5 - t[1] / 2, t[0], t[1], .1)} fill="none" stroke="#1f7a4d" strokeWidth={.6} />}</Svg></div>
  }
  if (name === 'loturi') return <Lots />
  if (name === 'fundatie') return <div className="pic"><Svg box="-25 -8 50 38" label="Un lot cu fundația săpată și certificatul de urbanism alături."><Ground w={20} d={25} /><Grass w={20} d={25} /><Fence w={20} d={25} />
    <path fillRule="evenodd" fill="#5b4030" d={`M${rect(4, 5, 12, 14).split(' ').join('L')}ZM${rect(5.6, 6.6, 8.8, 10.8).split(' ').join('L')}Z`} /><Line a={[5.6, 12, 0]} b={[14.4, 12, 0]} strokeWidth={1.3} stroke="#5b4030" />
    <g transform="translate(9.5 -6) rotate(6)"><rect width={13} height={17} rx={1.4} fill="#fff" stroke="rgba(21,24,26,.12)" strokeWidth={.15} /><text x={1.4} y={3} className="pic__doc">Certificat</text><text x={1.4} y={4.7} className="pic__doc">de urbanism</text>{[7, 8.6, 10.2, 11.8].map((y, i) => <rect key={y} x={1.4} y={y} width={i % 2 ? 7.5 : 10} height={.5} rx={.25} fill="rgba(21,24,26,.16)" />)}<circle cx={9.8} cy={14} r={1.7} fill="none" stroke="#2f5f9e" strokeWidth={.35} /><circle cx={9.8} cy={14} r={1} fill="none" stroke="#2f5f9e" strokeWidth={.2} /></g></Svg></div>
  if (name === 'oferta') return <div className="pic"><Svg box="-25 -9 45.5 39" label="Lotul din anunț, cu 20% mai ieftin. Sub iarbă nu se știe ce e."><g style={{ filter: 'grayscale(1)' }} opacity={.55}><Ground w={20} d={25} /></g><Grass w={20} d={25} /><Fence w={20} d={25} /><Pole x={19} y={26.5} />
    {[[3, 25], [8, 25], [13, 25]].map(([x, y]) => <text key={x} x={xy(x, y, -3.6)[0]} y={xy(x, y, -3.6)[1]} textAnchor="middle" className="pic__q">?</text>)}
    <Line a={[9, 13]} b={[9, 13, 5]} strokeWidth={.5} stroke="#7a4a2a" /><g className="pic__big"><Tag x={xy(9, 13)[0]} y={xy(9, 13, 6.4)[1]} text="−20%" sun k={1.7} /></g></Svg></div>
  return null
}

/** O casă mică la gri: cele două oferte arată la fel din afară. */
const Casuta = ({ x }: { x: number }) => <><Bloc a={[x - 1.5, 0, -1.2]} b={[x + 1.5, 1.7, 1.2]} m="plaster" /><Bloc a={[x - 1.7, -0.12, -1.4]} b={[x + 1.7, 0, 1.4]} m="concrete" />
  {[-1, 1].map(s => <Plate key={s} m="rooftile" t={0.12} pts={[[x, 2.85, -1.45], [x, 2.85, 1.45], [x + s * 1.8, 1.6, 1.45], [x + s * 1.8, 1.6, -1.45]]} />)}<Plate m="plaster" t={0.1} pts={[[x - 1.45, 1.7, 1.2], [x + 1.45, 1.7, 1.2], [x, 2.72, 1.2]]} />
  <Bloc a={[x - 1, 0.6, 1.15]} b={[x - 0.3, 1.3, 1.22]} m={INK} /><Bloc a={[x + 0.4, 0, 1.15]} b={[x + 1, 1.35, 1.22]} m={INK} /></>
/** Bugetul ca un teanc: fiecare parte are grosimea ei din costul la cheie (împărțire orientativă). */
const PARTI: [string, number, Paint][] = [['fundație 14%', 14, 'concrete'], ['pereți și planșee 24%', 24, 'hollowbrick'], ['acoperiș 12%', 12, 'rooftile'], ['ferestre și uși 7%', 7, GEAM], ['instalații 18%', 18, '#b5784a'], ['finisaje și fațadă 25%', 25, 'floor']]
const Teanc = () => { let y = 0; return <>{PARTI.map(([t, v, m]) => { const a = y, b = (y += v * 0.05); return <group key={t}><Bloc a={[-1.3, a, -1]} b={[1.3, b - 0.03, 1]} m={m} /></group> })}<Bloc a={[-1.3, y, -1]} b={[1.3, y + 0.6, 1]} m="sun" /><Bloc a={[-1.8, y - 0.025, -1.4]} b={[1.8, y, 1.4]} m={EMBER} /><Nume at={[-3.4, y * 0.55, 1]}>banii tăi</Nume><Nume at={[3.5, y + 0.3, 1]} sun>în plus 12%</Nume></> }
/** Un pion pentru fiecare om din poveste; constructorul poartă cască. */
const Pion = ({ x, z = 0, m, casca }: { x: number; z?: number; m: Paint; casca?: boolean }) => <><Rod a={[x, 0, z]} b={[x, 0.12, z]} r={0.42} m={m} /><Rod a={[x, 0.12, z]} b={[x, 1.15, z]} r={0.34} r2={0.16} m={m} /><Ball at={[x, 1.42, z]} r={0.28} m={m} />{casca && <><Rod a={[x, 1.5, z]} b={[x, 1.55, z]} r={0.4} m={EMBER} /><Rod a={[x, 1.55, z]} b={[x, 1.76, z]} r={0.3} r2={0.16} m={EMBER} /></>}</>
/** O placă înainte și după turnare; `plin` e partea acoperită cu beton. */
const Placa = ({ plin }: { plin?: boolean }) => <><Bloc a={[-2.5, -0.16, -1.7]} b={[2.5, 0, 1.7]} m="wood" />{([[-2.5, -1.7, 2.5, -1.6], [-2.5, 1.6, 2.5, 1.7], [-2.5, -1.6, -2.4, 1.6], [2.4, -1.6, 2.5, 1.6]] as const).map(q => <Bloc key={q.join()} a={[q[0], 0, q[1]]} b={[q[2], 0.34, q[3]]} m="wood" />)}
  {!plin && <>{Array.from({ length: 15 }, (_, i) => <Rod key={`x${i}`} a={[-2.24 + i * 0.32, 0.14, -1.55]} b={[-2.24 + i * 0.32, 0.14, 1.55]} r={0.035} m="sun" />)}{Array.from({ length: 10 }, (_, i) => <Rod key={`z${i}`} a={[-2.35, 0.2, -1.44 + i * 0.32]} b={[2.35, 0.2, -1.44 + i * 0.32]} r={0.035} m="sun" />)}</>}{plin && <Bloc a={[-2.4, 0, -1.6]} b={[2.4, 0.3, 1.6]} m="concrete" />}</>
const rol = { ...TOATA, to: [0, 3.5, 0] as V3, w: 20, h: 16 }, taiata = { to: [0, 3.6, 0] as V3, dir: [0.36, 0.3, 1] as V3, w: 20, h: 16 }, placa = { to: [0, 0.2, 0] as V3, dir: [0.45, 0.65, 1] as V3, w: 7.4, h: 4.6 }

/** Desenele lecțiilor plătite 1 și 2. */
const platite: Pics = {
  'teren-oferte': () => <Show scenes={[{ alt: 'Două case la gri, care arată la fel din afară. Oferta A cere 4.200 lei pe metru pătrat, oferta B cere 4.900.', shot: { to: [0, 1.85, 0], dir: [0.12, 0.24, 1], w: 11, h: 5.6 }, body: <><Casuta x={-2.4} /><Casuta x={2.4} /><Nume at={[-2.4, 3.6, 0]}>A: 4.200 lei/mp</Nume><Nume at={[2.4, 3.6, 0]}>B: 4.900 lei/mp</Nume></> }]} />,
  'teren-etape': () => <Show scenes={[
    { key: 'La roșu', alt: 'Casa tăiată, la roșu: fundație, pereți, planșee și acoperiș. Între 2.000 și 4.000 lei pe metru pătrat.', shot: taiata, house: { upTo: 'acoperis', view: 'sectiune', cutAt: 0.5, extra: b => <><Nume at={[0, b.topY + 0.9, 0]} sun>2.000-4.000 lei/mp</Nume><Nume at={[b.outer.x, b.topY - 1.4, 0]}>acoperiș 12%</Nume><Nume at={[0, 1.6, 0.4]}>pereți și planșee 24%</Nume><Nume at={[0, -0.9, 0.4]}>fundație 14%</Nume></> } },
    { key: 'La gri', alt: 'Casa tăiată, la gri: are și ferestre, instalații și încălzire. Între 3.000 și 6.000 lei pe metru pătrat.', shot: taiata, house: { upTo: 'ventilatie', hide: ['izolatie'], view: 'sectiune', cutAt: 0.5, extra: b => <><Nume at={[0, b.topY + 0.9, 0]} sun>3.000-6.000 lei/mp</Nume><Nume at={[0, 4.6, 0.4]}>ferestre și uși 7%</Nume><Nume at={[0, 1.4, 0.4]}>instalații 18%</Nume></> } },
    { key: 'La cheie', alt: 'Casa tăiată, la cheie: pereții și podelele sunt gata. Între 5.300 și 8.000 lei pe metru pătrat.', shot: taiata, house: { upTo: 'finisaje', view: 'sectiune', cutAt: 0.5, extra: b => <><Nume at={[0, b.topY + 0.9, 0]} sun>5.300-8.000 lei/mp</Nume><Nume at={[0, 3, 0.4]}>finisaje și fațadă 25%</Nume></> } }]} />,
  'teren-zile': ({ value = 0, answer }) => <Show scenes={[{ alt: `Patru luni de câte 30 de zile. Sunt colorate ${value} de zile.`, shot: { to: [0, 0, 0.2], dir: [0.001, 1.5, 0.8], w: 13.6, h: 4.4 }, body: <>{Array.from({ length: 120 }, (_, i) => { const l = Math.floor(i / 30), k = i % 30, x = -6.05 + l * 3.15 + (k % 6) * 0.45, z = -1.1 + Math.floor(k / 6) * 0.45, on = i < value; return <Bloc key={i} a={[x, 0, z]} b={[x + 0.38, on ? 0.22 : 0.1, z + 0.38]} m={answer && i < answer ? '#3f9a6b' : on ? 'sun' : '#ffffff'} /> })}{[0, 1, 2, 3].map(l => <Nume key={l} at={[-4.7 + l * 3.15, 0, 1.75]}>{`luna ${l + 1}`}</Nume>)}</> }]} />,
  'teren-mansarda': () => <Show scenes={[{ alt: 'O casă tăiată, cu parter și cu o mansardă sub acoperiș.', shot: { to: [0, 3, 0], dir: [0.3, 0.2, 1], w: 18, h: 11 }, house: { p: { ...PARTER, pitch: 45 }, upTo: 'finisaje', view: 'sectiune', cutAt: 0.5, extra: () => <><Nume at={[0, 1.4, 0.5]}>parter</Nume><Nume at={[0, 4.6, 0.5]} sun>mansardă</Nume></> } }]} />,
  'teren-impartire': () => <Show scenes={[{ alt: 'Bugetul ca un teanc: fundație 14%, pereți și planșee 24%, acoperiș 12%, ferestre și uși 7%, instalații 18%, finisaje și fațadă 25%. Deasupra stau 12% peste banii tăi. Împărțirea e orientativă.', shot: { to: [0, 2.8, 0], dir: [0.3, 0.24, 1], w: 11, h: 7 }, body: <Teanc /> }]} />,
  'teren-iarna': () => <Show scenes={[{ alt: 'O casă la roșu, cu acoperiș, dar fără ferestre și uși. În jur e zăpadă.', shot: { ...TOATA, to: [0, 3.3, 0], h: 15 }, house: { p: CASA, upTo: 'acoperis', extra: b => <Bloc a={[-b.outer.x - 4.21, GROUND - 0.01, -b.outer.z - 4.61]} b={[b.outer.x + 4.21, GROUND + 0.12, b.outer.z + 4.61]} m="#ffffff" /> } }]} />,
  'teren-apa': () => <Show scenes={[{ alt: 'Casa din plan are subsol. Apa din pământ începe la 1,2 metri și ajunge peste podeaua subsolului.', floor: -3.4, shot: { to: [0, 0.75, 0.4], dir: [0.36, 0.26, 1], w: 13, h: 10.4 }, body: <><Soil w={9} h={3.4} /><Cut y={0.18} /><Bloc a={[-3, -2.6, -1.4]} b={[3, 0, 2.03]} m="#ece8df" /><Bloc a={[-3, -2.6, 1.9]} b={[3, -2.42, 2.06]} m="concrete" />{[-1, 1].map(s => <Bloc key={s} a={[s * 3, -2.6, 1.9]} b={[s * 2.75, 0, 2.06]} m="concrete" />)}
    <Bloc a={[-4.5, -3.4, 2.07]} b={[4.5, -1.2, 2.12]} m={APA} o={0.5} /><Nume at={[0, -0.5, 2.2]}>subsol</Nume><Nume at={[0.6, -2.95, 2.2]} sun>apă la 1,2 m</Nume></> }]} />,
  'teren-roluri': () => <Show scenes={[
    { key: 'Forma', alt: 'Casa întreagă, cu forma și ferestrele alese de arhitect.', shot: rol, house: { upTo: 'finisaje', extra: b => <Nume at={[0, b.topY + 0.9, 0]} sun>arhitect</Nume> } },
    { key: 'Pământul', alt: 'Un foraj coboară prin straturile de pământ de sub viitoarea casă.', floor: -3.4, shot: { to: [0, -0.4, 0.4], dir: [0.42, 0.3, 1], w: 12, h: 8 }, body: <><Soil w={9} h={3.4} at={1.6} low="sand" /><Rod a={[0, -3, 2.05]} b={[0, 2.2, 2.05]} r={0.11} m="sun" />{[-1, 1].map(s => <Rod key={s} a={[s * 0.9, 0, 1.6]} b={[0, 2.2, 2.05]} r={0.05} m="steel" />)}<Rod a={[0, 0, 0.9]} b={[0, 2.2, 2.05]} r={0.05} m="steel" /><Nume at={[1.2, -2.4, 2.1]} sun>geotehnician</Nume></> },
    { key: 'Structura', alt: 'Casa la roșu: ziduri, stâlpi și planșee, fără acoperiș.', shot: rol, house: { upTo: 'plansee', hot: ['structura'], extra: b => <Nume at={[0, b.topY + 0.9, 0]} sun>inginer structurist</Nume> } },
    { key: 'Instalații', alt: 'Casa cu raze X: se văd cablurile, țevile și încălzirea.', shot: rol, house: { upTo: 'mobilier', view: 'raze', extra: b => <Nume at={[0, b.topY + 0.9, 0]} sun>ingineri de instalații</Nume> } }]} />,
  'teren-diriginte': () => <Show scenes={[
    { key: 'Înainte de beton', alt: 'O placă pregătită de turnare. Barele de armătură se văd și se pot număra.', shot: placa, body: <><Placa /><Nume at={[0, 0.9, 0]} sun>acum se poate verifica</Nume></> },
    { key: 'După beton', alt: 'Aceeași placă, turnată. Armătura nu se mai vede.', shot: placa, body: <><Placa plin /><Nume at={[0, 0.9, 0]}>armătura nu se mai vede</Nume></> }]} />,
  'teren-inclus': () => <Show scenes={[{ alt: 'Trei pioni: tu, constructorul cu cască și dirigintele. Banii pentru diriginte vin de la constructor.', shot: { to: [0, 0.95, 0], dir: [0.1, 0.26, 1], w: 9.2, h: 4.6 }, body: <><Pion x={-2.6} m="#ffffff" /><Pion x={0} m="#8b9296" casca /><Pion x={2.6} m="sun" /><Arrow a={[-2, 0.7, 0]} b={[-0.6, 0.7, 0]} r={0.05} m={INK} /><Arrow a={[0.6, 0.7, 0]} b={[2, 0.7, 0]} /><Nume at={[-2.6, 2.1, 0]}>tu</Nume><Nume at={[0, 2.25, 0]}>constructor</Nume><Nume at={[2.6, 2.1, 0]} sun>diriginte</Nume><Nume at={[1.3, -0.1, 0.6]}>îl plătește</Nume></> }]} />,
  'teren-mana-ta': () => <Show scenes={[{ alt: 'O cameră neterminată: un perete zugrăvit pe jumătate, un tablou electric și un zid interior început.', shot: { to: [0, 1.1, -0.2], dir: [0.3, 0.32, 1], w: 7, h: 4 }, body: <><Colt w={5.4} wall="plaster" floor="screed" /><Bloc a={[-2.7, 0, -1.7]} b={[-0.7, 2.6, -1.67]} m="#8fb0a6" /><Rod a={[-1, 1.75, -1.5]} b={[-0.5, 1.75, -1.5]} r={0.09} m="#8fb0a6" /><Rod a={[-0.75, 0.6, -1.3]} b={[-0.75, 1.7, -1.42]} r={0.025} m={INK} />
    <Bloc a={[0.25, 1.1, -1.7]} b={[0.95, 2, -1.55]} m="#ffffff" />{[1.3, 1.6].map(y => <Bloc key={y} a={[0.35, y, -1.56]} b={[0.85, y + 0.16, -1.52]} m={INK} />)}{[0, 1, 2, 3, 4].map(r => <Bloc key={r} a={[1.7, r * 0.24, -1.7]} b={[1.85, r * 0.24 + 0.22, 1.2 - r * 0.5]} m="brick" />)}
    <Nume at={[-1.75, 2.1, -1.5]}>zugrăveală</Nume><Nume at={[0.6, 2.3, -1.5]}>tablou electric</Nume><Nume at={[2, 1.45, -0.4]}>zid interior</Nume></> }]} />,
}
export const pics: Pics = { ...Object.fromEntries(['verificari', 'limite', 'pot', 'loturi', 'fundatie', 'oferta'].map(n => [n, (p: PicProps) => <Teren {...p} />])), ...platite }
