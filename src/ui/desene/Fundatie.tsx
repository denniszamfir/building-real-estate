import type { ReactNode } from 'react'
import { Grass, poly, rect, Stages, Svg, T, Tag, xy } from './iso.tsx'
import type { PicProps } from './Pic.tsx'

const INK = '#15181a', SUN = '#ffc93c', EMBER = '#ff6a24', ICE = '#bfdcf0', BETON = '#aeb4b4', PAMANT = '#94694a', ARGILA = '#d3ab6c', NEGRU = '#4a372b', IARBA = '#9aa781'
const R = ({ x, y, w, h, f, o }: { x: number; y: number; w: number; h: number; f: string; o?: number }) => <rect x={x} y={y} width={w} height={h} fill={f} opacity={o} />
/** Săgeată verticală; `up` o întoarce. */
const Arrow = ({ x, y, h, up, s = .5, c = EMBER }: { x: number; y: number; h: number; up?: boolean; s?: number; c?: string }) => <path d={up ? `M${x} ${y + h}V${y}m${-s * 1.8} ${s * 1.8}l${s * 1.8} ${-s * 1.8} ${s * 1.8} ${s * 1.8}` : `M${x} ${y}v${h}m${-s * 1.8} ${-s * 1.8}l${s * 1.8} ${s * 1.8} ${s * 1.8} ${-s * 1.8}`} fill="none" stroke={c} strokeWidth={s} strokeLinecap="round" strokeLinejoin="round" />
/** Casa tăiată de sus în jos, cu pereții la x = 12 și x = 28; `y` e nivelul pământului. */
const Section = ({ y }: { y: number }) => <g><rect x={12} y={y - 9} width={16} height={9} fill="#fff" /><path d={`M11.4 ${y}V${y - 9}H12.8V${y}zM27.2 ${y}V${y - 9}H28.6V${y}zM11.4 ${y - 1}H28.6V${y}H11.4z`} fill={INK} /><path d={`M9 ${y - 8.6}L20 ${y - 14.4}l11 5.8-.5 .9L20 ${y - 13.2} 9.5 ${y - 7.7}z`} fill={INK} /></g>
const BOX = '0 0 40 30', G = 16

function Truck({ x, y, part, right }: { x: number; y: number; part: number; right: boolean }) {
  const body = <><rect x={.1} y={.3} width={5} height={2.1} rx={.25} /><path d="M5.3 2.4V.8h1a.5 .5 0 0 1 .4 .2l.5 .7v.7z" /><circle cx={1.1} cy={2.6} r={.42} /><circle cx={2.1} cy={2.6} r={.42} /><circle cx={6.2} cy={2.6} r={.42} /></>
  return <g transform={`translate(${x} ${y})`}><g fill={INK} opacity={.1}>{body}</g>{part > 0 && <svg width={7.3 * part} height={3.1} viewBox={`0 0 ${7.3 * part} 3.1`} fill={EMBER}>{body}</svg>}{right && <rect x={-.25} y={-.1} width={7.8} height={3.4} rx={.6} fill="none" stroke="#1f7a4d" strokeWidth={.18} />}</g>
}

const Shallow = ({ depth, winter }: { depth: number; winter: boolean }) => {
  const y = 10, up = winter && depth < 9 ? 1.6 : 0, f = y + depth - up
  return <><R x={0} y={y} w={40} h={20} f={PAMANT} /><R x={0} y={y} w={40} h={9} f={ICE} /><path d="M0 10V9.2q5-1.1 10-.4t10-.2 10 .1 10 .1V10z" fill="#fff" />
    {[[4, 13], [9, 16.4], [32, 12.6], [36.4, 16], [30, 17], [5.6, 17.4]].map(([x, z]) => <path key={x} d={`M${x - .9} ${z}h1.8M${x - .45} ${z - .8}l.9 1.6M${x + .45} ${z - .8}l-.9 1.6`} stroke="#5d93b8" strokeWidth={.22} strokeLinecap="round" />)}
    <R x={18} y={0} w={4} h={f - 2.4} f="#fff" /><path d={`M18 0V${f - 2.4}M22 0V${f - 2.4}`} stroke={INK} strokeWidth={.3} /><rect x={14.6} y={f - 2.4} width={10.8} height={2.4} fill={BETON} stroke={INK} strokeWidth={.3} />
    {up > 0 ? <>{[16, 20, 24].map(x => <Arrow key={x} x={x} y={f + .8} h={3.4} up />)}<path d="M20.6 0l-1 2.2 1.3 1.6-1.2 2.2 .8 1.6" fill="none" stroke={EMBER} strokeWidth={.4} strokeLinejoin="round" /></> : [16, 20, 24].map(x => <Arrow key={x} x={x} y={f + .7} h={2.6} c={INK} s={.35} />)}
    <path d="M0 19H40" stroke="#5d93b8" strokeWidth={.25} strokeDasharray="1 .8" /><T x={32.6} y={21.2} s={1.3} fill="#fff">până aici îngheață</T></>
}

const Pergola = () => <g stroke={INK} strokeLinecap="round"><path d="M13 16V7M27 16V7" strokeWidth={.9} /><path d="M10.5 7H29.5" strokeWidth={.9} />{[12.5, 15.5, 18.5, 21.5, 24.5, 27.5].map(x => <path key={x} d={`M${x} 6.2V5.2`} strokeWidth={.7} />)}</g>
const Soil = ({ top, below, at = 40, label, children }: { top: string; below?: string; at?: number; label: string; children: ReactNode }) => <Svg box={BOX} label={label}><R x={0} y={G} w={40} h={14} f={top} />{below && <R x={0} y={at} w={40} h={30 - at} f={below} />}<R x={0} y={G} w={40} h={.7} f={IARBA} />{children}</Svg>
const foot = (x: number) => <g key={x}><R x={x - .7} y={G} w={1.4} h={4} f={BETON} /><R x={x - 2.2} y={G + 4} w={4.4} h={1.6} f={BETON} /></g>

/** Desenele lecției gratuite 3: casa tăiată de sus în jos, cu pământul de sub ea. */
export function Fundatie({ name, value = 0, answer }: PicProps) {
  if (name === 'greutate') return <div className="pic"><Svg box="-.5 -.5 40 19.5" label={`${value} de tone, adică vreo ${Math.round(value / 40)} camioane pline.`}>{Array.from({ length: 20 }, (_, i) => <Truck key={i} x={(i % 5) * 7.9} y={Math.floor(i / 5) * 4} part={Math.max(0, Math.min(1, value / 40 - i))} right={!!answer && i < answer / 40} />)}<T x={19.5} y={18} s={1.5} w={400}>un camion plin are cam 40 de tone</T></Svg></div>
  if (name === 'talpa') return <Stages start={0} keys={[
    ['Fără talpă', <Svg box={BOX} label="O casă cu pereți înguști direct în pământ. Greutatea apasă pe puțin loc, iar casa se afundă."><R x={0} y={G} w={40} h={14} f={PAMANT} /><R x={0} y={G} w={40} h={.7} f={IARBA} /><Section y={G + 2.6} /><R x={11.4} y={G + 2.6} w={1.4} h={4.4} f={BETON} /><R x={27.2} y={G + 2.6} w={1.4} h={4.4} f={BETON} />{[12.1, 27.9].map(x => <Arrow key={x} x={x} y={23.7} h={4} s={.8} />)}</Svg>],
    ['Cu talpă', <Svg box={BOX} label="Aceeași casă, cu talpă lată sub pereți. Greutatea se împarte pe mai mult loc, iar casa rămâne sus."><R x={0} y={G} w={40} h={14} f={PAMANT} /><R x={0} y={G} w={40} h={.7} f={IARBA} /><Section y={G} />{[12.1, 27.9].map(foot)}{[12.1, 27.9].flatMap(x => [-1.7, 0, 1.7].map(d => <Arrow key={x + d} x={x + d} y={22.4} h={2.4} s={.35} />))}</Svg>]]} />
  if (name === 'fisura') return <div className="pic"><Svg box="4 0 32 19" label="Fața unei case, cu o crăpătură în diagonală pornită din colțul ferestrei."><R x={0} y={G} w={40} h={3} f={PAMANT} /><R x={0} y={G} w={40} h={.6} f={IARBA} /><rect x={10} y={6} width={20} height={10} fill="#fff" /><path d="M7.6 6.4L20 .6l12.4 5.8z" fill="#3b4246" /><rect x={13} y={9.4} width={3} height={6.6} fill={SUN} /><rect x={20} y={8.6} width={4.4} height={3.4} fill="#5d7f96" /><path d="M24.4 12l1 .7 .5 1 1.4 .5 .6 1.1 1.5 .6" fill="none" stroke={EMBER} strokeWidth={.4} strokeLinejoin="round" strokeLinecap="round" /></Svg></div>
  if (name === 'inghet') return <Stages keys={[
    ['Talpă prea sus', <Svg box={BOX} label="Iarna, talpa stă în pământul înghețat. Gheața o împinge în sus, iar zidul crapă."><Shallow depth={6} winter /></Svg>],
    ['Talpă sub îngheț', <Svg box={BOX} label="Talpa stă mai jos decât pământul înghețat, pe teren care nu se mișcă."><Shallow depth={12.4} winter /></Svg>]]} />
  if (name === 'fundatii') return <Stages keys={[
    ['Tălpi', <Soil top={ARGILA} label="Casa stă pe tălpi, câte una sub fiecare perete, în teren bun."><Section y={G} />{[12.1, 27.9].map(foot)}</Soil>],
    ['Radier', <Soil top={PAMANT} label="Casa stă pe o singură placă de beton, în pământ slab."><Section y={G - .4} /><R x={9.6} y={G - .4} w={20.8} h={2.4} f={BETON} /></Soil>],
    ['Piloți', <Soil top={NEGRU} below={ARGILA} at={26} label="Casa stă pe coloane care trec prin pământul slab până la stratul tare."><Section y={G - .4} /><R x={10} y={G - .4} w={20} h={1.8} f={BETON} />{[12.1, 20, 27.9].map(x => <R key={x} x={x - .7} y={G + 1.4} w={1.4} h={10.6} f={BETON} />)}</Soil>],
    ['Izolate', <Soil top={ARGILA} label="O pergolă cu câte un bloc de beton sub fiecare stâlp."><Pergola />{[13, 27].map(x => <R key={x} x={x - 1.6} y={G} w={3.2} h={3.6} f={BETON} />)}</Soil>]]} />
  if (name === 'colt') { const W = 14, D = 12, ring = (x: number, y: number, w: number, d: number) => `M${rect(x, y, w, d).split(' ').join('L')}Z`, [cx, cy] = xy(12.1, 10.1)
    return <div className="pic"><Svg box="-12 -.8 25 18.6" label="Șanțul fundației, văzut de sus. În rest e argilă galbenă, iar într-un colț e pământ negru cu moloz."><polygon points={poly([0, D, 0], [W, D, 0], [W, D, -1.6], [0, D, -1.6])} fill={PAMANT} /><polygon points={poly([W, D, 0], [W, 0, 0], [W, 0, -1.6], [W, D, -1.6])} fill="#7d583d" /><Grass w={W} d={D} /><path fillRule="evenodd" fill="#e0b04e" d={ring(1.2, 1.2, 11.6, 9.6) + ring(2.7, 2.7, 8.6, 6.6)} />
      <path fill="#2e231c" d={`M${[[8.6, 10.8], [12.8, 10.8], [12.8, 6.4], [11.3, 6.8], [11.3, 9.3], [9, 9.3]].map(([x, y]) => xy(x, y).map(v => v.toFixed(2)).join(',')).join('L')}Z`} />{[[12, 7.6], [12.3, 9.2], [11.6, 10.1], [10.2, 10], [12.2, 10.3]].map(([x, y], i) => <polygon key={i} points={rect(x, y, .5, .35)} fill={i % 2 ? '#c9674a' : '#d6d8d6'} />)}
      <Tag x={cx - .4} y={cy + 5} text="pământ moale" sun k={1.05} /><Tag x={xy(2, 6)[0]} y={xy(2, 6)[1]} text="argilă tare" k={1.05} /></Svg></div> }
  return null
}
