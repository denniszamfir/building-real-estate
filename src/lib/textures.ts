import type { Texture } from '../content/types.ts'
import { mulberry } from '../engine/params.ts'
import type { Photo } from './credite.ts'

type Ctx = CanvasRenderingContext2D
const S = 512

/** Câți metri reali acoperă o plăcuță de textură. */
export const TILE_M: Record<Texture, number> = {
  brick: 1.4, hollowbrick: 1.5, bca: 2.4, concrete: 2.71, reinforced: 1.2, wood: 1.89, clt: 1.2, osb: 2.51, eps: 1, xps: 1.2, mineralwool: 1,
  pur: 1, cellulose: 1, plaster: 2, gypsum: 2.4, tile: 1.2, rooftile: 2.6, soil: 2, gravel: 2, sand: 1.8, membrane: 3, metal: 2.4,
  copper: 1, glass: 2, pvc: 1, air: 1, screed: 2.5, parquet: 1.7, paint: 2, stone: 1.5, water: 2, textile: 0.6,
}

const speckle = (c: Ctx, r: () => number, n: number, cols: string[], a: number, b: number, alpha = 1) => {
  c.globalAlpha = alpha
  for (let i = 0; i < n; i++) {
    c.fillStyle = cols[Math.floor(r() * cols.length)]
    const x = r() * S, y = r() * S, s = a + r() * (b - a)
    for (const dx of [0, -S, S]) for (const dy of [0, -S, S]) if (x + dx > -b && x + dx < S + b && y + dy > -b && y + dy < S + b) { c.beginPath(); c.arc(x + dx, y + dy, s, 0, 7); c.fill() }
  }
  c.globalAlpha = 1
}
const fill = (c: Ctx, col: string) => { c.fillStyle = col; c.fillRect(0, 0, S, S) }
const shade = (hex: string, k: number) => {
  const n = parseInt(hex.slice(1), 16), f = (v: number) => Math.max(0, Math.min(255, Math.round(v * (1 + k))))
  return `rgb(${f(n >> 16)},${f((n >> 8) & 255)},${f(n & 255)})`
}
const bond = (c: Ctx, r: () => number, rows: number, cols: number, joint: number, mortar: string, faces: string[], v: number, inner?: (x: number, y: number, w: number, h: number) => void) => {
  fill(c, mortar)
  const h = S / rows, w = S / cols
  for (let j = 0; j < rows; j++) {
    const ks = Array.from({ length: cols }, () => [faces[Math.floor(r() * faces.length)], (r() - 0.5) * v] as const)
    for (let i = -1; i <= cols; i++) {
      const [f, k] = ks[(i + cols) % cols], x = i * w + (j % 2 ? w / 2 : 0) + joint / 2, y = j * h + joint / 2
      c.fillStyle = shade(f, k); c.fillRect(x, y, w - joint, h - joint); inner?.(x, y, w - joint, h - joint)
    }
  }
}
const planks = (c: Ctx, r: () => number, n: number, cols: string[], gap: string, staggered: boolean) => {
  const h = S / n
  for (let j = 0; j < n; j++) {
    const off = staggered ? Math.floor(r() * S) : 0
    for (const [a, b] of staggered ? [[off, off + S * 0.55], [off + S * 0.55, off + S]] : [[0, S]]) {
      const col = shade(cols[Math.floor(r() * cols.length)], (r() - 0.5) * 0.14)
      for (const d of [0, -S]) {
        c.fillStyle = col; c.fillRect(a + d, j * h, b - a, h)
        c.strokeStyle = 'rgba(70,40,15,.16)'; c.lineWidth = 1
        const seed = r() * 9
        for (let l = 1; l < 7; l++) { c.beginPath(); for (let x = a + d; x <= b + d; x += 16) { const y = j * h + (l / 7) * h + Math.sin(((x - d) / S) * Math.PI * 2 + seed + l) * 2.4; x === a + d ? c.moveTo(x, y) : c.lineTo(x, y) } c.stroke() }
        if (staggered) { c.fillStyle = gap; c.fillRect(b + d - 1.5, j * h, 2, h) }
      }
    }
    c.fillStyle = gap; c.fillRect(0, j * h, S, 2)
  }
}
const fibres = (c: Ctx, r: () => number, n: number, cols: string[], len: number, alpha: number, flat = 0) => {
  c.globalAlpha = alpha
  for (let i = 0; i < n; i++) {
    const x = r() * S, y = r() * S, a = flat ? (r() - 0.5) * flat : r() * 7, l = len * (0.5 + r())
    c.strokeStyle = cols[Math.floor(r() * cols.length)]; c.lineWidth = 0.8 + r()
    for (const dx of [0, -S, S]) for (const dy of [0, -S, S]) { c.beginPath(); c.moveTo(x + dx, y + dy); c.quadraticCurveTo(x + dx + Math.cos(a) * l * 0.5 + 6 * r(), y + dy + Math.sin(a) * l * 0.5 - 6 * r(), x + dx + Math.cos(a) * l, y + dy + Math.sin(a) * l); c.stroke() }
  }
  c.globalAlpha = 1
}

const DRAW: Record<Texture, (c: Ctx, r: () => number) => void> = {
  brick: (c, r) => { bond(c, r, 14, 4, 6, '#cfc7ba', ['#a9563c', '#b4634a', '#9c4a35', '#bb7055'], 0.2); speckle(c, r, 900, ['#5d2a1d', '#e0a58c'], 0.5, 1.6, 0.25) },
  hollowbrick: (c, r) => bond(c, r, 6, 4, 5, '#c9c1b4', ['#c46f4c', '#cb7a56', '#bd6644'], 0.1, (x, y, w, h) => { c.fillStyle = 'rgba(90,35,15,.2)'; for (let i = 1; i < 10; i++) c.fillRect(x + (w * i) / 10, y, 2, h) }),
  bca: (c, r) => { bond(c, r, 10, 4, 3, '#b9bbb8', ['#e6e7e3', '#e1e2de', '#eaebe7'], 0.03); speckle(c, r, 1600, ['#c3c5c0', '#f7f8f5'], 0.6, 2, 0.6) },
  concrete: (c, r) => { fill(c, '#b9bab7'); speckle(c, r, 60, ['#aeb0ad', '#c4c5c2'], 30, 80, 0.12); speckle(c, r, 1400, ['#8f918e', '#d6d7d4'], 0.5, 1.8, 0.4) },
  reinforced: (c, r) => { fill(c, '#a9aba8'); speckle(c, r, 220, ['#8b8d8a', '#c3c4c0', '#9a8f80'], 4, 13, 0.55); for (const x of [128, 384]) for (const y of [96, 416]) { c.fillStyle = '#4a3a30'; c.beginPath(); c.arc(x, y, 17, 0, 7); c.fill(); c.strokeStyle = '#8a5a3c'; c.lineWidth = 4; c.stroke() } },
  wood: (c, r) => planks(c, r, 5, ['#d2b48f', '#c8a880', '#dac09f'], 'rgba(70,40,15,.45)', false),
  clt: (c, r) => { planks(c, r, 5, ['#dcc3a0', '#d2b68f'], 'rgba(90,60,30,.5)', false); for (const j of [1, 3]) { c.fillStyle = 'rgba(150,105,60,.4)'; c.fillRect(0, (j * S) / 5, S, S / 5) } },
  osb: (c, r) => { fill(c, '#cda566'); for (let i = 0; i < 620; i++) { c.save(); c.translate(r() * S, r() * S); c.rotate(r() * 7); c.fillStyle = ['#b98b4b', '#dcbb80', '#a97a3d', '#e6cb95', '#c69a58'][Math.floor(r() * 5)]; c.globalAlpha = 0.75; c.fillRect(-26, -6, 30 + r() * 34, 5 + r() * 11); c.restore() } },
  eps: (c, r) => { fill(c, '#dfe3e6'); speckle(c, r, 2600, ['#f8fafb', '#eef1f3', '#d2d8dc'], 6, 10, 0.75) },
  xps: (c, r) => { fill(c, '#f2b98a'); c.fillStyle = 'rgba(190,110,60,.22)'; for (let i = 0; i < 8; i++) c.fillRect(0, (i * S) / 8, S, 3); speckle(c, r, 700, ['#fbd6b6', '#e39f6b'], 0.6, 1.6, 0.5) },
  mineralwool: (c, r) => { fill(c, '#a99a6d'); fibres(c, r, 900, ['#c9bb8b', '#82744c', '#d8cda4', '#958657'], 60, 0.55, 1.1) },
  pur: (c, r) => { fill(c, '#e8cf86'); speckle(c, r, 420, ['#f3e0a6', '#d8bb6a', '#efd890'], 10, 34, 0.5) },
  cellulose: (c, r) => { fill(c, '#a8a7a1'); speckle(c, r, 2200, ['#c9c8c2', '#85847e', '#dcdbd5', '#6f7480'], 2, 6, 0.6) },
  plaster: (c, r) => { fill(c, '#eceae5'); speckle(c, r, 3200, ['#dcd9d2', '#f8f7f4'], 0.6, 2, 0.55) },
  gypsum: (c, r) => { fill(c, '#e9e9e6'); speckle(c, r, 500, ['#dcdcd8', '#f4f4f2'], 1, 3, 0.4); c.fillStyle = '#d3d3cf'; c.fillRect(S / 2 - 2, 0, 4, S) },
  tile: (c, r) => bond2(c, r, '#c2beb6', ['#dedbd4', '#d8d5cd', '#e3e0da']),
  rooftile: (c, r) => { fill(c, '#5b5d5f'); const n = 6, h = S / 5, w = S / n; for (let j = 0; j < 5; j++) for (let i = 0; i < n; i++) { const g = c.createLinearGradient(i * w, 0, (i + 1) * w, 0), k = (r() - 0.5) * 0.1; g.addColorStop(0, shade('#4b4e51', k)); g.addColorStop(0.35, shade('#7a7e82', k)); g.addColorStop(1, shade('#3c3f42', k)); c.fillStyle = g; c.fillRect(i * w, j * h, w, h); c.fillStyle = 'rgba(0,0,0,.42)'; c.fillRect(i * w, j * h, w, 7) } },
  soil: (c, r) => { fill(c, '#7a6350'); speckle(c, r, 500, ['#64503f', '#8d7560', '#6d5745'], 4, 20, 0.35); speckle(c, r, 260, ['#b3a08c', '#4a3a2d'], 1, 5, 0.7) },
  gravel: (c, r) => { fill(c, '#7f7c76'); speckle(c, r, 900, ['#a9a59d', '#8e8a83', '#c1bdb4', '#6b6862', '#b5a896'], 7, 17, 1) },
  sand: (c, r) => { fill(c, '#d9c08f'); speckle(c, r, 4200, ['#c6ab77', '#ead6ac', '#b69a68'], 0.6, 1.8, 0.6) },
  membrane: (c, r) => { fill(c, '#2f3236'); speckle(c, r, 3600, ['#4a4e53', '#22252a', '#5c6066'], 0.6, 1.8, 0.7); c.fillStyle = 'rgba(0,0,0,.35)'; c.fillRect(0, S / 2, S, 5) },
  metal: (c) => { const g = c.createLinearGradient(0, 0, S, 0); for (let i = 0; i <= 4; i++) { g.addColorStop(i / 4, '#6f767c'); if (i < 4) { g.addColorStop(i / 4 + 0.02, '#a3abb1'); g.addColorStop(i / 4 + 0.05, '#5a6167'); g.addColorStop(i / 4 + 0.08, '#727a80') } } c.fillStyle = g; c.fillRect(0, 0, S, S) },
  copper: (c, r) => { const g = c.createLinearGradient(0, 0, 0, S); g.addColorStop(0, '#9c5a35'); g.addColorStop(0.35, '#eaa777'); g.addColorStop(0.55, '#c97c4d'); g.addColorStop(1, '#8a4d2c'); c.fillStyle = g; c.fillRect(0, 0, S, S); fibres(c, r, 80, ['#ffd1ab'], 200, 0.2, 0.01) },
  glass: (c) => { const g = c.createLinearGradient(0, 0, S, S); g.addColorStop(0, '#cfe3ea'); g.addColorStop(0.5, '#a9c9d6'); g.addColorStop(1, '#dbeaf0'); c.fillStyle = g; c.fillRect(0, 0, S, S); c.fillStyle = 'rgba(255,255,255,.35)'; c.beginPath(); c.moveTo(120, 0); c.lineTo(230, 0); c.lineTo(0, 230 + 60); c.lineTo(0, 150); c.fill() },
  pvc: (c) => { fill(c, '#f3f4f4'); c.strokeStyle = '#cfd3d5'; c.lineWidth = 5; for (const [x, y, w, h] of [[40, 40, 432, 432], [40, 180, 432, 130], [180, 40, 130, 432]]) c.strokeRect(x, y, w, h) },
  air: (c) => { fill(c, '#e6edf0'); c.fillStyle = '#c4d0d6'; for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { c.beginPath(); c.arc(i * 64 + 32, j * 64 + 32, 3, 0, 7); c.fill() } },
  screed: (c, r) => { fill(c, '#c3c0b9'); speckle(c, r, 3000, ['#a9a69f', '#d6d3cc'], 0.6, 2.2, 0.5) },
  parquet: (c, r) => planks(c, r, 9, ['#cfb38f', '#c4a57e', '#d8bf9e', '#bd9f7a'], 'rgba(60,35,15,.4)', true),
  paint: (c, r) => { fill(c, '#f3f2ee'); fibres(c, r, 260, ['#e6e4de', '#ffffff'], 120, 0.35, 0.3) },
  stone: (c, r) => { fill(c, '#9a958c'); bond(c, r, 6, 3, 9, '#7b766e', ['#b3ada3', '#a49e94', '#c0bab0', '#989288'], 0.18); speckle(c, r, 900, ['#7d776e', '#d2cdc4'], 0.8, 3, 0.35) },
  water: (c, r) => { fill(c, '#8fc0da'); fibres(c, r, 160, ['#d8eef8', '#6ea9c8'], 160, 0.5, 0.2) },
  textile: (c) => { fill(c, '#d5cfc5'); c.fillStyle = 'rgba(110,100,85,.16)'; for (let i = 0; i < 64; i++) { if (i % 2) { c.fillRect(i * 8, 0, 4, S); c.fillRect(0, i * 8, S, 4) } } },
}
function bond2(c: Ctx, r: () => number, joint: string, faces: string[]) {
  fill(c, joint)
  for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) { c.fillStyle = shade(faces[Math.floor(r() * faces.length)], (r() - 0.5) * 0.03); c.fillRect(i * 256 + 2, j * 256 + 2, 252, 252) }
  speckle(c, r, 1400, ['#c9c5bc', '#f0eee9'], 0.5, 2, 0.4)
}

const canvases = new Map<Texture, HTMLCanvasElement>()
export function textureCanvas(name: Texture): HTMLCanvasElement {
  let cv = canvases.get(name)
  if (!cv) {
    cv = document.createElement('canvas'); cv.width = cv.height = S
    DRAW[name](cv.getContext('2d')!, mulberry(name.length * 97 + name.charCodeAt(0)))
    canvases.set(name, cv)
  }
  return cv
}

const FILES = import.meta.glob<string>('../assets/foto/*.webp', { eager: true, query: '?url', import: 'default' })
export const photoUrl = (p: Photo) => FILES[`../assets/foto/${p}.webp`]
/** Texturile care au fotografie. Desenul rămâne până se încarcă poza și pentru celelalte. */
export const PHOTO: Partial<Record<Texture, Photo>> = {
  brick: 'caramida', wood: 'lemn', osb: 'osb', rooftile: 'tigla-gri', concrete: 'beton', plaster: 'tencuiala', parquet: 'parchet', stone: 'piatra', soil: 'pamant', gravel: 'pietris', sand: 'nisip', membrane: 'bitum', screed: 'sapa',
}
const images = new Map<Photo, Promise<HTMLImageElement>>()
export function photoImage(p: Photo): Promise<HTMLImageElement> {
  let i = images.get(p)
  if (!i) { const im = new Image(); im.src = photoUrl(p); i = im.decode().then(() => im); images.set(p, i) }
  return i
}
const urls = new Map<Texture, string>()
/** Folosit ca background CSS în secțiuni și în mostrele de material. */
export function textureUrl(name: Texture): string {
  let u = urls.get(name); const p = PHOTO[name]
  if (!u) { u = `url(${p ? photoUrl(p) : textureCanvas(name).toDataURL('image/jpeg', 0.86)})`; urls.set(name, u) }
  return u
}
