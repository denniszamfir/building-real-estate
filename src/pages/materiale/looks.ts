import type { Texture } from '../../content/types.ts'
import { mulberry } from '../../engine/params.ts'
import { TILE_M, textureCanvas } from '../../lib/textures.ts'

/** Mostrele din bibliotecă. Texturile comune sunt pentru secțiuni; aici, trei țevi diferite
    trebuie să arate a trei țevi diferite, deci materialele care împart o textură au desenul lor. */
type Ctx = CanvasRenderingContext2D
type Draw = (c: Ctx, r: () => number) => void
interface Look { draw?: Draw; base?: Texture; filter?: string; /** metri reali pe plăcuță: apare rigla */ m?: number; /** desen care nu se repetă */ cover?: boolean }
const S = 640
const pick = <T,>(r: () => number, a: T[]) => a[Math.floor(r() * a.length)]
const sh = (hex: string, k: number) => { const n = parseInt(hex.slice(1), 16), f = (v: number) => Math.max(0, Math.min(255, Math.round(k > 0 ? v + (255 - v) * k : v * (1 + k)))); return `rgb(${f(n >> 16)},${f((n >> 8) & 255)},${f(n & 255)})` }
const fill = (c: Ctx, col: string) => { c.fillStyle = col; c.fillRect(0, 0, S, S) }
const wrap = (f: (dx: number, dy: number) => void, x: number, y: number, p: number) => { for (const dx of [0, -S, S]) for (const dy of [0, -S, S]) if (x + dx > -p && x + dx < S + p && y + dy > -p && y + dy < S + p) f(x + dx, y + dy) }
const specks = (c: Ctx, r: () => number, n: number, cols: string[], a: number, b: number, alpha = 1) => {
  c.globalAlpha = alpha
  for (let i = 0; i < n; i++) { const s = a + r() * (b - a); c.fillStyle = pick(r, cols); wrap((x, y) => { c.beginPath(); c.arc(x, y, s, 0, 7); c.fill() }, r() * S, r() * S, b) }
  c.globalAlpha = 1
}
const clouds = (c: Ctx, r: () => number, n: number, cols: string[], size: number, alpha: number) => {
  for (let i = 0; i < n; i++) { const s = size * (0.5 + r()), col = pick(r, cols); wrap((x, y) => { const g = c.createRadialGradient(x, y, 0, x, y, s); g.addColorStop(0, col); g.addColorStop(1, col + '00'); c.globalAlpha = alpha; c.fillStyle = g; c.fillRect(x - s, y - s, s * 2, s * 2) }, r() * S, r() * S, s) }
  c.globalAlpha = 1
}
const strokes = (c: Ctx, r: () => number, n: number, cols: string[], len: number, alpha: number, flat: number, w = 1.4) => {
  c.globalAlpha = alpha
  for (let i = 0; i < n; i++) { const a = (r() - 0.5) * flat, l = len * (0.5 + r()), b = (r() - 0.5) * 18; c.strokeStyle = pick(r, cols); c.lineWidth = w * (0.5 + r()); wrap((x, y) => { c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + Math.cos(a) * l / 2, y + Math.sin(a) * l / 2 + b, x + Math.cos(a) * l, y + Math.sin(a) * l); c.stroke() }, r() * S, r() * S, len * 1.6) }
  c.globalAlpha = 1
}
/** Un cilindru văzut din lateral. */
const rod = (c: Ctx, x: number, y: number, w: number, h: number, col: string, vert = false, gloss = 0.5) => {
  const g = vert ? c.createLinearGradient(x, 0, x + w, 0) : c.createLinearGradient(0, y, 0, y + h)
  g.addColorStop(0, sh(col, -0.5)); g.addColorStop(0.16, sh(col, -0.14)); g.addColorStop(0.34, sh(col, gloss)); g.addColorStop(0.52, sh(col, 0.04)); g.addColorStop(0.84, sh(col, -0.28)); g.addColorStop(1, sh(col, -0.62))
  c.fillStyle = g; c.fillRect(x, y, w, h)
}
const pipes = (cols: string[], vert = true, gloss = 0.5, extra?: (c: Ctx, i: number, p: number) => void): Draw => c => { const p = S / cols.length; cols.forEach((col, i) => { vert ? rod(c, i * p, 0, p, S, col, true, gloss) : rod(c, 0, i * p, S, p, col, false, gloss); extra?.(c, i, p) }) }
const round = (c: Ctx, x: number, y: number, w: number, h: number, rad: number, col: string | CanvasGradient) => { c.fillStyle = col; c.beginPath(); c.roundRect(x, y, w, h, rad); c.fill() }
const grain = (c: Ctx, r: () => number, x: number, y: number, w: number, h: number, col: string, n = 7) => {
  c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.strokeStyle = col; c.lineWidth = 1.1
  const k = r() * 9, a = 2 + r() * 5
  for (let l = 0; l <= n; l++) { c.globalAlpha = 0.25 + r() * 0.5; c.beginPath(); for (let i = -20; i <= w + 20; i += 14) { const yy = y + (l / n) * h + Math.sin(i / 70 + k + l * 0.35) * a; i < 0 ? c.moveTo(x + i, yy) : c.lineTo(x + i, yy) } c.stroke() }
  c.restore()
}
const boards = (rows: number, cols: string[], line: string, cut = 0.5): Draw => (c, r) => {
  const h = S / rows
  for (let j = 0; j < rows; j++) {
    const off = cut ? Math.floor(((j * 0.37) % 1) * S) : 0, parts = cut ? [[off, S * cut], [off + S * cut, S * (1 - cut)]] : [[0, S]]
    for (const [x, w] of parts) { const col = sh(pick(r, cols), (r() - 0.5) * 0.14), s = Math.floor(r() * 1e6); for (const d of [0, -S]) { c.fillStyle = col; c.fillRect(x + d, j * h, w, h); grain(c, mulberry(s), x + d, j * h, w, h, line); c.fillStyle = 'rgba(30,18,8,.5)'; if (cut) c.fillRect(x + d, j * h, 2, h) } }
    c.fillStyle = 'rgba(30,18,8,.5)'; c.fillRect(0, j * h, S, 2); c.fillStyle = 'rgba(255,255,255,.14)'; c.fillRect(0, j * h + 2, S, 1.5)
  }
}
const chevron: Draw = (c, r) => {
  const w = 160, h = 64, cols = Array.from({ length: 40 }, () => sh(pick(r, ['#b98f62', '#c49a6c', '#ad8256', '#cda67a']), (r() - 0.5) * 0.16))
  for (let k = 0; k < 4; k++) for (let j = -4; j < 14; j++) {
    const up = k % 2 ? 1 : -1, x = k * w, y = j * h
    c.save(); c.beginPath(); c.moveTo(x, y); c.lineTo(x + w, y + up * w * 0.6); c.lineTo(x + w, y + h + up * w * 0.6); c.lineTo(x, y + h); c.closePath(); c.fillStyle = cols[k * 10 + ((j + 10) % 10)]; c.fill(); c.clip()
    c.strokeStyle = 'rgba(70,40,15,.22)'; c.lineWidth = 1.2; for (let l = 1; l < 6; l++) { c.beginPath(); c.moveTo(x, y + (l * h) / 6 + 3); c.lineTo(x + w, y + (l * h) / 6 + up * w * 0.6 - 2); c.stroke() }
    c.restore(); c.strokeStyle = 'rgba(45,25,8,.55)'; c.lineWidth = 2; c.beginPath(); c.moveTo(x, y); c.lineTo(x + w, y + up * w * 0.6); c.moveTo(x, 0); c.lineTo(x, S); c.stroke()
  }
}
const roof = (col: string, gloss: number, n = 5, rows = 4): Draw => (c, r) => {
  const w = S / n, h = S / rows
  for (let j = 0; j < rows; j++) for (let i = 0; i < n; i++) {
    const k = (r() - 0.5) * 0.12, g = c.createLinearGradient(i * w, 0, (i + 1) * w, 0)
    g.addColorStop(0, sh(col, -0.5)); g.addColorStop(0.2, sh(col, -0.12 + k)); g.addColorStop(0.42, sh(col, gloss)); g.addColorStop(0.7, sh(col, -0.08 + k)); g.addColorStop(1, sh(col, -0.42))
    c.fillStyle = g; c.fillRect(i * w, j * h, w, h)
    const s = c.createLinearGradient(0, j * h, 0, j * h + 34); s.addColorStop(0, 'rgba(0,0,0,.6)'); s.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = s; c.fillRect(i * w, j * h, w, 34)
    c.fillStyle = 'rgba(255,255,255,.16)'; c.fillRect(i * w, (j + 1) * h - 3, w, 3)
  }
}
const breakers = (w: number, test?: boolean, lever = '#2b3034'): Draw => (c, r) => {
  fill(c, '#30353a')
  for (let j = 0; j < 2; j++) {
    const y = j * 320 + 24; c.fillStyle = '#8b9296'; c.fillRect(0, y + 118, S, 36)
    for (let x = 0; x < S - 1; x += w) {
      const g = c.createLinearGradient(x, 0, x + w, 0); g.addColorStop(0, '#d5d8d8'); g.addColorStop(0.12, '#f1f2f1'); g.addColorStop(0.9, '#e7e9e8'); g.addColorStop(1, '#b9bdbe')
      round(c, x + 2, y, w - 4, 272, 5, g); round(c, x + 10, y + 72, w - 20, 128, 4, '#dfe2e1')
      for (let p = 0; p < Math.round(w / 80); p++) for (const yy of [y + 34, y + 238]) { c.fillStyle = '#6d7377'; c.beginPath(); c.arc(x + 40 + p * 80, yy, 13, 0, 7); c.fill(); c.strokeStyle = '#2b2f32'; c.lineWidth = 3; c.beginPath(); c.moveTo(x + 32 + p * 80, yy - 5); c.lineTo(x + 48 + p * 80, yy + 5); c.stroke() }
      const on = r() > 0.2; round(c, x + 24, y + 96, test ? 50 : w - 48, 82, 5, '#3d4347'); round(c, x + 28, on ? y + 100 : y + 136, test ? 42 : w - 56, 38, 4, lever)
      if (test) { round(c, x + w - 62, y + 104, 36, 36, 6, '#e9b82f'); c.fillStyle = '#9aa0a2'; for (let q = 0; q < 3; q++) c.fillRect(x + w - 62, y + 156 + q * 10, 38, 3) }
    }
  }
}
const windows = (frame: string, sash = frame, wood = false): Draw => (c, r) => {
  const g = c.createLinearGradient(0, 0, S, S); g.addColorStop(0, '#dcebf0'); g.addColorStop(0.45, '#9dbccb'); g.addColorStop(0.55, '#b9d2dd'); g.addColorStop(1, '#e8f1f3'); fill(c, '#000'); c.fillStyle = g; c.fillRect(0, 0, S, S)
  const box = (x: number, y: number, w: number, h: number, t: number, col: string) => { for (const [a, b, ww, hh, v] of [[x, y, w, t, 0], [x, y + h - t, w, t, 0], [x, y, t, h, 1], [x + w - t, y, t, h, 1]] as const) { const q = v ? c.createLinearGradient(a, 0, a + ww, 0) : c.createLinearGradient(0, b, 0, b + hh); q.addColorStop(0, sh(col, 0.16)); q.addColorStop(0.7, col); q.addColorStop(1, sh(col, -0.3)); c.fillStyle = q; c.fillRect(a, b, ww, hh); if (wood) v ? null : grain(c, r, a, b, ww, hh, 'rgba(80,42,12,.6)', 5) } }
  box(0, 0, S, S, 26, frame); box(28, 28, 288, S - 56, 42, sash); box(324, 28, 288, S - 56, 42, sash)
  c.strokeStyle = 'rgba(20,25,28,.45)'; c.lineWidth = 3; c.strokeRect(27, 27, 290, S - 54); c.strokeRect(323, 27, 290, S - 54); c.strokeRect(70, 70, 204, S - 140); c.strokeRect(366, 70, 204, S - 140)
  round(c, 296, 285, 11, 74, 5, '#9aa1a5'); c.fillStyle = 'rgba(255,255,255,.28)'; for (const x of [74, 370]) { c.beginPath(); c.moveTo(x + 110, 72); c.lineTo(x + 170, 72); c.lineTo(x, 330); c.lineTo(x, 240); c.fill() }
}
const blocks = (rows: number, cols: number, col: string, joint: string): Draw => (c, r) => {
  fill(c, joint); const h = S / rows, w = S / cols
  for (let j = 0; j < rows; j++) for (let i = 0; i <= cols; i++) { const x = i * w - (j % 2 ? w / 2 : 0); c.fillStyle = sh(col, i === cols && j % 2 ? 0 : (r() - 0.5) * 0.09); if (j % 2 && (i === 0 || i === cols)) c.fillStyle = col; c.fillRect(x + 4, j * h + 4, w - 8, h - 8); c.fillStyle = 'rgba(255,255,255,.2)'; c.fillRect(x + 4, j * h + 4, w - 8, 3) }
  specks(c, r, 2600, ['#7f8280', '#d9dad7', '#8f918e'], 0.7, 2.6, 0.45)
}
const wall = (base: string, tones: string[], a = 0.5, trowel?: string[], dots?: string[]): Draw => (c, r) => { fill(c, base); clouds(c, r, 34, tones, 150, a); if (trowel) strokes(c, r, 260, trowel, 130, 0.3, 1.2, 2); if (dots) specks(c, r, 2600, dots, 0.5, 1.9, 0.5) }
const louvers: Draw = c => { for (let i = 0; i < 5; i++) { const y = i * 128, g = c.createLinearGradient(0, y, 0, y + 128); g.addColorStop(0, '#fbfcfc'); g.addColorStop(0.62, '#e4e8e9'); g.addColorStop(0.86, '#b7bec1'); g.addColorStop(0.9, '#3a4145'); g.addColorStop(1, '#23282b'); c.fillStyle = g; c.fillRect(0, y, S, 128) } }
const fan: Draw = c => {
  fill(c, '#dfe3e3'); round(c, 22, 22, 596, 596, 40, '#cfd4d5'); c.save(); c.translate(320, 320)
  c.fillStyle = '#1d2225'; c.beginPath(); c.arc(0, 0, 280, 0, 7); c.fill()
  for (let i = 0; i < 5; i++) { c.save(); c.rotate((i * Math.PI * 2) / 5); const g = c.createLinearGradient(0, 0, 200, 190); g.addColorStop(0, '#5a6267'); g.addColorStop(1, '#2c3235'); c.fillStyle = g; c.beginPath(); c.moveTo(20, 10); c.bezierCurveTo(90, -70, 220, -90, 262, -10); c.bezierCurveTo(240, 90, 130, 90, 20, 40); c.fill(); c.restore() }
  c.strokeStyle = '#aeb5b8'; c.lineWidth = 3; for (let q = 40; q <= 280; q += 20) { c.beginPath(); c.arc(0, 0, q, 0, 7); c.stroke() }
  c.lineWidth = 5; for (let i = 0; i < 8; i++) { c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(i * Math.PI / 4) * 280, Math.sin(i * Math.PI / 4) * 280); c.stroke() }
  c.fillStyle = '#cfd4d5'; c.beginPath(); c.arc(0, 0, 44, 0, 7); c.fill(); c.restore()
}
const loops: Draw = (c, r) => {
  fill(c, '#d3d7d8'); c.fillStyle = '#bcc2c4'; for (let i = 0; i < 16; i++) for (let j = 0; j < 16; j++) round(c, i * 40 + 11, j * 40 + 11, 18, 18, 7, (i + j) % 2 ? '#c3c9cb' : '#e3e6e6')
  const path = () => { c.beginPath(); c.moveTo(60, -40); c.arc(100, 0, 40, Math.PI, Math.PI / 2, true); for (let k = 0; k < 8; k++) { const y = 40 + k * 80; if (k % 2 === 0) { c.lineTo(560, y); c.arc(560, y + 40, 40, -Math.PI / 2, Math.PI / 2) } else { c.lineTo(100, y); c.arc(100, y + 40, 40, -Math.PI / 2, Math.PI / 2, true) } } }
  void r; c.lineJoin = 'round'
  for (const [w, col, d] of [[27, 'rgba(20,24,26,.28)', 5], [24, '#8f2f1c', 0], [18, '#d9532f', -1], [6, '#ffb08a', -5]] as const) { c.save(); c.translate(0, d); c.lineWidth = w; c.strokeStyle = col; path(); c.stroke(); c.restore() }
}
const exchanger: Draw = c => { fill(c, '#e9ecec'); const w = 64, h = 64; for (let j = 0; j < 10; j++) for (let i = -1; i < 11; i++) { const x = i * w + (j % 2 ? w / 2 : 0), y = j * h; c.fillStyle = sh('#a9cdea', j % 2 ? 0.1 : 0); c.beginPath(); c.moveTo(x + 4, y + h - 5); c.lineTo(x + w / 2, y + 7); c.lineTo(x + w - 4, y + h - 5); c.fill(); c.fillStyle = sh('#ff8a4a', j % 2 ? 0.12 : 0); c.beginPath(); c.moveTo(x + w / 2 + 5, y + 5); c.lineTo(x + w * 1.5 - 5, y + 5); c.lineTo(x + w, y + h - 9); c.fill() } }
const flames: Draw = c => {
  fill(c, '#14181c')
  for (let j = 0; j < 4; j++) { const y = j * 160; round(c, 0, y + 128, S, 32, 0, '#3b4349'); c.fillStyle = '#59636a'; c.fillRect(0, y + 128, S, 4)
    for (let i = 0; i < 16; i++) { const x = i * 40 + 20, h = 74 + ((i * 7 + j * 5) % 5) * 7, g = c.createLinearGradient(0, y + 128, 0, y + 128 - h); g.addColorStop(0, '#dff3ff'); g.addColorStop(0.25, '#59b4ff'); g.addColorStop(0.7, '#2563d8'); g.addColorStop(1, 'rgba(37,60,190,0)'); c.fillStyle = g; c.beginPath(); c.moveTo(x - 13, y + 128); c.bezierCurveTo(x - 17, y + 100, x - 4, y + 90, x, y + 128 - h); c.bezierCurveTo(x + 4, y + 90, x + 17, y + 100, x + 13, y + 128); c.fill() } }
}
const pellets: Draw = (c, r) => { fill(c, '#5d4327'); for (let i = 0; i < 1500; i++) { const a = r() * 7, l = 34 + r() * 34, col = pick(r, ['#b98d57', '#c79c66', '#a77b48', '#d3ac78']); wrap((x, y) => { c.save(); c.translate(x, y); c.rotate(a); const g = c.createLinearGradient(0, -8, 0, 8); g.addColorStop(0, sh(col, 0.25)); g.addColorStop(0.5, col); g.addColorStop(1, sh(col, -0.5)); round(c, -l / 2, -8, l, 16, 5, g); c.restore() }, r() * S, r() * S, 40) } }
const logs: Draw = (c, r) => {
  fill(c, '#1f1610'); const d = 128
  for (let j = 0; j < 6; j++) for (let i = 0; i < 5; i++) { const col = pick(r, ['#d9b483', '#cfa673', '#e2c295']), q = 56 + r() * 9, k = r() * 7; wrap((x, y) => { c.fillStyle = '#4b3424'; c.beginPath(); c.arc(x, y, q + 5, 0, 7); c.fill(); c.fillStyle = col; c.beginPath(); c.arc(x, y, q - 2, 0, 7); c.fill(); c.strokeStyle = 'rgba(120,75,35,.42)'; c.lineWidth = 2; for (let s = 9; s < q - 5; s += 8) { c.beginPath(); c.ellipse(x + 3, y - 2, s, s * 0.92, k, 0, 7); c.stroke() } c.strokeStyle = 'rgba(70,40,15,.6)'; c.beginPath(); c.moveTo(x + 3, y - 2); c.lineTo(x + Math.cos(k) * q * 0.8, y + Math.sin(k) * q * 0.8); c.stroke() }, i * d + (j % 2 ? d / 2 : 0) + 64, j * (S / 6) + 53, 80) }
}
const solar: Draw = c => { fill(c, '#0c1524'); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const x = i * 160 + 4, y = j * 160 + 4, g = c.createLinearGradient(x, y, x + 152, y + 152); g.addColorStop(0, '#24406f'); g.addColorStop(0.5, '#182c50'); g.addColorStop(1, '#1f3862'); c.fillStyle = g; c.beginPath(); const k = 18; c.moveTo(x + k, y); c.lineTo(x + 152 - k, y); c.lineTo(x + 152, y + k); c.lineTo(x + 152, y + 152 - k); c.lineTo(x + 152 - k, y + 152); c.lineTo(x + k, y + 152); c.lineTo(x, y + 152 - k); c.lineTo(x, y + k); c.fill(); c.fillStyle = 'rgba(190,210,235,.16)'; for (let l = 8; l < 152; l += 8) c.fillRect(x, y + l, 152, 1); c.fillStyle = 'rgba(214,226,240,.62)'; for (const b of [38, 76, 114]) c.fillRect(x + b - 1.5, y, 3, 152) } }
const battery: Draw = c => { fill(c, '#bfc5c7'); for (let i = 0; i < 2; i++) for (let j = 0; j < 4; j++) { const x = i * 320 + 8, y = j * 160 + 8, g = c.createLinearGradient(0, y, 0, y + 144); g.addColorStop(0, '#fafbfb'); g.addColorStop(1, '#dfe3e4'); round(c, x, y + 3, 304, 144, 18, '#8d9599'); round(c, x, y, 304, 142, 18, g); round(c, x + 24, y + 66, 58, 7, 4, '#1f7a4d'); c.fillStyle = '#aab1b4'; for (let q = 0; q < 6; q++) c.fillRect(x + 214 + q * 11, y + 46, 4, 48) } }
const probes: Draw = (c, r) => { c.drawImage(textureCanvas('soil'), 0, 0, S, S); specks(c, r, 40, ['#5f4c3b', '#93806c'], 10, 26, 0.6); for (const x of [90, 410]) { c.fillStyle = 'rgba(30,20,12,.5)'; c.fillRect(x - 14, 0, 168, S); rod(c, x, 0, 44, S, '#2f5f9e', true, 0.45); rod(c, x + 92, 0, 44, S, '#c4502a', true, 0.45) } }
const cistern: Draw = (c, r) => { fill(c, '#4b5257'); for (const x of [30, 560]) rod(c, x, 0, 50, S, '#8e979c', true, 0.4); rod(c, 0, 560, S, 46, '#8e979c', false, 0.4); const g = c.createLinearGradient(110, 0, 530, 0); g.addColorStop(0, '#cfd6d8'); g.addColorStop(0.4, '#f6f8f8'); g.addColorStop(1, '#bcc4c7'); round(c, 110, 40, 420, 470, 34, g); round(c, 210, 92, 220, 132, 14, '#aeb7ba'); round(c, 222, 104, 92, 108, 10, '#eef1f1'); round(c, 326, 104, 92, 108, 10, '#eef1f1'); void r; c.fillStyle = 'rgba(80,95,100,.25)'; for (let y = 280; y < 480; y += 34) c.fillRect(140, y, 360, 5) }
const tank: Draw = c => { for (let i = 0; i < 2; i++) { rod(c, i * 320, 0, 320, S, '#dfe5e6', true, 0.7); c.fillStyle = 'rgba(40,55,62,.35)'; c.fillRect(i * 320, 210, 320, 4); round(c, i * 320 + 100, 300, 120, 54, 12, '#22292d'); round(c, i * 320 + 116, 318, 44, 18, 4, '#8fd0ea'); c.fillStyle = 'rgba(40,50,56,.7)'; for (let y = 40; y < 180; y += 18) round(c, i * 320 + 70, y, 180, 8, 4, 'rgba(50,60,66,.65)') } }
const rebar: Draw = (c, r) => { const n = 8, h = S / n; for (let j = 0; j < n; j++) { const col = pick(r, ['#7d5440', '#6f4a39', '#8a6049']); rod(c, 0, j * h, S, h, col, false, 0.28); c.strokeStyle = 'rgba(30,15,8,.55)'; for (let x = -40; x < S + 40; x += 32) { c.lineWidth = 7; c.strokeStyle = 'rgba(35,18,10,.5)'; c.beginPath(); c.moveTo(x, (j + 1) * h - 8); c.lineTo(x + 26, j * h + 8); c.stroke(); c.lineWidth = 3; c.strokeStyle = 'rgba(230,180,150,.32)'; c.beginPath(); c.moveTo(x + 6, (j + 1) * h - 8); c.lineTo(x + 32, j * h + 8); c.stroke() } } specks(c, r, 700, ['#a9663e', '#4f3023'], 1, 4, 0.4) }
const studs: Draw = (c, r) => { for (let i = 0; i < 4; i++) { const x = i * 160, g = c.createLinearGradient(x, 0, x + 160, 0); for (const [a, b] of [[0, '#6c757a'], [0.06, '#e2e7e9'], [0.2, '#b4bdc1'], [0.5, '#cfd6d9'], [0.8, '#aeb7bb'], [0.94, '#e6eaec'], [1, '#566066']] as [number, string][]) g.addColorStop(a, b); c.fillStyle = g; c.fillRect(x, 0, 160, S); round(c, x + 58, 120, 44, 130, 22, '#3a4348'); round(c, x + 62, 126, 40, 122, 20, '#20272b'); for (const y of [340, 400, 560]) { c.fillStyle = '#59636a'; c.beginPath(); c.arc(x + 80, y, 8, 0, 7); c.fill() } } clouds(c, r, 60, ['#eef2f4', '#8e999f'], 40, 0.25) }
const shingles: Draw = (c, r) => { const h = 128, w = 160; for (let j = 0; j < 5; j++) { const cols = Array.from({ length: 4 }, () => sh(pick(r, ['#4d4a49', '#57514e', '#443f3f', '#605855']), (r() - 0.5) * 0.15)); for (let i = -1; i < 5; i++) { const x = i * w + (j * 64) % w; c.fillStyle = cols[(i + 4) % 4]; c.fillRect(x, j * h, w, h); c.fillStyle = 'rgba(0,0,0,.6)'; c.fillRect(x, j * h, 6, h) } const g = c.createLinearGradient(0, j * h, 0, j * h + 22); g.addColorStop(0, 'rgba(0,0,0,.7)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, j * h, S, 22) } specks(c, r, 9000, ['#8b827c', '#2e2b2b', '#746a65'], 0.7, 2, 0.45) }
const film: Draw = (c, r) => { fill(c, '#b8ccd2'); clouds(c, r, 30, ['#e8f1f3', '#8fabb5'], 120, 0.55); strokes(c, r, 70, ['#ffffff'], 260, 0.45, 2.6, 2.4); strokes(c, r, 50, ['#6f8d98'], 220, 0.35, 2.6, 2); c.fillStyle = 'rgba(255,255,255,.35)'; for (let i = 0; i < 20; i++) { c.fillRect(i * 32, 0, 1.5, S); c.fillRect(0, i * 32, S, 1.5) } }
const rubber: Draw = (c, r) => { fill(c, '#25282b'); clouds(c, r, 20, ['#3a3f43', '#1a1c1e'], 170, 0.6); strokes(c, r, 30, ['#565c61'], 300, 0.25, 0.5, 3); round(c, 0, 420, S, 90, 0, '#2d3134'); c.fillStyle = 'rgba(255,255,255,.12)'; c.fillRect(0, 420, S, 3); c.fillStyle = 'rgba(0,0,0,.5)'; c.fillRect(0, 508, S, 5) }
const chips = (cols: string[], n: number, l: number, bg: string): Draw => (c, r) => { fill(c, bg); for (let i = 0; i < n; i++) { const a = r() * 7, w = l * (0.5 + r()), h = l * (0.15 + r() * 0.25), col = pick(r, cols); wrap((x, y) => { c.save(); c.translate(x, y); c.rotate(a); c.globalAlpha = 0.85; c.fillStyle = col; c.fillRect(-w / 2, -h / 2, w, h); c.restore() }, r() * S, r() * S, l * 1.5) } }
const marble: Draw = (c, r) => { fill(c, '#eceae6'); clouds(c, r, 26, ['#d3d0ca', '#ffffff', '#dcd8d0'], 190, 0.6); for (let v = 0; v < 15; v++) { let x = r() * S * 1.4 - 180, y = -20; const w = v < 4 ? 5 : 1.6; c.strokeStyle = v < 4 ? '#8d8880' : '#a8957a'; while (y < S + 20) { const nx = x + 14 + (r() - 0.35) * 46, ny = y + 18 + r() * 30; c.globalAlpha = 0.18 + r() * 0.45; c.lineWidth = w * (0.4 + r() * 1.2); c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 20 * r(), y + 14, nx, ny); c.stroke(); x = nx; y = ny } } c.globalAlpha = 1 }
const scallops: Draw = c => { fill(c, '#35565a'); for (let j = 11; j >= 0; j--) for (let i = -1; i < 6; i++) { const x = i * 128 + (j % 2 ? 64 : 0) + 64, y = j * 64; for (const yy of [y, y - S]) for (const [q, col] of [[64, '#d9c9a3'], [61, '#35565a'], [46, '#d9c9a3'], [44, '#41666a'], [28, '#d9c9a3'], [26, '#4d7579'], [10, '#d9c9a3']] as [number, string][]) { c.fillStyle = col; c.beginPath(); c.arc(x, yy, q, 0, 7); c.fill() } } }
const cables: Draw = c => { const k: [string, number][] = [['#e4e6e5', 128], ['#6d4128', 48], ['#2f6fb5', 48], ['#3f8f49', 48], ['#d48a5b', 48]]; let y = 0; for (let q = 0; q < 2; q++) for (const [col, h] of k) { rod(c, 0, y, S, h, col, false, col === '#d48a5b' ? 0.6 : 0.42); if (col === '#3f8f49') rod(c, 0, y + 15, S, 17, '#f2d43c', false, 0.5); y += h } }
const ribbed: Draw = pipes(['#e07a2c', '#54595d', '#54595d', '#e07a2c', '#8b9194'], false, 0.35, (c, i, p) => { for (let x = 0; x < S; x += 20) { c.fillStyle = 'rgba(0,0,0,.34)'; c.fillRect(x, i * p, 8, p); c.fillStyle = 'rgba(255,255,255,.2)'; c.fillRect(x + 8, i * p, 3, p) } })
const rings = (col: string, w: number, at: number[]) => (c: Ctx, i: number, p: number) => { rod(c, i * p - 3, at[i % at.length], p + 6, w, col, true, 0.7); c.fillStyle = 'rgba(0,0,0,.35)'; c.fillRect(i * p, at[i % at.length], p, 3); c.fillRect(i * p, at[i % at.length] + w - 3, p, 3) }

const plan = (bg: string, wall: string, thin: string, note: string, thick = 9, solid = false): Draw => c => {
  fill(c, bg); c.lineCap = 'square'
  const L = (w: number, col: string, ...p: number[][]) => { c.lineWidth = w; c.strokeStyle = col; for (const [a, b, d, e] of p) { c.beginPath(); c.moveTo(a, b); c.lineTo(d, e); c.stroke() } }
  c.globalAlpha = 0.3; for (let i = 0; i < S; i += 32) L(1, thin, [i, 0, i, S], [0, i, S, i]); c.globalAlpha = 1
  const walls = [[90, 90, 550, 90], [550, 90, 550, 250], [550, 340, 550, 540], [550, 540, 380, 540], [290, 540, 90, 540], [90, 540, 90, 390], [90, 290, 90, 90], [330, 90, 330, 200], [330, 280, 330, 340], [90, 340, 190, 340], [270, 340, 550, 340]]
  L(solid ? thick * 1.7 : thick, wall, ...walls); if (!solid) L(thick * 0.45, bg, ...walls)
  L(2, note, [90, 40, 550, 40], [90, 28, 90, 52], [330, 28, 330, 52], [550, 28, 550, 52], [600, 90, 600, 540], [588, 90, 612, 90], [588, 340, 612, 340], [588, 540, 612, 540])
  c.strokeStyle = thin; c.lineWidth = 2; for (const [x, y, r, a] of [[290, 540, 90, -Math.PI / 2], [190, 340, 80, 0], [330, 200, 80, 0]]) { c.beginPath(); c.moveTo(x, y); c.arc(x, y, r, a, a + Math.PI / 2); c.closePath(); c.stroke() }
  c.strokeRect(130, 120, 130, 160); c.strokeRect(130, 120, 130, 40); c.strokeRect(370, 118, 150, 60); c.strokeRect(400, 420, 100, 70); c.strokeRect(120, 400, 60, 110)
}
const iso: Draw = c => { const w = 160, q = 92.4; fill(c, '#e9e4da'); for (let j = -1; j < 5; j++) for (let i = -1; i < 5; i++) { const x = i * w + (j % 2 ? w / 2 : 0), y = j * 160, f = (col: string, p: number[][]) => { c.fillStyle = col; c.beginPath(); p.forEach(([a, b], k) => k ? c.lineTo(x + a, y + b) : c.moveTo(x + a, y + b)); c.closePath(); c.fill(); c.strokeStyle = 'rgba(50,40,30,.6)'; c.lineWidth = 2; c.stroke() }; f('#f7f3ea', [[80, 0], [160, 53], [80, 106], [0, 53]]); f('#d99b6c', [[0, 53], [80, 106], [80, 213], [0, 160]]); f('#a9694a', [[160, 53], [80, 106], [80, 213], [160, 160]]) } void q }
const facade = (floors: number): Draw => c => {
  const g = c.createLinearGradient(0, 0, 0, S); g.addColorStop(0, '#a9c9db'); g.addColorStop(0.75, '#e3ebe9'); fill(c, '#fff'); c.fillStyle = g; c.fillRect(0, 0, S, S); c.fillStyle = '#7f8f63'; c.fillRect(0, 520, S, 120)
  const w = floors > 1 ? 300 : 470, x = (S - w) / 2, h = floors * 130, y = 520 - h
  c.fillStyle = '#efece4'; c.fillRect(x, y, w, h); c.fillStyle = '#c9a77c'; c.fillRect(x, 390, w * 0.4, 130); c.fillStyle = '#4b4f52'; c.beginPath(); c.moveTo(x - 24, y); c.lineTo(S / 2, y - (floors > 1 ? 110 : 90)); c.lineTo(x + w + 24, y); c.fill()
  for (let f = 0; f < floors; f++) for (let k = 0; k < (floors > 1 ? 3 : 4); k++) { const n = floors > 1 ? 3 : 4, ww = 52, xx = x + ((k + 0.5) * w) / n - ww / 2, yy = y + f * 130 + 32; c.fillStyle = '#33403f'; c.fillRect(xx - 4, yy - 4, ww + 8, 78); c.fillStyle = '#ffd98a'; c.fillRect(xx, yy, ww, 70); c.fillStyle = 'rgba(60,70,72,.8)'; c.fillRect(xx + ww / 2 - 2, yy, 4, 70) }
}
const glazing = (at: number[]): Draw => c => { c.drawImage(textureCanvas('glass'), 0, 0, S, S); for (const y of at) { const g = c.createLinearGradient(0, y, 0, y + 40); g.addColorStop(0, '#d9efe9'); g.addColorStop(0.5, '#5fa294'); g.addColorStop(1, '#b9ddd4'); c.fillStyle = g; c.fillRect(0, y, S, 40) } at.slice(1).forEach((y, k) => { for (const x of [-40, S - 40]) round(c, x, at[k] + 52, 80, y - at[k] - 64, 10, '#4a5358') }) }
const wires = (cols: string[]): Draw => c => { fill(c, '#d9dcdb'); const p = S / cols.length; cols.forEach((col, i) => { rod(c, 0, i * p + 6, S, p - 12, col, false, 0.4); if (col === '#3f8f49') rod(c, 0, i * p + p * 0.36, S, p * 0.28, '#f2d43c', false, 0.5) }) }

const LOOKS: Record<string, Look> = {
  'o-sketchup': { draw: iso }, 'o-autocad': { draw: plan('#1d2328', '#f3f5f5', '#6fc3d8', '#f1cf4a', 5) }, 'o-revit': { draw: plan('#f7f8f8', '#3c4a55', '#5d87b8', '#c4502a', 9, true) },
  'o-proiect-tip-adaptat': { draw: plan('#2a5488', '#eaf2fa', '#bcd3ea', '#bcd3ea', 7) }, 'o-proiect-la-comanda': { draw: plan('#f0e8d6', '#4b463f', '#a08a68', '#c23a22', 7) },
  'o-parter': { draw: facade(1) }, 'o-parter-si-etaj': { draw: facade(2) },
  'o-monofazat-230-v': { draw: wires(['#6d4128', '#2f6fb5', '#3f8f49']) }, 'o-trifazat-400-v': { draw: wires(['#6d4128', '#2b2d2f', '#8f9698', '#2f6fb5', '#3f8f49']) },
  'o-dublu-low-e-si-argon': { draw: glazing([190, 420]) }, 'o-ferestre-deschise': { draw: windows('#f4f5f5') }, 'o-aparate-descentralizate-prin-perete': { draw: louvers }, 'o-var': { draw: wall('#eae2d0', ['#d8cbb0', '#f8f3e6', '#e0d4bd'], 0.75, ['#cdbf9f']) },
  'o-faci-singur': { draw: wall('#c9a183', ['#b98d6d', '#dbb99f', '#c39878'], 0.65, ['#b0846a']) }, 'o-meseriasi-pe-lucrari': { draw: blocks(4, 2, '#a7a9a6', '#8a8c89') },
  'tigla-ceramica': { draw: roof('#b4573a', 0.16), m: 1.2 }, 'tigla-beton': { draw: roof('#6d6f70', 0.1), m: 1.2 }, 'tigla-metalica': { draw: roof('#5e2f2b', 0.42, 4, 3), m: 0.9 },
  'tabla-faltuita': { base: 'metal', filter: 'brightness(.82) contrast(1.15)', m: 2.4 }, 'sindrila-bituminoasa': { draw: shingles, m: 1 }, 'membrana-epdm': { draw: rubber }, 'membrana-bituminoasa': { base: 'membrane', filter: 'brightness(1.35)' }, 'bariera-vapori': { draw: film },
  'cablu-cupru': { draw: cables }, 'tub-protectie': { draw: ribbed }, 'siguranta-automata': { draw: breakers(80) }, 'diferential-rcd': { draw: breakers(160, true, '#2f5f9e') }, 'tablou-electric': { draw: (c, r) => { breakers(80)(c, r); round(c, 320, 24, 156, 272, 5, '#e3e6e5'); round(c, 344, 120, 108, 80, 5, '#2f5f9e'); c.fillStyle = 'rgba(180,190,194,.9)'; c.fillRect(0, 0, S, 18); c.fillRect(0, 304, S, 32); c.fillRect(0, 622, S, 18) } }, 'panouri-fotovoltaice': { draw: solar, m: 0.72 }, 'baterie-stocare': { draw: battery },
  'tencuiala-ciment-var': { draw: wall('#c4c1b9', ['#aaa79f', '#dad7cf'], 0.5, undefined, ['#8f8c84', '#e6e3dc', '#a19e96']) }, 'tencuiala-ipsos': { draw: wall('#efe9e4', ['#e2d9d2', '#fbf8f5'], 0.6, ['#dccfc6', '#ffffff']) }, 'tencuiala-var': { draw: wall('#eae2d0', ['#d8cbb0', '#f8f3e6', '#e0d4bd'], 0.75, ['#cdbf9f']) }, 'tencuiala-lut': { draw: wall('#b58a62', ['#9c7350', '#c9a27c'], 0.6, ['#8f6745', '#d4b08c'], ['#dcc39c', '#7a563a']) },
  glet: { draw: wall('#f4f4f1', ['#e6e7e4', '#ffffff'], 0.6, ['#dfe1de']) }, 'vopsea-lavabila': { draw: (c, r) => { fill(c, '#dfe4da'); for (let i = 0; i < 4; i++) { const g = c.createLinearGradient(i * 160, 0, i * 160 + 160, 0); g.addColorStop(0, '#cfd6c9'); g.addColorStop(0.1, '#e2e7dd'); g.addColorStop(0.9, '#dde3d7'); g.addColorStop(1, '#ccd3c6'); c.fillStyle = g; c.fillRect(i * 160, 0, 160, S) } specks(c, r, 5000, ['#c9d0c3', '#eef1eb'], 0.6, 1.8, 0.5) } }, 'vopsea-silicatica': { draw: wall('#c9a183', ['#b98d6d', '#dbb99f', '#c39878'], 0.65, ['#b0846a'], ['#dcc0aa', '#a97c60']) },
  tapet: { draw: scallops }, 'gips-carton': { draw: (c, r) => { fill(c, '#dcdcd6'); specks(c, r, 1600, ['#cfcfc8', '#e8e8e3'], 0.8, 2.4, 0.5); round(c, 290, 0, 60, S, 0, '#f1f1ee'); c.fillStyle = '#b9b9b2'; c.fillRect(319, 0, 2, S); for (const x of [262, 378]) for (let y = 40; y < S; y += 128) { c.fillStyle = '#8c8f8f'; c.beginPath(); c.arc(x, y, 8, 0, 7); c.fill(); c.fillStyle = '#4d5152'; c.fillRect(x - 5, y - 1.5, 10, 3); c.fillRect(x - 1.5, y - 5, 3, 10) } }, m: 1 },
  'gresie-portelanata': { base: 'tile', filter: 'sepia(.25) brightness(.97)', m: 1.2 }, 'parchet-masiv': { draw: chevron, m: 0.9 }, 'parchet-triplustratificat': { draw: boards(4, ['#cbb08a', '#d6bd99', '#c2a57c'], 'rgba(95,62,28,.5)', 0.62), m: 0.76 }, 'parchet-laminat': { draw: boards(7, ['#a98561', '#b9946e', '#94714e', '#c4a17b'], 'rgba(60,35,14,.45)', 0.4), m: 1.3 }, 'spc-lvt': { draw: boards(4, ['#a9a7a1', '#b7b5ae', '#9b9993'], 'rgba(50,50,48,.45)', 0.55), m: 0.75 },
  microciment: { draw: wall('#a5a49f', ['#8b8a86', '#bdbcb7'], 0.7) }, 'pal-melaminat': { draw: chips(['#d5b483', '#c19c68', '#e3c79c', '#b08a57', '#cda874'], 5200, 17, '#c8a472') }, 'mdf-vopsit': { draw: (c, r) => { fill(c, '#7d8f80'); for (let i = 0; i < 2; i++) { const g = c.createLinearGradient(i * 320, 0, i * 320 + 320, S); g.addColorStop(0, '#8b9d8e'); g.addColorStop(1, '#718374'); round(c, i * 320 + 5, 5, 310, 630, 6, g); c.strokeStyle = 'rgba(255,255,255,.28)'; c.lineWidth = 2; c.strokeRect(i * 320 + 40, 40, 240, 560); c.strokeStyle = 'rgba(20,30,22,.35)'; c.strokeRect(i * 320 + 43, 43, 240, 560) } void r } }, 'furnir-lemn-masiv': { draw: boards(3, ['#7b5439', '#87603f', '#6e4930'], 'rgba(35,16,5,.6)', 0) },
  'blat-hpl': { draw: wall('#5d5a56', ['#48453f', '#716d67'], 0.7, ['#7f7a72'], ['#8d877e', '#3d3a36', '#a49c90']) }, 'blat-cuart-compozit': { draw: (c, r) => { fill(c, '#e4e2dd'); specks(c, r, 5000, ['#c7c3bb', '#f7f6f3', '#a8a49c', '#d8d4cb'], 1, 5, 0.8); specks(c, r, 260, ['#5b5751', '#8a7a65'], 2, 6, 0.85) } }, 'piatra-sinterizata': { draw: marble, cover: true },
  'eps-grafitat': { base: 'eps', filter: 'brightness(.6) contrast(1.25)', m: 0.5 }, eps: { base: 'eps', m: 0.5 }, xps: { base: 'xps', m: 0.8 }, 'vata-bazaltica': { base: 'mineralwool', filter: 'saturate(.45) brightness(.92)' }, 'vata-sticla': { base: 'mineralwool', filter: 'hue-rotate(4deg) saturate(1.6) brightness(1.3)' }, 'fibra-lemn': { draw: (c, r) => { fill(c, '#a87f50'); strokes(c, r, 2600, ['#c9a273', '#80592f', '#b98f5e', '#dcbb8c'], 44, 0.6, 6.3, 1.7) } },
  'teava-ppr': { draw: pipes(['#4f9a70', '#4f9a70', '#4f9a70', '#4f9a70', '#4f9a70'], true, 0.45, rings('#458a63', 110, [70, 330, 480, 200, 400])) }, 'teava-pex': { draw: pipes(['#c94a33', '#c94a33', '#3b74b8', '#3b74b8', '#e9e6dc', '#e9e6dc', '#c94a33', '#3b74b8'], true, 0.5) }, 'teava-multistrat': { draw: pipes(['#eef0f0', '#eef0f0', '#eef0f0', '#eef0f0', '#eef0f0', '#eef0f0'], false, 0.8, (c, i, p) => { rod(c, 470, i * p + 7, 90, p - 14, '#aab4b9', false, 0.7); rod(c, 560, i * p + 13, 80, p - 26, '#dcdfd9', false, 0.6); c.fillStyle = 'rgba(40,60,75,.45)'; for (let x = 40; x < 420; x += 46) c.fillRect(x, i * p + p * 0.52, 26, 2.5) }) }, 'teava-cupru': { draw: pipes(['#c97b4b', '#c97b4b', '#c97b4b', '#c97b4b', '#c97b4b', '#c97b4b'], true, 0.62, rings('#d58b5a', 84, [90, 420, 250, 520, 160, 340])) }, 'teava-inox': { draw: pipes(['#b9c1c5', '#b9c1c5', '#b9c1c5', '#b9c1c5', '#b9c1c5'], true, 0.8, rings('#cfd6d9', 60, [300, 120, 460, 220, 540])) }, 'teava-pvc-scurgere': { draw: pipes(['#d0733a', '#a7adaf', '#d0733a', '#a7adaf'], true, 0.3, (c, i, p) => rings(i % 2 ? '#9ba2a4' : '#c2672f', 90, [80, 380, 440, 180])(c, i, p)) },
  'rezervor-incastrat': { draw: cistern }, 'boiler-termodinamic': { draw: tank },
  'centrala-gaz-condensatie': { draw: flames }, 'pompa-caldura-aer-apa': { draw: fan }, 'pompa-caldura-sol-apa': { draw: probes }, 'centrala-peleti': { draw: pellets }, 'semineu-lemne': { draw: logs }, 'aer-conditionat-inverter': { draw: louvers }, 'incalzire-pardoseala': { draw: loops, m: 1.2 },
  'radiator-otel': { draw: pipes(Array(10).fill('#eceeec'), true, 0.7, (c, i, p) => { c.fillStyle = 'rgba(50,60,64,.55)'; c.fillRect(i * p, 0, 3, S); void p }) }, 'radiator-aluminiu': { draw: pipes(Array(5).fill('#dfe3e3'), true, 0.8, (c, i, p) => { c.fillStyle = '#23282b'; c.fillRect(i * p, 0, 14, S); c.fillStyle = 'rgba(60,70,75,.4)'; c.fillRect(i * p + 44, 60, 5, S - 120); c.fillRect(i * p + 88, 60, 5, S - 120) }) }, 'ventilatie-recuperare': { draw: exchanger },
  'tamplarie-pvc': { draw: windows('#f4f5f5') }, 'tamplarie-lemn': { draw: windows('#b9824f', '#c18c5a', true) }, 'tamplarie-aluminiu': { draw: windows('#3b4145', '#454c50') }, 'tamplarie-lemn-aluminiu': { draw: windows('#3b4145', '#b9824f', true) }, 'geam-tripan': { draw: glazing([110, 300, 490]) },
  'caramida-goluri': { base: 'hollowbrick', m: 1.5 }, 'caramida-plina': { base: 'brick', m: 1 }, bca: { base: 'bca', m: 2.4 }, 'bloc-beton': { draw: blocks(4, 2, '#a7a9a6', '#8a8c89'), m: 0.8 }, 'piatra-naturala': { base: 'stone', m: 1.6 }, 'otel-beton': { draw: rebar }, 'structura-metalica-usoara': { draw: studs }, 'lemn-structural': { base: 'wood', filter: 'saturate(1.15)', m: 1.2 }, osb: { base: 'osb', m: 1.2 }, clt: { base: 'clt', m: 1.2 },
}
/** Culoarea de așteptare, până se desenează mostra. */
const TINT: Partial<Record<Texture, string>> = { brick: '#a9563c', hollowbrick: '#c46f4c', wood: '#cbb08a', parquet: '#cbb08a', membrane: '#3a3d41', metal: '#8f989d', soil: '#7a6350', copper: '#c97c4d', glass: '#b9d2dd' }

const known = (id: string | undefined, t: Texture) => (id && LOOKS[id] ? id : `t-${t}`)
export const lookKey = known
export const lookTint = (t: Texture) => TINT[t] ?? '#d9d9d4'
export function lookScale(id: string | undefined, t: Texture): number | undefined { const l = id ? LOOKS[id] : undefined; return l ? l.m : (['brick', 'hollowbrick', 'bca', 'tile', 'parquet', 'wood', 'osb', 'stone'] as Texture[]).includes(t) ? TILE_M[t] : undefined }
export const lookCover = (id?: string) => !!(id && LOOKS[id]?.cover)

const made = new Map<string, Promise<void>>()
/** Desenează mostra o singură dată și o pune într-o regulă CSS, ca imaginea să nu se repete în DOM. */
export function ensureLook(id: string | undefined, t: Texture): Promise<void> {
  const key = known(id, t); let p = made.get(key)
  if (!p) {
    p = new Promise(done => {
      const l = LOOKS[key] ?? { base: t }, src = l.draw ? document.createElement('canvas') : textureCanvas(l.base ?? t)
      if (l.draw) { src.width = src.height = S; l.draw(src.getContext('2d')!, mulberry(key.length * 131 + key.charCodeAt(2))) }
      src.toBlob(b => { const s = document.createElement('style'); s.textContent = `.mat-l-${key}{background-image:url(${URL.createObjectURL(b!)})${l.filter ? `;filter:${l.filter}` : ''}}`; document.head.append(s); done() }, 'image/jpeg', 0.88)
    })
    made.set(key, p)
  }
  return p
}
