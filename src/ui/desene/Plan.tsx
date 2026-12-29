import { useState, type ReactNode } from 'react'
import { MODEL_HOUSE } from '../../engine/params.ts'
import { Plan2D } from '../../house/Plan2D.tsx'
import { Grass, Ground, Line, poly, rect, Svg, Tag, xy } from './iso.tsx'
import type { PicProps } from './Pic.tsx'

const INK = '#15181a', SUN = '#ffc93c', EMBER = '#ff6a24', ICE = '#a9cdea'
type P3 = [number, number, number]
const W = 10, D = 8, H = 2.7
const Quad = ({ p, fill, o }: { p: P3[]; fill: string; o?: number }) => <polygon points={poly(...p)} fill={fill} fillOpacity={o} />
const south = (a: number, b: number, z0: number, z1: number): P3[] => [[a, D, z0], [b, D, z0], [b, D, z1], [a, D, z1]]
const east = (a: number, b: number, z0: number, z1: number): P3[] => [[W, a, z0], [W, b, z0], [W, b, z1], [W, a, z1]]
/** Casa de la `z0` la `z1`; `up` o ridică. Ferestrele se taie la aceleași înălțimi. */
function House({ z0 = 0, z1 = H, up = 0, roof = true, lit }: { z0?: number; z1?: number; up?: number; roof?: boolean; lit?: 'S' | 'E' }) {
  const u = (p: P3[]) => p.map(([x, y, z]) => [x, y, z + up] as P3), cut = (a: number, b: number) => [Math.max(a, z0), Math.min(b, z1)] as const
  const open = (side: typeof south, a: number, b: number, lo: number, hi: number, fill: string) => { const [p, q] = cut(lo, hi); return q > p ? <Quad p={u(side(a, b, p, q))} fill={fill} /> : null }
  return <g><Quad p={u(south(0, W, z0, z1))} fill={lit === 'S' ? '#ffe39a' : '#fff'} /><Quad p={u(east(0, D, z0, z1))} fill={lit === 'E' ? '#ffd57a' : '#dfe3e2'} />
    {open(south, .92, 5.08, 0, 2.35, '#5d7f96')}{open(south, 6.85, 9.15, 0, 2.35, '#5d7f96')}{open(east, 5.1, 6.8, 1.05, 2.2, '#4c6d84')}
    {roof && <><Quad p={u([[W, D, H], [W, 0, H], [W, D / 2, H + 2.3]])} fill={lit === 'E' ? '#ffd57a' : '#dfe3e2'} /><Quad p={u([[-.5, D + .5, H - .28], [W + .5, D + .5, H - .28], [W + .5, D / 2, H + 2.4], [-.5, D / 2, H + 2.4]])} fill="#3b4246" /></>}</g>
}
/** Parterul rămas după tăietură, cu aceleași camere și goluri ca planul casei-model. Se desenează din spate în față. */
function Cut() {
  const h = 1.2, t = .4
  const Wall = ({ x0, z0, x1, z1, glass }: { x0: number; z0: number; x1: number; z1: number; glass?: boolean }) => <g>
    <Quad p={[[x0, z1, 0], [x1, z1, 0], [x1, z1, h], [x0, z1, h]]} fill={glass ? '#5d7f96' : '#fff'} /><Quad p={[[x1, z0, 0], [x1, z1, 0], [x1, z1, h], [x1, z0, h]]} fill={glass ? '#4c6d84' : '#dfe3e2'} />
    <polygon points={rect(x0, z0, x1 - x0, z1 - z0, h)} fill={glass ? '#9cc0d6' : INK} /></g>
  const walls: [number, number, number, number, boolean?][] = [
    [0, 0, 5.48, t], [6.52, 0, W, t], [0, t, t, 5.2], [1.7, t, 1.85, 2.9], [8.1, .95, 8.25, 3.8], [W - t, t, W, 5.1],
    [t, 3.8, 4.9, 3.95], [6.5, 3.8, W - t, 3.95], [0, 5.2, t, 6.7, true], [5.95, 3.95, 6.1, 4.5], [W - t, 5.1, W, 6.8, true], [0, 6.7, t, D - t], [5.95, 7.4, 6.1, D - t], [W - t, 6.8, W, D - t],
    [0, D - t, .92, D], [.92, D - t, 5.08, D, true], [5.08, D - t, 6.85, D], [6.85, D - t, 9.15, D, true], [9.15, D - t, W, D]]
  return <g><polygon points={rect(0, 0, W, D, .02)} fill="#d9b98c" />{walls.map(([x0, z0, x1, z1, glass], i) => <Wall key={i} {...{ x0, z0, x1, z1, glass }} />)}</g>
}

/** Același desen, pe etape: fiecare buton arată altă etapă. */
function Stages({ keys, start = 0 }: { keys: [string, ReactNode][]; start?: number }) {
  const [on, setOn] = useState(start)
  return <div className="pic pic--pick"><div className="pic__stage">{keys.map(([k, g], i) => <div key={k} className={i === on ? 'is-on' : ''} aria-hidden={i !== on}>{g}</div>)}</div>
    <div className="pic__keys" role="group" aria-label="Arată pe desen" style={{ gridTemplateColumns: `repeat(${keys.length}, 1fr)` }}>{keys.map(([k], i) => <button key={k} type="button" aria-pressed={on === i} onClick={() => setOn(i)}><i className="num">{i + 1}</i>{k}</button>)}</div></div>
}
const BOX = '-10.6 -12.4 22.4 23'
const T = ({ x, y, s, children, fill = INK, w = 500 }: { x: number; y: number; s: number; children: ReactNode; fill?: string; w?: number }) => <text x={x} y={y} textAnchor="middle" style={{ fontSize: s, fill, fontWeight: w }}>{children}</text>

/** Un plan mic: 16 × 12 unități, adică 10 × 7,5 m. Ușile au circa 90 cm. */
const Mini = () => <g fill="none" stroke={INK} strokeWidth={.64} strokeLinecap="square"><path d="M0 12V0H16V12M0 12H3M7 12H10M12.1 12H16M0 6H5M7.1 6H16M9 0V2M9 4.1V6" /><path d="M3.3 11.85H6.7M3.3 12.15H6.7" strokeWidth={.14} /><path d="M10.32 11.7V10.2A1.5 1.5 0 0 1 11.8 11.7M5.32 5.7V4.2A1.5 1.5 0 0 1 6.8 5.7" strokeWidth={.18} strokeLinecap="butt" /></g>
const Sheet = ({ children }: { children: ReactNode }) => <><rect x={3} y={1} width={34} height={26} rx={1.2} fill="#fff" stroke="rgba(21,24,26,.1)" strokeWidth={.2} />{children}</>

function Sun() {
  const at = (x: number, y: number, z: number) => { const [cx, cy] = xy(x, y, z); return { cx, cy } }, off = xy(6, 7)
  const Ball = ({ p, r = 2.3, pale }: { p: P3; r?: number; pale?: boolean }) => <g><circle {...at(...p)} r={r * 1.7} fill={SUN} opacity={.25} /><circle {...at(...p)} r={r} fill={pale ? '#ffb03a' : SUN} /></g>
  const Ray = ({ a, b }: { a: P3; b: P3 }) => <Line a={a} b={b} stroke={EMBER} strokeWidth={.3} strokeDasharray=".9 .8" />
  const scene = (side: 'S' | 'E' | 'V' | 'N') => <Svg box="-28 -17 56 47" label={{ S: 'La sud, iarna soarele stă jos, iar vara sus.', E: 'La est, soarele vine dimineața.', V: 'La vest, soarele jos vine după-amiaza.', N: 'La nord, iarna nu bate soarele.' }[side]}>
    <Ground w={22} d={22} /><Grass w={22} d={22} />
    {side === 'V' && <polygon points={rect(0, 0, 6, 22, .05)} fill={EMBER} opacity={.55} />}{side === 'N' && <polygon points={rect(0, 0, 22, 7, .05)} fill={ICE} opacity={.9} />}
    {side === 'V' && <><Ball p={[-15, 11, 3]} pale /><Ray a={[-11.6, 11, 2.6]} b={[5.6, 11, 1.4]} /></>}
    <g transform={`translate(${off[0]} ${off[1]})`}><House lit={side === 'S' || side === 'E' ? side : undefined} /></g>
    {side === 'E' && <><Ball p={[34, 11, 19]} /><Ray a={[31, 11, 16.2]} b={[16.4, 11, 2]} /></>}
    {side === 'S' && <><Ball p={[11, 22, 27]} /><Ray a={[11, 21.2, 23.6]} b={[11, 15.6, 3]} /><Ball p={[11, 38, 11]} r={1.9} pale /><Ray a={[11, 34.6, 9.6]} b={[11, 15.2, 1.4]} /><Tag x={xy(11, 22, 27)[0] + 6.4} y={xy(11, 22, 27)[1]} text="vara" k={1.15} /><Tag x={xy(11, 38, 11)[0] - .2} y={xy(11, 38, 11)[1] + 4.6} text="iarna" k={1.15} /></>}
    {([['S', 11, 24.4], ['E', 24.4, 11], ['N', 11, -2.4], ['V', -2.4, 11]] as const).map(([t, x, y]) => <Tag key={t} x={xy(x, y)[0]} y={xy(x, y)[1]} text={t} sun={t === side} k={1.15} />)}</Svg>
  return <Stages keys={[['Sud', scene('S')], ['Est', scene('E')], ['Vest', scene('V')], ['Nord', scene('N')]]} />
}

const Man = ({ x, y }: { x: number; y: number }) => <g fill={INK}><circle cx={x} cy={y - 1.6} r={.15} /><path d={`M${x - .2} ${y - .7}V${y - 1.25}a.2 .2 0 0 1 .4 0V${y - .7}l-.06 .7h-.12l-.02 -.62l-.02 .62h-.12z`} /></g>

/** Desenele lecției gratuite 2: casa-model, tăiată și măsurată. */
export function Plan({ name, value = 0, answer }: PicProps) {
  if (name === 'taietura') return <Stages start={1} keys={[
    ['Casa', <Svg box={BOX} label="Casa întreagă, cu acoperiș."><House /></Svg>],
    ['Tăietura', <Svg box={BOX} label="Casa tăiată la mijlocul ferestrelor. Partea de sus e ridicată, iar jos se văd pereții și podeaua."><Cut /><House z0={1.2} up={6.4} /></Svg>],
    ['Planul', <div className="planfig"><Plan2D params={MODEL_HOUSE} level={0} upTo="scara" /></div>]]} />
  if (name === 'masuri') return <Stages keys={[
    ['Scara', <Svg box="0 0 40 28" label="O foaie cu un plan și o riglă sub el. Planul are 20 de centimetri pe hârtie, iar casa are 10 metri."><Sheet><g transform="translate(10.4 3.2) scale(1.2)"><Mini /></g><rect x={9.4} y={19.4} width={21.2} height={2.9} rx={.6} fill="#eceeed" /><rect x={10.4} y={19.4} width={.96} height={2.9} fill={SUN} />{Array.from({ length: 21 }, (_, i) => <path key={i} d={`M${10.4 + i * .96} 19.4v${i % 5 ? .8 : 1.5}`} stroke={INK} strokeWidth={.12} />)}<T x={20} y={25.3} s={1.45}>20 cm pe foaie = 10 m în casă</T></Sheet></Svg>],
    ['Secțiunea', <Svg box="0 0 40 28" label="Casa tăiată de sus în jos: fundația, podeaua, pereții și acoperișul."><rect x={0} y={20} width={40} height={8} fill="#94694a" /><rect x={0} y={20} width={40} height={1} fill="#9aa781" /><path d="M11 19H29V9H11Z" fill="#fff" /><path d="M10 19h20v1.2H10zM10 9h1.2v10H10zM28.8 9H30v10h-1.2zM10 8.2h20V9.2H10zM9.4 20.2h2.6V25H9.4zM28 20.2h2.6V25H28zM19.6 9.2h.7V19h-.7z" fill={INK} /><path d="M8 8.6L20 2l12 6.6-.5 .9L20 3.2 8.5 9.5z" fill={INK} /><path d="M15 9.6V18.6M14.4 10.4l.6-.9 .6 .9M14.4 17.8l.6 .9 .6-.9" fill="none" stroke={EMBER} strokeWidth={.35} strokeLinecap="round" /><T x={24.55} y={14.6} s={1.35}>înălțimea</T></Svg>],
    ['Nordul', <Svg box="0 0 40 28" label="Un plan cu săgeata care arată nordul."><Sheet><g transform="translate(7 8)"><Mini /></g><circle cx={30.5} cy={10} r={4.2} fill={SUN} /><path d="M30.5 6.8l2 5.6-2-1.2-2 1.2z" fill={INK} /><T x={30.5} y={18} s={2.6}>N</T></Sheet></Svg>]]} />
  if (name === 'perete') { const m = value / 100, y = 3.5; return <div className="pic"><Svg box="-1.1 .2 9.6 4.2" label={`Un perete de ${value} de centimetri, lângă un om.`}><rect x={0} y={y - 2.6} width={m} height={2.6} fill={SUN} opacity={answer ? .5 : 1} /><rect x={0} y={y - 2.6} width={m} height={.12} fill={EMBER} />{answer && <rect x={0} y={y - 2.6} width={answer / 100} height={2.6} fill="none" stroke="#1f7a4d" strokeWidth={.09} />}<Man x={-.55} y={y} /><path d={`M-1.1 ${y}H8.5`} stroke={INK} strokeWidth={.04} />{Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${i} ${y}v.16`} stroke={INK} strokeWidth={.04} />)}<T x={4} y={y + .62} s={.36} w={400}>o liniuță = 1 m</T></Svg></div> }
  if (name === 'pereti') { const dim = (x0: number, x1: number, y: number, t: string) => <g><path d={`M${x0} ${y}H${x1}M${x0} ${y - .25}v.5M${x1} ${y - .25}v.5`} stroke={INK} strokeWidth={.07} /><rect x={5 - 2} y={y - .6} width={4} height={1.2} rx={.6} fill="#fff" /><T x={5} y={y + .32} s={.92}>{t}</T></g>
    return <div className="pic"><Svg box="-1 -2.2 12 11" label="Casa văzută de sus: 10 metri la interior, 10,80 metri la exterior."><rect x={-.4} y={-.4} width={10.8} height={8.8} fill={SUN} /><rect x={-.25} y={-.25} width={10.5} height={8.5} fill={INK} /><rect width={10} height={8} fill="#fff" /><path d="M5.9 0V4.4M0 4.4H10" stroke={INK} strokeWidth={.12} />{dim(-.4, 10.4, -1.4, '10,80 m')}{dim(0, 10, 6.2, '10,00 m')}</Svg></div> }
  if (name === 'soare') return <Sun />
  if (name === 'arc') return <div className="pic"><Svg box="-.2 -.1 4.4 2.1" label="Un perete văzut de sus, întrerupt, cu un sfert de cerc lângă el."><path d="M0 1.55H1.4M2.6 1.55H4" stroke={INK} strokeWidth={.3} /><path d="M1.4 1.4V.2A1.2 1.2 0 0 1 2.6 1.4Z" fill={SUN} fillOpacity={.45} /><path d="M1.4 1.4V.2A1.2 1.2 0 0 1 2.6 1.4" fill="none" stroke={INK} strokeWidth={.045} /></Svg></div>
  if (name === 'baie') return <div className="pic"><Svg box="-.25 -.25 2.9 2.4" label="Planul băii: arcul ușii trece peste locul din fața vasului de toaletă."><rect width={2.4} height={1.8} fill="#fff" /><path d="M1.5 1.8V1A.8 .8 0 0 0 .7 1.8Z" fill={EMBER} fillOpacity={.28} /><rect x={.8} y={.68} width={.6} height={.6} fill="none" stroke={EMBER} strokeWidth={.025} strokeDasharray=".07 .05" />
    <g fill="#eceeed" stroke={INK} strokeWidth={.022}><rect x={.9} y={.04} width={.4} height={.17} rx={.03} /><path d="M.93 .21H1.27V.42A.17 .24 0 0 1 .93 .42Z" /><rect x={.06} y={.5} width={.42} height={.55} rx={.05} /><ellipse cx={.28} cy={.78} rx={.13} ry={.18} fill="#fff" /><rect x={1.62} y={.04} width={.74} height={.74} rx={.03} /><path d="M1.62 .04l.74 .74M2.36 .04l-.74 .74" strokeWidth={.012} /></g>
    <path d="M1.5 1.8V1A.8 .8 0 0 0 .7 1.8" fill="none" stroke={INK} strokeWidth={.03} /><path d="M1.5 1.87H2.47V-.07H-.07V1.87H.7" fill="none" stroke={INK} strokeWidth={.14} /></Svg></div>
  return null
}
