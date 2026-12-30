import { useEffect, useMemo, type ReactNode } from 'react'
import * as THREE from 'three'
import type { HouseLayer } from '../../content/types.ts'
import { MODEL_HOUSE } from '../../engine/params.ts'
import { phasesFor } from '../../engine/phases.ts'
import { GROUND, type Built } from '../../house/build.ts'
import { solid } from '../../house/materials.ts'
import { Plan2D } from '../../house/Plan2D.tsx'
import { Box, Dim, Fence, Grass, Ground, Line, poly, rect, Stages, Svg, T, Tag, xy } from './iso.tsx'
import { Arrow, Box as Bloc, CASA, Line as Fir, PARTER, Show, Tag as Nume, TOATA, type Pics, type V3 } from './macheta.tsx'
import type { PicProps } from './Pic.tsx'

const INK = '#15181a', SUN = '#ffc93c', EMBER = '#ff6a24', ICE = '#a9cdea'
type P3 = [number, number, number]
const W = 10, D = 8, H = 2.7
const Quad = ({ p, fill, o }: { p: P3[]; fill: string; o?: number }) => <polygon points={poly(...p)} fill={fill} fillOpacity={o} />
const south = (a: number, b: number, z0: number, z1: number): P3[] => [[a, D, z0], [b, D, z0], [b, D, z1], [a, D, z1]]
const east = (a: number, b: number, z0: number, z1: number): P3[] => [[W, a, z0], [W, b, z0], [W, b, z1], [W, a, z1]]
/** Casa-model, privită din colț, pentru desenele 2D ale lecțiilor plătite. */
const House = () => <g><Quad p={south(0, W, 0, H)} fill="#fff" /><Quad p={east(0, D, 0, H)} fill="#dfe3e2" />
  <Quad p={south(.92, 5.08, 0, 2.35)} fill="#5d7f96" /><Quad p={south(6.85, 9.15, 0, 2.35)} fill="#5d7f96" /><Quad p={east(5.1, 6.8, 1.05, 2.2)} fill="#4c6d84" />
  <Quad p={[[W, D, H], [W, 0, H], [W, D / 2, H + 2.3]]} fill="#dfe3e2" /><Quad p={[[-.5, D + .5, H - .28], [W + .5, D + .5, H - .28], [W + .5, D / 2, H + 2.4], [-.5, D / 2, H + 2.4]]} fill="#3b4246" /></g>

/** Un plan mic: 16 × 12 unități, adică 10 × 7,5 m. Ușile au circa 90 cm. */
const Mini = () => <g fill="none" stroke={INK} strokeWidth={.64} strokeLinecap="square"><path d="M0 12V0H16V12M0 12H3M7 12H10M12.1 12H16M0 6H5M7.1 6H16M9 0V2M9 4.1V6" /><path d="M3.3 11.85H6.7M3.3 12.15H6.7" strokeWidth={.14} /><path d="M10.32 11.7V10.2A1.5 1.5 0 0 1 11.8 11.7M5.32 5.7V4.2A1.5 1.5 0 0 1 6.8 5.7" strokeWidth={.18} strokeLinecap="butt" /></g>
const Sheet = ({ children }: { children: ReactNode }) => <><rect x={3} y={1} width={34} height={26} rx={1.2} fill="#fff" stroke="rgba(21,24,26,.1)" strokeWidth={.2} />{children}</>

/** Tăietura planului trece pe la mijlocul ferestrelor, la 1,55 m de podea, ca în vederea „Interior” a casei 3D. */
const TAIE = 1.55, JOS: HouseLayer[] = ['teren', 'fundatie', 'electric', 'sanitare', 'incalzire', 'ventilatie', 'mobilier']
/** Partea de sus a casei, ridicată cu `up` metri. Din fiecare corp se desenează doar ce e peste tăietură și nu ține de grădină. */
function Ridicat({ b, up }: { b: Built; up: number }) {
  const plane = useMemo(() => [new THREE.Plane(new THREE.Vector3(0, 1, 0), -(TAIE + up)), ...[-1, 1].flatMap(q => [new THREE.Plane(new THREE.Vector3(q, 0, 0), b.outer.x + 1.2), new THREE.Plane(new THREE.Vector3(0, 0, q), b.outer.z + 1.2)])], [b, up])
  const parts = useMemo(() => b.parts.filter(p => phases.includes(p.layer) && !JOS.includes(p.layer)).map(p => { const m = solid(p.mat, CASA); m.clippingPlanes = plane; m.side = THREE.DoubleSide; return { p, m } }), [b, plane])
  useEffect(() => () => parts.forEach(q => q.m.dispose()), [parts])
  return <group position={[0, up, 0]}>{parts.map(({ p, m }) => <mesh key={`${p.key}/${p.upper}`} geometry={p.geometry} material={m} castShadow={p.mat !== 'pane'} receiveShadow />)}</group>
}
const phases = phasesFor(CASA).map(p => p.layer)
/** Conturul tăieturii, pe casa întreagă. */
const Contur = ({ b }: { b: Built }) => { const x = b.outer.x + 0.12, z = b.outer.z + 0.12; return <Fir r={0.05} pts={[[-x, TAIE, -z], [x, TAIE, -z], [x, TAIE, z], [-x, TAIE, z], [-x, TAIE, -z]]} /> }

/** Soarele: un disc luminos cu un halou. */
const Astru = ({ at, r = 0.75 }: { at: V3; r?: number }) => <group position={at}><mesh><sphereGeometry args={[r, 32, 24]} /><meshBasicMaterial color="#ffc21f" toneMapped={false} /></mesh><mesh><sphereGeometry args={[r * 1.45, 32, 24]} /><meshBasicMaterial color="#ffc93c" toneMapped={false} transparent opacity={0.28} depthWrite={false} /></mesh></group>

/** Casa cu un singur nivel și soarele ei; camera se mută în fața peretelui despre care e vorba. */
function Soare() {
  const scene = (side: 'S' | 'E' | 'V' | 'N', key: string, alt: string, dir: V3, to: V3, extra: (x: number, z: number, wx: number) => ReactNode) => ({ key, alt, shot: { to, dir, w: 24, h: side === 'S' ? 18 : 15 }, house: { p: PARTER, upTo: 'finisaje' as const, extra: (b: Built) => {
    const x = b.outer.x, z = b.outer.z, o = b.plan.outer.find(q => q.side === 'sud' && q.level === 0)!.openings.at(-1)!
    return <>{extra(x, z, o.at + o.width / 2 - b.plan.width / 2)}{([['S', [0, GROUND, z + 3.6]], ['E', [x + 3.2, GROUND, 0]], ['N', [0, GROUND, -z - 3.6]], ['V', [-x - 3.2, GROUND, 0]]] as [string, V3][]).filter(([, [a, , c]]) => a * dir[0] + c * dir[2] > 0).map(([t, at]) => <Nume key={t} at={at} sun={t === side}>{t}</Nume>)}</>
  } } })
  const lit = (a: V3, b: V3) => <Bloc a={a} b={b} m={SUN} o={0.38} />
  return <Show scenes={[
    scene('S', 'Sud', 'La sud, iarna soarele stă jos și raza intră pe fereastră. Vara stă sus, iar streașina o oprește.', [1, 0.3, 0.62], [0, 4.3, 3], (x, z, wx) => <>{lit([-x, 0, z + 0.02], [x, 2.5, z + 0.05])}<Astru at={[wx, 9.9, z + 3.4]} r={0.75} /><Arrow a={[wx, 8.9, z + 3]} b={[wx, 3.1, z + 0.6]} r={0.05} /><Astru at={[wx, 4.7, z + 8.6]} r={0.75} /><Arrow a={[wx, 4.3, z + 7.6]} b={[wx, 1.3, z + 0.1]} r={0.05} /><Nume at={[wx, 11.3, z + 3.4]}>vara</Nume><Nume at={[wx, 6.1, z + 8.6]}>iarna</Nume></>),
    scene('E', 'Est', 'La est, soarele vine dimineața.', [0.75, 0.36, 1], [4.2, 2.6, 0], (x, z) => <>{lit([x + 0.02, 0, -z], [x + 0.05, 2.5, z])}<Astru at={[x + 7.6, 5, 0]} r={0.85} /><Arrow a={[x + 6.5, 4.5, 0]} b={[x + 0.1, 1.4, 0]} r={0.05} /><Nume at={[x + 7.6, 6.6, 0]}>dimineața</Nume></>),
    scene('V', 'Vest', 'La vest, soarele jos vine după-amiaza și încălzește peretele.', [-0.75, 0.36, 1], [-4.4, 2.6, 0], (x, z) => <><Bloc a={[-x - 0.05, 0, -z]} b={[-x - 0.02, 2.5, z]} m={EMBER} o={0.4} /><Astru at={[-x - 7.8, 3.2, 0]} r={0.95} /><Arrow a={[-x - 6.6, 2.9, 0]} b={[-x - 0.1, 1.4, 0]} r={0.05} /><Nume at={[-x - 7.8, 4.9, 0]}>după-amiaza</Nume></>),
    scene('N', 'Nord', 'La nord, iarna nu bate soarele: în spatele casei e umbră.', [-0.6, 0.45, -1], [0, 2, -1], (x, z) => <><Bloc a={[-x, GROUND + 0.01, -z - 4.4]} b={[x, GROUND + 0.05, -z - 0.1]} m={ICE} o={0.75} /><Bloc a={[-x, 0, -z - 0.05]} b={[x, 2.5, -z - 0.02]} m={ICE} o={0.5} /></>)]} />
}

const Man = ({ x, y }: { x: number; y: number }) => <g fill={INK}><circle cx={x} cy={y - 1.6} r={.15} /><path d={`M${x - .2} ${y - .7}V${y - 1.25}a.2 .2 0 0 1 .4 0V${y - .7}l-.06 .7h-.12l-.02 -.62l-.02 .62h-.12z`} /></g>

/** Desenele lecției gratuite 2: casa-model, tăiată și măsurată. Casa e 3D, planurile rămân foi 2D. */
function Plan({ name, value = 0, answer }: PicProps) {
  if (name === 'taietura') return <Show start={1} scenes={[
    { key: 'Casa', alt: 'Casa întreagă, cu acoperiș. O linie portocalie arată unde se taie, pe la mijlocul ferestrelor.', shot: { ...TOATA, w: 18 }, house: { upTo: 'finisaje', extra: b => <Contur b={b} /> } },
    { key: 'Tăietura', alt: 'Casa tăiată la mijlocul ferestrelor. Partea de sus e ridicată, iar jos se văd pereții și podeaua.', shot: { to: [0, 6, 0], dir: [0.6, 0.72, 1], w: 21, h: 21 }, house: { upTo: 'finisaje', view: 'interior', level: 0, extra: b => <Ridicat b={b} up={6.4} /> } },
    { key: 'Planul', alt: 'Planul parterului: pereții tăiați, ușile, ferestrele și scara, văzute de sus.', flat: <div className="planfig"><Plan2D params={MODEL_HOUSE} level={0} upTo="scara" /></div> }]} />
  if (name === 'masuri') return <Show scenes={[
    { key: 'Scara', alt: 'O foaie cu un plan și o riglă sub el. Planul are 20 de centimetri pe hârtie, iar casa are 10 metri.', flat: <Svg box="0 0 40 28" label="O foaie cu un plan și o riglă sub el. Planul are 20 de centimetri pe hârtie, iar casa are 10 metri."><Sheet><g transform="translate(10.4 3.2) scale(1.2)"><Mini /></g><rect x={9.4} y={19.4} width={21.2} height={2.9} rx={.6} fill="#eceeed" /><rect x={10.4} y={19.4} width={.96} height={2.9} fill={SUN} />{Array.from({ length: 21 }, (_, i) => <path key={i} d={`M${10.4 + i * .96} 19.4v${i % 5 ? .8 : 1.5}`} stroke={INK} strokeWidth={.12} />)}<T x={20} y={25.3} s={1.45}>20 cm pe foaie = 10 m în casă</T></Sheet></Svg> },
    { key: 'Secțiunea', alt: 'Casa tăiată de sus în jos: fundația, podeaua, pereții și acoperișul.', shot: { to: [0, 3.4, 0], dir: [0.3, 0.2, 1], w: 17, h: 13.5 }, house: { upTo: 'finisaje', view: 'sectiune', cutAt: 0.5, extra: () => <><Arrow a={[1, 1.3, 0.2]} b={[1, 0.05, 0.2]} r={0.05} /><Arrow a={[1, 1.3, 0.2]} b={[1, 2.55, 0.2]} r={0.05} /><Nume at={[1, 1.3, 0.3]} sun>înălțimea</Nume></> } },
    { key: 'Nordul', alt: 'Un plan cu săgeata care arată nordul.', flat: <Svg box="0 0 40 28" label="Un plan cu săgeata care arată nordul."><Sheet><g transform="translate(7 8)"><Mini /></g><circle cx={30.5} cy={10} r={4.2} fill={SUN} /><path d="M30.5 6.8l2 5.6-2-1.2-2 1.2z" fill={INK} /><T x={30.5} y={18} s={2.6}>N</T></Sheet></Svg> }]} />
  if (name === 'perete') { const m = value / 100, y = 3.5; return <div className="pic"><Svg box="-1.1 .2 9.6 4.2" label={`Un perete de ${value} de centimetri, lângă un om.`}><rect x={0} y={y - 2.6} width={m} height={2.6} fill={SUN} opacity={answer ? .5 : 1} /><rect x={0} y={y - 2.6} width={m} height={.12} fill={EMBER} />{answer && <rect x={0} y={y - 2.6} width={answer / 100} height={2.6} fill="none" stroke="#1f7a4d" strokeWidth={.09} />}<Man x={-.55} y={y} /><path d={`M-1.1 ${y}H8.5`} stroke={INK} strokeWidth={.04} />{Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${i} ${y}v.16`} stroke={INK} strokeWidth={.04} />)}<T x={4} y={y + .62} s={.36} w={400}>o liniuță = 1 m</T></Svg></div> }
  if (name === 'pereti') { const dim = (x0: number, x1: number, y: number, t: string) => <g><path d={`M${x0} ${y}H${x1}M${x0} ${y - .25}v.5M${x1} ${y - .25}v.5`} stroke={INK} strokeWidth={.07} /><rect x={5 - 2} y={y - .6} width={4} height={1.2} rx={.6} fill="#fff" /><T x={5} y={y + .32} s={.92}>{t}</T></g>
    return <div className="pic"><Svg box="-1 -2.2 12 11" label="Casa văzută de sus: 10 metri la interior, 10,80 metri la exterior."><rect x={-.4} y={-.4} width={10.8} height={8.8} fill={SUN} /><rect x={-.25} y={-.25} width={10.5} height={8.5} fill={INK} /><rect width={10} height={8} fill="#fff" /><path d="M5.9 0V4.4M0 4.4H10" stroke={INK} strokeWidth={.12} />{dim(-.4, 10.4, -1.4, '10,80 m')}{dim(0, 10, 6.2, '10,00 m')}</Svg></div> }
  if (name === 'soare') return <Soare />
  if (name === 'arc') return <div className="pic"><Svg box="-.2 -.1 4.4 2.1" label="Un perete văzut de sus, întrerupt, cu un sfert de cerc lângă el."><path d="M0 1.55H1.4M2.6 1.55H4" stroke={INK} strokeWidth={.3} /><path d="M1.4 1.4V.2A1.2 1.2 0 0 1 2.6 1.4Z" fill={SUN} fillOpacity={.45} /><path d="M1.4 1.4V.2A1.2 1.2 0 0 1 2.6 1.4" fill="none" stroke={INK} strokeWidth={.045} /></Svg></div>
  if (name === 'baie') return <div className="pic"><Svg box="-.25 -.25 2.9 2.4" label="Planul băii: arcul ușii trece peste locul din fața vasului de toaletă."><rect width={2.4} height={1.8} fill="#fff" /><path d="M1.5 1.8V1A.8 .8 0 0 0 .7 1.8Z" fill={EMBER} fillOpacity={.28} /><rect x={.8} y={.68} width={.6} height={.6} fill="none" stroke={EMBER} strokeWidth={.025} strokeDasharray=".07 .05" />
    <g fill="#eceeed" stroke={INK} strokeWidth={.022}><rect x={.9} y={.04} width={.4} height={.17} rx={.03} /><path d="M.93 .21H1.27V.42A.17 .24 0 0 1 .93 .42Z" /><rect x={.06} y={.5} width={.42} height={.55} rx={.05} /><ellipse cx={.28} cy={.78} rx={.13} ry={.18} fill="#fff" /><rect x={1.62} y={.04} width={.74} height={.74} rx={.03} /><path d="M1.62 .04l.74 .74M2.36 .04l-.74 .74" strokeWidth={.012} /></g>
    <path d="M1.5 1.8V1A.8 .8 0 0 0 .7 1.8" fill="none" stroke={INK} strokeWidth={.03} /><path d="M1.5 1.87H2.47V-.07H-.07V1.87H.7" fill="none" stroke={INK} strokeWidth={.14} /></Svg></div>
  return null
}
/* Desenele lecțiilor plătite. Planurile sunt văzute de sus, în metri, dacă nu scrie altfel. */
const GOOD = '#1f7a4d', PALE = '#eceeed', NIGHT = '#c9d8e6'
type Kids = { children: ReactNode }
const One = ({ box, label, children }: { box: string; label: string } & Kids) => <div className="pic"><Svg box={box} label={label}>{children}</Svg></div>
/** Text scris pe plan. */
const L = ({ x, y, s = .5, c = INK, w = 500, at = 'middle', children }: { x: number; y: number; s?: number; c?: string; w?: number; at?: 'start' | 'middle' | 'end' } & Kids) => <text x={x} y={y} style={{ fontSize: s, fill: c, fontWeight: w, textAnchor: at }}>{children}</text>
/** Cotă pe orizontală sau pe verticală, cu textul lângă linie. */
function Cota({ a, b, at, t, v, s = .5, c = INK, side = -1 }: { a: number; b: number; at: number; t: string; v?: boolean; s?: number; c?: string; side?: 1 | -1 }) {
  const k = s * .45, m = (a + b) / 2, off = side < 0 ? -s * .4 : s * 1.1
  return <g><path d={v ? `M${at} ${a}V${b}M${at - k} ${a}h${2 * k}M${at - k} ${b}h${2 * k}` : `M${a} ${at}H${b}M${a} ${at - k}v${2 * k}M${b} ${at - k}v${2 * k}`} fill="none" stroke={c} strokeWidth={s * .09} />
    {v ? <g transform={`translate(${at + off} ${m}) rotate(-90)`}><L x={0} y={0} s={s} c={c}>{t}</L></g> : <L x={m} y={at + off} s={s} c={c}>{t}</L>}</g>
}
/** Casa de 10,80 × 8,80 m, simplificată, cu colțul din stânga sus în 0,0. */
const Casa = () => <g><rect width={10.8} height={8.8} fill={SUN} /><rect x={.15} y={.15} width={10.5} height={8.5} fill={INK} /><rect x={.4} y={.4} width={10} height={8} fill="#fff" />
  <path d="M.4 4.3H4.9M7 4.3H10.4M6.4 4.3V4.9M6.4 7.6V8.4M2.2 .4V3M8.5 .4V4.3" stroke={INK} strokeWidth={.14} fill="none" />
  <path d="M1.4 8.6H5.4M7.2 8.6H9.6M.2 5.6V7.2M10.6 5.6V7.2" stroke="#fff" strokeWidth={.5} /><path d="M1.4 8.6H5.4M7.2 8.6H9.6M.2 5.6V7.2M10.6 5.6V7.2" stroke="#2f7fc4" strokeWidth={.12} /></g>
/** Un om văzut de sus. */
const Sus = ({ x, y, turn = 0 }: { x: number; y: number; turn?: number }) => <g transform={`translate(${x} ${y}) rotate(${turn})`}><ellipse rx={.25} ry={.13} fill={EMBER} /><circle r={.1} fill={INK} /></g>
const Paper = ({ w = 42, h = 29.7, x = 0, y = 0 }: { w?: number; h?: number; x?: number; y?: number }) => <rect x={x} y={y} width={w} height={h} rx={.3} fill="#fff" stroke="rgba(21,24,26,.16)" strokeWidth={.15} />

/** Aceeași foaie A3, în centimetri, cu casa la patru scări. */
function Scari() {
  const sheet = (d: number, t: string) => { const k = 100 / d; return <Svg box="-1 -1 44 31.7" label={`O foaie A3 cu casa la scara 1:${d}. ${t}`}><Paper />
    {d === 20 ? <g><path d="M4 29.7V4H42V29.7Z" fill={SUN} /><path d="M4.75 29.7V4.75H42V29.7Z" fill={INK} /><path d="M6 29.7V6H42V29.7Z" fill="#fff" /><path d="M14 3.6h8v2.8h-8z" fill="#fff" /><path d="M14 4h8M14 6h8M14 4v2M22 4v2" stroke={INK} strokeWidth={.12} /><path d="M14 5h8" stroke="#2f7fc4" strokeWidth={.3} />{Array.from({ length: 5 }, (_, i) => <path key={i} d={`M4.75 ${10 + i * 4}h1.25`} stroke="#fff" strokeWidth={.12} />)}
      <L x={8} y={14.4} s={1.6} at="start">25 cm de zidărie</L><path d="M7.7 13.9L5.5 13" stroke={INK} strokeWidth={.12} /><L x={8} y={19.4} s={1.6} at="start">15 cm de izolație</L><path d="M7.7 18.9L4.4 18" stroke={INK} strokeWidth={.12} /></g>
      : <g transform={`translate(${21 - 5.4 * k} ${13.6 - 4.4 * k}) scale(${k})`}>{d === 500 && <><rect x={-24} y={-19} width={58} height={44} fill="#dfe6d2" stroke={EMBER} strokeWidth={.7} strokeDasharray="2 1.4" /><rect x={-24} y={27} width={58} height={7} fill={PALE} /></>}<Casa /></g>}
    <L x={40.5} y={28.3} s={1.7} at="end">1 m = {({ 500: '2 mm', 100: '1 cm', 50: '2 cm', 20: '5 cm' } as Record<number, string>)[d]}</L></Svg> }
  return <Stages start={2} keys={[['1:500', sheet(500, 'Se vede casa pe lot.')], ['1:100', sheet(100, 'Se văd camerele.')], ['1:50', sheet(50, 'Se văd ușile și grosimea pereților.')], ['1:20', sheet(20, 'Se vede doar un colț, cu straturile peretelui.')]]} />
}

function Bule() {
  const B: Record<string, [number, number, number, string, 'zi' | 'noapte' | 'filtru']> = {
    intrare: [7, 21.5, 3, 'Intrare', 'zi'], camara: [6.6, 12.6, 2.8, 'Cămară', 'zi'], bucatarie: [12.2, 5.8, 3.9, 'Bucătărie', 'zi'], living: [19.8, 14.2, 5.4, 'Living', 'zi'], baita: [15, 23.6, 2.7, 'Baie mică', 'zi'],
    hol: [28.2, 14.6, 1.9, 'Hol', 'filtru'], dormitoare: [34.6, 8.4, 4.4, 'Dormitoare', 'noapte'], baie: [34.4, 20.4, 3.1, 'Baie mare', 'noapte'] }
  const thick = [['intrare', 'camara'], ['camara', 'bucatarie'], ['bucatarie', 'living'], ['living', 'hol'], ['hol', 'dormitoare'], ['hol', 'baie']], thin = [['intrare', 'living'], ['intrare', 'baita'], ['living', 'baita']]
  const link = (l: string[][], w: number, c = INK) => l.map(([a, b]) => <path key={a + b} d={`M${B[a][0]} ${B[a][1]}L${B[b][0]} ${B[b][1]}`} stroke={c} strokeWidth={w} strokeLinecap="round" />)
  const scene = (m: 0 | 1 | 2, label: string) => <Svg box="0 0 40.4 28.4" label={label}>
    {m === 1 && <><rect x={2} y={1} width={24} height={26.4} rx={5} fill={SUN} opacity={.28} /><rect x={29.6} y={1} width={10} height={26.4} rx={5} fill={NIGHT} opacity={.7} /><L x={22.4} y={3.7} s={1.35}>zi</L><L x={34.6} y={3.1} s={1.35}>noapte</L></>}
    {link(thin, .16)}{link(thick, .75)}{m === 2 && link(thick.slice(0, 2), 1.1, EMBER)}
    {Object.entries(B).map(([k, [x, y, r, t, z]]) => <g key={k}><circle cx={x} cy={y} r={r} fill={m === 1 ? (z === 'zi' ? SUN : z === 'noapte' ? NIGHT : '#fff') : m === 2 && ['intrare', 'camara', 'bucatarie'].includes(k) ? '#ffd9c2' : '#fff'} stroke={m === 2 && ['intrare', 'camara', 'bucatarie'].includes(k) ? EMBER : INK} strokeWidth={.18} /><L x={x} y={y + .4} s={k === 'baita' || k === 'baie' ? 1.05 : 1.2}>{t}</L></g>)}
    {m === 2 && <><path d="M.4 26.6L4.2 23.9" stroke={EMBER} strokeWidth={1.1} strokeLinecap="round" /><L x={5.2} y={27.4} s={1.2} at="start">de la mașină</L></>}</Svg>
  return <Stages keys={[['Bulele', scene(0, 'Camerele ca bule, unite cu linii groase și subțiri.')], ['Zi și noapte', scene(1, 'Zona de zi și zona de noapte, despărțite de un hol mic.')], ['Cumpărăturile', scene(2, 'Drumul cumpărăturilor: intrare, cămară, bucătărie. Nu trece prin living.')]]} />
}

/** Camerele programului, fiecare cu suprafața ei la aceeași scară: 104 mp în total. */
function Program() {
  const R: [string, number, number, number, number, string][] = []
  const row = (y: number, h: number, x: number, list: [string, number, string][]) => { for (const [t, a, c] of list) { R.push([t, a, x, y, h, c]); x += a / h } }
  row(0, 35 / 13, 0, [['Bucătărie', 11, SUN], ['Baie', 6, NIGHT], ['Baie', 4, NIGHT], ['Hol', 9, PALE], ['Tehnic', 5, PALE]])
  const y = 35 / 13, h = 69 / 13; row(y, h, 0, [['Living și masă', 32, SUN], ['Dormitor mare', 15, NIGHT]]); row(y, h / 2, 47 / h, [['Dormitor', 11, NIGHT]]); row(y + h / 2, h / 2, 47 / h, [['Dormitor', 11, NIGHT]])
  return <One box="-.2 -.2 13.4 8.4" label="Camerele programului, desenate după suprafață. Livingul e cel mai mare, băile și spațiul tehnic cele mai mici.">{R.map(([t, a, x, y, h, c], i) => { const w = a / h, s = Math.min(.46, w * 1.5 / t.length); return <g key={i}><rect x={x + .05} y={y + .05} width={w - .1} height={h - .1} rx={.18} fill={c} /><L x={x + w / 2} y={y + h / 2 + .05} s={Math.min(.95, w * .42)} w={300}>{a}</L><L x={x + w / 2} y={y + h / 2 + .65} s={s}>{t}</L></g> })}</One>
}

/** Trei planuri de 110 mp utili, cu holul galben. */
function Forme() {
  const wall = { fill: '#fff', stroke: INK, strokeWidth: .4 }, thin = { fill: 'none', stroke: INK, strokeWidth: .16 }
  return <One box="-.6 -.6 45 18.4" label="Trei planuri de aceeași suprafață: unul cu multe camere mici, unul compact și unul în formă de L, cu hol lung.">
    <g><rect width={12.4} height={8.9} {...wall} /><rect x={.2} y={3.8} width={12} height={1.35} fill={SUN} /><path d="M0 3.8H12.4M0 5.15H12.4M3.1 0V3.8M6.2 0V3.8M9.3 0V3.8M4.2 5.15V8.9M8.4 5.15V8.9" {...thin} /></g>
    <g transform="translate(16)"><rect width={11} height={10} {...wall} /><rect x={4.6} y={3.4} width={6.2} height={1.45} fill={SUN} /><path d="M4.6 0V4.85M4.6 3.4H11M4.6 4.85H11M6.7 0V3.4M8.8 0V3.4M6.6 4.85V10" {...thin} /><path d="M4.9 .5h1.5v1h-1.5zM7 .5h1.5v1H7z" fill={ICE} /></g>
    <g transform="translate(30.6)"><path d="M0 0H5V7.6H13V13.6H0Z" {...wall} /><path d="M3.5 .2H4.8V7.8H12.8V9.1H3.5Z" fill={SUN} /><path d="M3.5 0V13.6M3.5 9.1H13M0 4.5H3.5M0 9.1H3.5M8 9.1V13.6" {...thin} /></g>
    {([['multe camere', 6.2], ['compact', 21.5], ['în L', 37.1]] as const).map(([t, x]) => <L key={t} x={x} y={16.8} s={2.1}>{t}</L>)}<rect x={.6} y={10.8} width={1.9} height={1.9} rx={.4} fill={SUN} /><L x={3.2} y={12.5} s={2.1} at="start">holul</L></One>
}

/** O scară din patru trepte. O unitate are 10 cm. */
function Treapta() {
  const scene = (h: number, l: number, label: string) => { const n = 4, w = 9, x = (i: number) => (n - 1 - i) * l; return <Svg box="-12 -9.4 29 21.5" label={label}>
    {Array.from({ length: n }, (_, k) => n - 1 - k).map(i => <Box key={i} x={x(i)} y={0} w={l} d={w} h={(i + 1) * h} top={i === 1 ? SUN : '#fff'} left="#c9cdcc" right={i === 1 ? '#f98a2b' : '#e4e7e6'} />)}
    <Dim a={[x(1), w, 2 * h]} b={[x(1) + l, w, 2 * h]} text={`l ${l * 10}`} off={2.4} /><Dim a={[x(0) + l, 0, 0]} b={[x(0) + l, 0, h]} text={`h ${h * 10}`} off={-2.5} />
    <Tag x={-5} y={10.4} text={`2h + l = ${Math.round(20 * h + 10 * l)} cm`} k={1.1} /></Svg> }
  return <Stages keys={[['Comodă', scene(1.7, 2.9, 'Trepte de 17 cm înălțime și 29 cm adâncime. Suma e 63.')], ['Abruptă', scene(2, 2.4, 'Trepte de 20 cm înălțime și 24 cm adâncime. Suma e 64, dar urci greu.')], ['Pas prea lung', scene(1.8, 3.2, 'Trepte de 18 cm înălțime și 32 cm adâncime. Suma e 68.')]]} />
}

/** Patru verificări, pe bucăți de plan. */
function Verificari() {
  const wall = (d: string) => <path d={d} stroke={INK} strokeWidth={.25} fill="none" strokeLinecap="square" />
  return <Stages keys={[
    ['Holul', <Svg box="0 0 6 4.4" label="Un hol de 1,20 metri. Doi oameni trec unul pe lângă altul."><rect x={-.12} y={1.5} width={6.24} height={1.2} fill="#fff" />{wall('M0 1.37H6M0 2.83H6')}<Sus x={2.1} y={1.82} turn={90} /><Sus x={2.9} y={2.38} turn={90} /><path d="M2.4 1.82h.6M2.9 1.72l.12 .1l-.12 .1M2.6 2.38h-.6M2.1 2.28l-.12 .1l.12 .1" stroke={EMBER} strokeWidth={.03} fill="none" /><Cota a={1.5} b={2.7} at={4.6} t="1,20 m" v s={.26} /></Svg>],
    ['Trecerile', <Svg box="0 0 6 4.4" label="Între pat și dulap rămân 80 până la 90 de centimetri."><rect x={.4} y={.4} width={5.2} height={3.6} fill="#fff" />{wall('M.4 .4H5.6V4H.4Z')}<g fill={PALE} stroke={INK} strokeWidth={.03}><rect x={.55} y={1.2} width={2.05} height={1.6} rx={.08} /><rect x={.65} y={1.32} width={.45} height={.6} rx={.08} fill="#fff" /><rect x={.65} y={2.08} width={.45} height={.6} rx={.08} fill="#fff" /><rect x={3.48} y={.9} width={.6} height={2.2} /></g><rect x={2.6} y={1} width={.88} height={2} fill={SUN} opacity={.55} /><Sus x={3.04} y={2.2} /><Cota a={2.6} b={3.48} at={3.4} t="80-90 cm" s={.24} side={1} /></Svg>],
    ['Lumina', <Svg box="0 0 6 4.4" label="O cameră cu pardoseala împărțită în pătrate. Fereastra are 15-20 la sută din pardoseală."><rect x={1} y={.4} width={4} height={3.2} fill="#fff" /><rect x={1} y={2.96} width={4} height={.64} fill={SUN} opacity={.75} /><path d={Array.from({ length: 4 }, (_, i) => `M1 ${1.04 + i * .64}H5M${1.8 + i * .8} .4V3.6`).join('')} stroke="rgba(21,24,26,.14)" strokeWidth={.02} />{wall('M1.6 3.6H1V.4H5V3.6H4.4')}<path d="M1.72 3.52H4.28M1.72 3.68H4.28" stroke="#2f7fc4" strokeWidth={.05} /><L x={3} y={1.86} s={.3}>pardoseala</L><L x={3} y={3.37} s={.26}>fereastra: 15-20%</L></Svg>],
    ['Ușile', <Svg box="0 0 6 4.4" label="Lângă ușă rămâne liber un pătrat cu latura de un metru."><rect x={.6} y={.4} width={4.8} height={3} fill="#fff" />{wall('M2.4 3.4H.6V.4H5.4V3.4H3.5')}<rect x={2.45} y={2.28} width={1} height={1} fill={SUN} opacity={.55} /><path d="M2.5 3.28V2.38A.9 .9 0 0 1 3.4 3.28" fill="none" stroke={INK} strokeWidth={.035} /><Cota a={2.45} b={3.45} at={2.06} t="1 m" s={.26} /><Cota a={2.28} b={3.28} at={3.72} t="1 m" v s={.26} side={1} /></Svg>]]} />
}

function Programe() {
  const at = (z: number, d: [number, number][]) => poly(...d.map(([x, y]) => [x, y, z] as P3))
  const Folie = ({ z, children }: { z: number } & Kids) => <g><polygon points={rect(-1, -1, 12, 10, z)} fill="#fff" fillOpacity={.82} stroke="rgba(21,24,26,.2)" strokeWidth={.08} />{children}</g>
  const P = ({ z, d, c = INK, w = .2 }: { z: number; d: [number, number][]; c?: string; w?: number }) => <polyline points={at(z, d)} fill="none" stroke={c} strokeWidth={w} strokeLinejoin="round" strokeLinecap="round" />
  return <Stages keys={[
    ['AutoCAD', <Svg box="-15 -14.6 30 26" label="Trei folii transparente suprapuse: pereții, ușile și cotele.">
      <Folie z={0}><P z={0} w={.42} d={[[0, 0], [10, 0], [10, 8], [0, 8], [0, 0]]} /><P z={0} w={.28} d={[[0, 4], [10, 4]]} /><P z={0} w={.28} d={[[6, 4], [6, 8]]} /></Folie>
      <Folie z={5}>{([[2, 4], [7.4, 4], [4, 8]] as const).map(([x, y]) => <P key={x} z={5} c={EMBER} w={.26} d={[[x, y], [x, y - 1.6], ...[15, 30, 45, 60, 75, 90].map(a => [x + 1.6 * Math.sin(a * Math.PI / 180), y - 1.6 * Math.cos(a * Math.PI / 180)] as [number, number])]} />)}</Folie>
      <Folie z={10}><P z={10} c="#2f7fc4" d={[[0, 7.6], [10, 7.6]]} /><P z={10} c="#2f7fc4" d={[[0, 7], [0, 8.2]]} /><P z={10} c="#2f7fc4" d={[[6, 7], [6, 8.2]]} /><P z={10} c="#2f7fc4" d={[[10, 7], [10, 8.2]]} /></Folie>
      {([['pereți', 0], ['uși', 5], ['cote', 10]] as const).map(([t, z]) => <Tag key={t} x={xy(11, 2, z)[0] + 1.6} y={xy(11, 2, z)[1]} text={t} />)}</Svg>],
    ['SketchUp', <Svg box="-15 -14.6 30 26" label="Un dreptunghi tras în sus devine perete."><polygon points={rect(-1, -1, 12, 10)} fill="#fff" /><polygon points={rect(1, 5.6, 8.4, 1.6)} fill={SUN} stroke={INK} strokeWidth={.12} /><Box x={1} y={1} w={8.4} d={1.6} h={6.4} top={SUN} left="#fff" right="#dfe3e2" line={INK} />
      <Line a={[5.2, 1.8, 6.8]} b={[5.2, 1.8, 10.4]} stroke={EMBER} strokeWidth={.5} /><path d={`M${xy(5.2, 1.8, 10.4)[0] - 1} ${xy(5.2, 1.8, 10.4)[1] + 1.1}l1 -1.3l1 1.3`} fill="none" stroke={EMBER} strokeWidth={.5} strokeLinecap="round" strokeLinejoin="round" /><Tag x={xy(5.2, 1.8, 12)[0]} y={xy(5.2, 1.8, 12)[1] - .4} text="tragi în sus" /><Tag x={xy(5.2, 7.4)[0] - 1.6} y={xy(5.2, 7.4)[1] + 1.8} text="o față" /></Svg>],
    ['Revit', <Svg box="-15 -14.6 30 26" label="Un perete care își știe straturile: tencuială, cărămidă și izolație.">{([[0, 1, '#f3f1ec', '#dedad2', '#cfcac0'], [1, 3.4, '#d9835a', '#c96f45', '#b35f38'], [4.4, 2.2, '#ffd766', '#ffc93c', '#e9b02c'], [6.6, .7, '#fff', '#f1f3f2', '#dfe3e2']] as const).map(([y, d, top, left, right], i) => <Box key={i} x={0} y={y} w={9} d={d} h={9 - i * 2} top={top} left={left} right={right} />)}
      <Tag x={xy(2.4, 2.7, 9)[0] - 3.2} y={xy(2.4, 2.7, 9)[1] - 2.6} text="cărămidă, 25 cm" /><Tag x={xy(9, 5.5, 2.4)[0] + 4.4} y={xy(9, 5.5, 2.4)[1]} text="izolație, 15 cm" /><Tag x={xy(0, 7.3, 0)[0] - 1} y={xy(0, 7.3, 0)[1] + 2.4} text="înălțime 2,70 m" /></Svg>]]} />
}

const Stake = ({ x, y }: { x: number; y: number }) => <Line a={[x, y]} b={[x, y, 1.5]} stroke="#7a4a2a" strokeWidth={.34} />
const PLATITE: Pics = {
  'proiect-casa-si-foaia': () => { const off = xy(1, 3); return <One box="-11 -9 29 27.5" label="Casa are 10,80 metri lungime, iar foaia de lângă ea are 42 de centimetri."><g transform={`translate(${off[0]} ${off[1]})`}><House /></g><Dim a={[1, 12.4]} b={[11, 12.4]} text="10,80 m" off={2.4} k={1.6} />
    <polygon points={rect(15.4, 2.4, 7.4, 5.2, .05)} fill="#fff" stroke="rgba(21,24,26,.2)" strokeWidth={.1} /><Line a={[17, 5.6, .5]} b={[20.4, 3.9, .5]} stroke={SUN} strokeWidth={.5} /><Dim a={[15.4, 8.8]} b={[22.8, 8.8]} text="42 cm" off={2.4} k={1.6} /></One> },
  'proiect-scari': () => <Scari />,
  'proiect-pe-foaie': ({ value = 0, answer }) => <One box="-1 -1 63 38" label={`O foaie de 42 de centimetri. Casa ocupă ${value} centimetri pe ea.`}><Paper /><g transform={`scale(${value / 10.8})`} opacity={value > 42 ? .45 : 1}><Casa /></g>{answer && <rect width={answer} height={answer * 8.8 / 10.8} fill="none" stroke={GOOD} strokeWidth={.5} />}
    <rect y={31} width={61} height={2.6} fill={PALE} /><path d={Array.from({ length: 62 }, (_, i) => `M${i} 31v${i % 10 ? i % 5 ? .7 : 1.1 : 1.8}`).join('')} stroke={INK} strokeWidth={.1} /><rect y={30.4} width={value} height={.6} fill={EMBER} /><L x={0} y={36.3} s={2.1} at="start">foaia: A3, 42 × 29,7 cm</L></One>,
  'proiect-ce-foaie': () => <One box="-1 -3.4 76 45.6" label="La aceeași scară: casa de 21,6 pe 17,6 centimetri cu loc pentru măsuri, o foaie A4 și o foaie A3.">
    <rect y={0} width={24.6} height={20.6} fill="none" stroke={EMBER} strokeWidth={.25} strokeDasharray="1 .7" /><g transform="translate(3 0) scale(2)"><Casa /></g><L x={13.8} y={-1} s={2.9}>21,6 cm</L>
    <g transform="translate(30 0)"><Paper /><L x={21} y={18} s={9} w={300}>A3</L></g><g transform="translate(0 24)"><Paper w={29.7} h={21} /><L x={14.8} y={13.6} s={9} w={300}>A4</L></g></One>,
  'proiect-gol-usa': ({ value = 0, answer }) => { const g = value / 100, x = (2.4 - g) / 2; return <One box="-.1 -.25 2.6 1.75" label={`Un perete văzut de sus, cu un gol de ${value} de centimetri și o foaie de ușă de 80.`}><path d={`M0 .95H${x}V1.2H0ZM${2.4 - x} .95H2.4V1.2H${2.4 - x}Z`} fill={INK} /><path d="M.8 .95V.15A.8 .8 0 0 1 1.6 .95Z" fill={SUN} fillOpacity={.4} /><path d="M.8 .15A.8 .8 0 0 1 1.6 .95" fill="none" stroke={INK} strokeWidth={.012} /><rect x={.8} y={.15} width={.045} height={.8} fill={EMBER} />
    <g transform="translate(.7 .55) rotate(-90)"><L x={0} y={0} s={.1}>foaia, 80 cm</L></g>{g > 0 && <Cota a={x} b={2.4 - x} at={1.34} t="golul" s={.1} side={1} />}{answer && <path d={`M${1.2 - answer / 200} .88V1.27M${1.2 + answer / 200} .88V1.27`} stroke={GOOD} strokeWidth={.022} />}</One> },
  'proiect-sir': ({ answer }) => { let x = 0; return <One box="-.4 -.3 11 5.4" label="Un șir de trei cote: 3,20, 2,60 și 4,40. Sub el, totalul scris: 10,00 metri.">{[3.2, 2.6, 4.4].map((w, i) => { const a = x; x += w; return <g key={i}><rect x={a + .04} y={0} width={w - .08} height={1.9} rx={.14} fill="#fff" /><Cota a={a} b={a + w} at={2.7} t={['3,20', '2,60', '4,40'][i]} s={.5} /></g> })}<Cota a={0} b={10.2} at={4} t={answer ? 'scrie 10,00, dar suma e 10,20' : '10,00'} s={.5} c={answer ? GOOD : INK} /></One> },
  'proiect-trasare': () => { const S = (a: [number, number], b: [number, number]) => <Line a={[...a, 1.2]} b={[...b, 1.2]} stroke={EMBER} strokeWidth={.2} />; return <One box="-20 -4 40 31" label="Un teren cu țăruși și sfoară, care arată locul viitorilor pereți."><Ground w={20} d={18} /><Grass w={20} d={18} />
    {([[3, 3], [17, 3], [11, 3]] as const).map(([x, y]) => <Stake key={x} {...{ x, y }} />)}{S([3, 3], [17, 3])}{S([3, 3], [3, 15])}{S([3, 9], [17, 9])}{S([11, 3], [11, 15])}{([[3, 9], [17, 9]] as const).map(([x, y]) => <Stake key={x} {...{ x, y }} />)}{S([17, 3], [17, 15])}{S([3, 15], [17, 15])}{([[3, 15], [11, 15], [17, 15]] as const).map(([x, y]) => <Stake key={x} {...{ x, y }} />)}
    <Tag x={xy(7, 15)[0] - 1} y={xy(7, 15)[1] - 3} text="?" sun k={1.2} /><Tag x={xy(14, 15)[0]} y={xy(14, 15)[1] - 3} text="?" sun k={1.2} /></One> },
  'proiect-lot': () => <One box="-24 -9 48 43" label="Un teren gol, îngrădit, cu strada în față. Casa încă nu există."><Ground w={24} d={24} /><Grass w={24} d={24} /><polygon points={rect(0, 19, 24, 5, .04)} fill="#7d8488" /><Line a={[1, 21.5, .06]} b={[23, 21.5, .06]} stroke="#fff" strokeWidth={.24} strokeDasharray="1.6 1.2" /><g transform={`translate(${xy(4, 3)[0]} ${xy(4, 3)[1]})`}><Fence w={16} d={13} /></g><Tag x={xy(12, 9.5)[0]} y={xy(12, 9.5)[1]} text="ce pui aici?" sun k={2.1} /><Tag x={xy(12, 21.5)[0]} y={xy(12, 21.5)[1]} text="strada" k={1.8} /></One>,
  'proiect-bule': () => <Bule />,
  'proiect-program': () => <Program />,
  'proiect-util': ({ value = 0, answer }) => { const w = 11.4, h = 104 / 11.4, k = Math.sqrt(value / 104), a = answer ? Math.sqrt(answer / 104) : 0, R = (q: number) => ({ x: 8 - w * q / 2, y: 6.3 - h * q / 2, width: w * q, height: h * q }); return <One box="0 0 16 12.6" label={`În interior 104 metri pătrați utili. Cu pereți, casa are ${value}.`}><rect {...R(k)} fill={SUN} /><rect {...R(1)} fill="#fff" stroke={INK} strokeWidth={.06} />{!!answer && <rect {...R(a)} fill="none" stroke={GOOD} strokeWidth={.2} />}<L x={8} y={6.6} s={1.9} w={300}>104 mp</L><L x={8} y={7.7} s={.62}>pe care calci</L></One> },
  'proiect-forme': () => <Forme />,
  'proiect-treapta': () => <Treapta />,
  'proiect-inaltimi': ({ value = 0, answer }) => { const y = 5.5, n = Math.round(value), d = Array.from({ length: n }, (_, i) => `V${(y - (i + 1) * .17).toFixed(2)}H${(.3 + (i + 1) * .29).toFixed(2)}`).join(''); return <One box="-1 0 10.4 6.2" label={`O scară cu ${n} înălțimi de treaptă, văzută dintr-o parte.`}><path d={`M.3 ${y}${d}V${y}Z`} fill={SUN} /><path d={`M.3 ${y}${d}`} fill="none" stroke={INK} strokeWidth={.035} /><path d={`M-1 ${y}H9.4`} stroke={INK} strokeWidth={.06} /><Man x={-.35} y={y} /><L x={.3} y={y + .5} s={.36} at="start">o treaptă are 17 cm</L>{answer && <><rect x={.3 + .29 * answer} y={y - 2.89} width={9.2 - .29 * answer} height={.22} fill={GOOD} /><Cota a={y - 2.89} b={y} at={8.4} t="289 cm" v s={.36} c={GOOD} /></>}</One> },
  'proiect-scara-loc': () => <One box="-.6 -1.1 6.4 3.4" label="Scara dreaptă are nevoie de 4,64 metri, dar între pereți sunt doar 3,40."><rect width={3.4} height={1} fill="#fff" /><rect x={3.4} width={1.24} height={1} fill={EMBER} opacity={.35} /><path d={Array.from({ length: 17 }, (_, i) => `M${i * .29} 0V1`).join('') + 'M0 0H4.64M0 1H4.64'} stroke={INK} strokeWidth={.02} fill="none" /><path d="M.15 .5H4.4M4.28 .4l.14 .1l-.14 .1" stroke={EMBER} strokeWidth={.035} fill="none" /><path d="M-.12 -.3V1.3M3.52 -.3V0M3.52 1V1.3" stroke={INK} strokeWidth={.24} /><path d="M3.4 0V1" stroke={EMBER} strokeWidth={.05} /><Cota a={0} b={4.64} at={-.5} t="scara cere 4,64 m" s={.21} /><Cota a={0} b={3.4} at={1.65} t="ai loc 3,40 m" s={.21} side={1} /></One>,
  'proiect-buget': () => <One box="-14 -6 30 24" label="Casa de 127 de metri pătrați. Banii acoperă 115, iar ultimii 12 sunt desenați punctat."><polygon points={rect(-1.4, -1.4, 15.6, 12.8)} fill="#9aa781" /><Box x={0} y={0} w={11.5} d={10} h={3.4} top="#fff" left="#f1f3f2" right="#dfe3e2" /><Box x={11.5} y={0} w={1.2} d={10} h={3.4} top="#ff9a63" left="#ff8a4d" right={EMBER} o={.75} /><Tag x={xy(5.7, 5, 3.4)[0]} y={xy(5.7, 5, 3.4)[1]} text="ai bani: 115 mp" k={1.1} /><Tag x={xy(12.7, 5, 1.7)[0] + 1.6} y={xy(12.7, 5, 1.7)[1]} text="12 mp în plus" sun /></One>,
  'proiect-nemobilat': () => <One box="-1.9 -1.9 13 11" label="Planul unei case, cu pereți, goluri și cote, dar fără mobilă."><Casa /><Cota a={0} b={10.8} at={-.7} t="10,80" s={.95} /><Cota a={0} b={8.8} at={-.7} t="8,80" v s={.95} /></One>,
  'proiect-verificari': () => <Verificari />,
  'proiect-fata-wc': ({ value = 0, answer }) => { const v = value / 100; return <One box="-.35 -.45 3 2.1" label={`Vasul de toaletă iese 65 de centimetri din perete. În fața lui sunt ${value} de centimetri.`}><path d="M0 0H2.6V1.2H0Z" fill="#fff" /><path d="M2.6 -.06H-.06V1.26H2.6" fill="none" stroke={INK} strokeWidth={.12} /><rect x={.65} y={.3} width={v} height={.6} fill={SUN} /><g fill={PALE} stroke={INK} strokeWidth={.02}><rect x={.02} y={.38} width={.18} height={.44} rx={.03} /><path d="M.2 .42H.42A.23 .18 0 0 1 .42 .78H.2Z" /></g><Cota a={0} b={.65} at={-.2} t="65 cm" s={.13} /><path d="M.65 .15V1.05" stroke={INK} strokeWidth={.01} strokeDasharray=".04 .03" />
    {answer ? <><path d="M1.86 -.06V1.26" stroke={GOOD} strokeWidth={.12} /><Cota a={0} b={1.8} at={1.42} t="1,80 m" s={.13} c={GOOD} side={1} /></> : null}</One> },
  'proiect-programe': () => <Programe />,
  'proiect-model': () => { const [x, y] = xy(6, 6, 5); return <One box="-21 -16 42 46" label="Modelul casei plutește deasupra pământului. Lipsesc fundația, calculul și actele."><Ground w={20} d={20} /><Grass w={20} d={20} /><polygon points={rect(6, 6, 10, 8, .05)} fill="#6d4c36" opacity={.55} /><polygon points={rect(6, 6, 10, 8, .06)} fill="none" stroke={EMBER} strokeWidth={.3} strokeDasharray="1 .8" />{([[6, 14], [16, 14], [16, 6]] as const).map(([a, b]) => <Line key={`${a}-${b}`} a={[a, b, .1]} b={[a, b, 5]} stroke={EMBER} strokeWidth={.18} strokeDasharray=".7 .6" />)}<g transform={`translate(${x} ${y})`}><House /></g>
    <Tag x={-10.5} y={13} text="fundația?" sun k={1.9} /><Tag x={10.5} y={13} text="calculul?" sun k={1.9} /><Tag x={0} y={23.4} text="actele?" sun k={1.9} /></One> },
}
export const pics: Pics = { ...Object.fromEntries(['taietura', 'masuri', 'perete', 'pereti', 'soare', 'arc', 'baie'].map(n => [n, (p: PicProps) => <Plan {...p} />])), ...PLATITE }
