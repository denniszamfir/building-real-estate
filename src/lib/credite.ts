/** Un singur loc pentru fotografiile din proiect: de unde sunt, cine le-a făcut, ce licență au.
    Cheia e numele fișierului din src/assets/foto. */
export interface Credit { file: string; title: string; author: string; license: string; licenseUrl: string; source: string; /** ce am schimbat față de original */ changed?: string }
/** Imagine făcută cu AI: nu are autor sau sursă, iar fișa spune asta. */
export interface Generated { file: string; ai: true }

const CC0 = { license: 'CC0', licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/' }
const TON = 'micșorată, luminozitate și culoare egalizate'
const ph = (id: string, title: string, author: string, changed = TON) => ({ file: '', title, author: `${author}, Poly Haven`, ...CC0, source: `https://polyhaven.com/a/${id}`, changed })
const acg = (id: string, changed = TON) => ({ file: '', title: id, author: 'ambientCG', ...CC0, source: `https://ambientcg.com/a/${id}`, changed })

const LIST = {
  caramida: ph('red_brick', 'Red Brick', 'Rob Tuytel'), lemn: ph('hinoki_planks', 'Hinoki Planks', 'Charlotte Baglioni'), osb: ph('oriented_strand_board', 'Oriented Strand Board', 'Dimitrios Savva'),
  'tigla-ceramica': ph('clay_roof_tiles_03', 'Clay Roof Tiles 03', 'Amal Kumar'), 'tigla-gri': ph('clay_roof_tiles_03', 'Clay Roof Tiles 03', 'Amal Kumar', 'micșorată, trecută în gri'), beton: ph('concrete_wall_008', 'Concrete Wall 008', 'Dario Barresi, Charlotte Baglioni'),
  tencuiala: ph('plastered_wall', 'Plastered Wall', 'Amal Kumar'), parchet: ph('laminate_floor_02', 'Laminate Floor 02', 'Dario Barresi, Charlotte Baglioni'), piatra: ph('rustic_stone_wall_02', 'Rustic Stone Wall 02', 'Amal Kumar'),
  pamant: ph('excavated_soil_wall', 'Excavated Soil Wall', 'Amal Kumar'), pietris: ph('gravel_floor_02', 'Gravel Floor 02', 'Jenelle van Heerden, Dimitrios Savva'), nisip: ph('dense_sand', 'Dense Sand', 'Dimitrios Savva'),
  bitum: ph('bitumen', 'Bitumen', 'Rob Tuytel'), sapa: ph('brushed_concrete', 'Brushed Concrete', 'Dario Barresi, Dimitrios Savva'),
  'tencuiala-ciment': ph('white_plaster_02', 'White Plaster 02', 'Rob Tuytel'), 'tencuiala-ipsos': acg('PaintedPlaster017'), 'tencuiala-var': ph('painted_plaster_wall', 'Painted Plaster Wall', 'Amal Kumar'), 'tencuiala-lut': ph('patterned_clay_plaster', 'Patterned Clay Plaster', 'Amal Kumar'),
  microciment: ph('plastered_wall_04', 'Plastered Wall 04', 'Rob Tuytel'), 'parchet-masiv': ph('herringbone_parquet', 'Herringbone Parquet', 'Jenelle van Heerden, Sergej Majboroda'), 'parchet-triplu': ph('wood_floor', 'Wood Floor', 'Dimitrios Savva'), furnir: ph('walnut_veneer', 'Walnut Veneer', 'Jenelle van Heerden'),
  'piatra-stivuita': ph('stacked_stone_wall', 'Stacked Stone Wall', 'Dimitrios Savva', 'luminată, trecută spre gri'), 'piatra-rustica': ph('rustic_stone_wall', 'Rustic Stone Wall', 'Dimitrios Savva', 'luminată, trecută spre gri'),
  epdm: acg('Rubber004'), fotovoltaic: acg('SolarPanel003'),
  'teava-cupru': { file: '', ai: true },
} satisfies Record<string, Credit | Generated>

export type Photo = keyof typeof LIST
export const CREDITS = Object.fromEntries(Object.entries(LIST).map(([k, c]) => [k, { ...c, file: `src/assets/foto/${k}.webp` }])) as Record<Photo, Credit | Generated>
