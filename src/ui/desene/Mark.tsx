import { ArrowLineDown, ArrowLineUp, ArrowsOutLineHorizontal, ArrowsVertical, Bank, Bathtub, Bed, Buildings, Calculator, CalendarBlank, CaretDoubleDown, CloudRain, Columns, Compass, CookingPot, Couch, Desk, Door, Drop, DropHalf, Eraser, FileText, Files, Flame, FrameCorners, Garage, Gauge, GridNine, HardHat, Hash, House, HouseLine, Key, Lamp, Lightbulb, Lightning, LineSegment, MagnifyingGlass, MapPinArea, Megaphone, Mountains, Package, PaintBrush, PencilRuler, Pipe, Plug, Polygon, Power, Rows, Ruler, Screwdriver, Scroll, SealCheck, ShieldCheck, Shovel, Shower, Snowflake, SprayBottle, Stack, Stamp, Sun, SunHorizon, Swatches, ToggleRight, Toilet, Truck, Umbrella, Wall, WashingMachine, Waves, Wind, Wrench, type Icon } from '@phosphor-icons/react'

/** Iconițele rândurilor din lecții, după numele scris în conținut. */
export const ICONS: Record<string, Icon> = {
  act: FileText, anunt: Megaphone, apus: SunHorizon, avize: Files, banca: Bank, camara: Package, casa: House, cheie: Key, etaj: Buildings, gata: SealCheck, inaltime: ArrowsVertical, limita: Polygon,
  living: Couch, loc: MapPinArea, materiale: Swatches, nord: Compass, pat: Bed, proiect: PencilRuler, armatura: Hash, beton: Truck, lupa: MagnifyingGlass, moale: Waves, pergola: Umbrella, straturi: Stack, tare: Wall, rigla: Ruler, santier: HardHat, sapa: Shovel, stampila: Stamp, teren: Mountains, usa: Door,
  stalp: Columns, centura: FrameCorners, rost: ArrowsOutLineHorizontal, apa: Drop, caramizi: GridNine, grinda: LineSegment, folie: Scroll, randuri: Rows, dolie: CaretDoubleDown, tigla: HouseLine, vant: Wind, bec: Lightbulb, sus: ArrowLineUp, jos: ArrowLineDown, tabla: Wrench, soare: Sun, baie: Bathtub, condens: Snowflake, ploaie: CloudRain, teava: Pipe, surub: Screwdriver, spuma: SprayBottle, pensula: PaintBrush, nivel: Ruler,
  retea: Lightning, contor: Gauge, general: Power, scut: ShieldCheck, siguranta: ToggleRight, priza: Plug, masina: WashingMachine, plita: CookingPot, dus: Shower, wc: Toilet,
  foc: Flame, calendar: CalendarBlank, calcul: Calculator, birou: Desk, garaj: Garage, slefuire: Eraser, amorsa: DropHalf, veioza: Lamp,
}
export const SYMS = ['sim-usa', 'sim-fereastra', 'sim-trecere', 'sim-scara']
export function Mark({ name, size = 22 }: { name: string; size?: number }) { const C = ICONS[name]; return C ? <C size={size} weight="light" /> : null }

/** Semnele de pe plan, desenate ca pe planșă. */
export function Sym({ name }: { name: string }) {
  const wall = <path d="M0 28H18M42 28H60" stroke="#15181a" strokeWidth={6} />
  return <svg viewBox="0 0 60 34" className="sym" aria-hidden>{name === 'sim-scara' ? <g stroke="#15181a" strokeWidth={1} fill="none"><path d="M6 6H54V28H6Z" />{[12, 18, 24, 30, 36, 42, 48].map(x => <path key={x} d={`M${x} 6V28`} />)}<path d="M9 17H50M46 13.5l4 3.5-4 3.5" stroke="#ff6a24" strokeWidth={1.6} /></g>
    : <>{wall}{name === 'sim-usa' && <path d="M18 25V2A24 23 0 0 1 42 25" fill="#ffc93c" fillOpacity={.4} stroke="#15181a" strokeWidth={1} />}{name === 'sim-fereastra' && <path d="M18 25.6H42M18 28H42M18 30.4H42" stroke="#15181a" strokeWidth={.9} />}</>}</svg>
}
