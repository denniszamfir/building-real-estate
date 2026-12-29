import { useState, type ReactNode } from 'react'
import { Box, Dim, Fence, Grass, Ground, Line, Pole, rect, SUN, Svg, Tag, xy } from './iso.tsx'
import type { Pics } from './macheta.tsx'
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
export const pics: Pics = Object.fromEntries(['verificari', 'limite', 'pot', 'loturi', 'fundatie', 'oferta'].map(n => [n, p => <Teren {...p} />]))
