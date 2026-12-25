import { useEffect, useRef, useState } from 'react'
import { Big, Button, Pills, num } from '../ui/kit.tsx'
import { drainVerdict, flow, PIPES, reach, type Pipe } from './calc.ts'
import { calm, Say, Slider, Stat, useSize, type Tone } from './parts.tsx'

interface Solid { x: number; v: number; stop: number; r: number; rot: number; kind: number; born: number; out?: boolean }
interface Sim { t: number; next: number; solids: Solid[]; sent: number; out: number; waves: number[] }
const fresh = (): Sim => ({ t: 0, next: 0.2, solids: [], sent: 0, out: 0, waves: [] })
const PERIOD = 5.2, PER_FLUSH = 3

/** Țeava tăiată pe lung. Unghiul desenat e cel real; lungimea e scurtată ca să încapă. */
export function DrainStage({ d, slope, onSlope, onCount, reset = 0, mini }: { d: Pipe; slope: number; onSlope?: (s: number) => void; onCount?: (sent: number, left: number) => void; reset?: number; mini?: boolean }) {
  const [ref, { w, h }] = useSize<HTMLDivElement>(), cv = useRef<HTMLCanvasElement>(null), sim = useRef(fresh()), P = useRef({ d, slope }), cb = useRef(onCount); P.current = { d, slope }; cb.current = onCount
  useEffect(() => { sim.current = fresh(); cb.current?.(0, 0) }, [d, reset])
  const geo = (s: number) => { const D = mini ? h * 0.62 : Math.min(h * 0.36, { 50: 88, 75: 122, 110: 172 }[P.current.d]), x0 = mini ? -10 : w * 0.1, x1 = w * (mini ? 1.02 : 0.88), a = Math.atan(s / 100), len = (x1 - x0) / Math.cos(a), y0 = mini ? h * 0.36 : h * 0.52 - w * 0.78 * 0.045; return { D, x0, x1, a, len, y0, yEnd: y0 + Math.tan(a) * (x1 - x0) } }
  useEffect(() => {
    if (!w || !h) return
    const c = cv.current!, dpr = Math.min(2, devicePixelRatio || 1); c.width = w * dpr; c.height = h * dpr
    const g = c.getContext('2d')!; let raf = 0, prev = 0, still = calm()
    const frame = (now: number) => {
      const dt = Math.min(0.05, prev ? (now - prev) / 1000 : 0.016); prev = now
      const { d, slope } = P.current, G = geo(slope), S = sim.current, f = flow(d, slope), verdict = drainVerdict(d, slope), speed = verdict === 'zero' ? 0.05 : Math.min(0.62, 0.1 + 0.26 * f.v) // lungimi de țeavă pe secundă
      const upd = (dt: number) => {
        S.t += dt
        if (S.t > S.next) {
          S.next = S.t + PERIOD; S.waves.push(S.t); S.waves = S.waves.slice(-3)
          if (S.solids.filter(s => !s.out).length < 16) for (let i = 0; i < PER_FLUSH; i++) { S.sent++; S.solids.push({ x: -0.03 - i * 0.05, v: 0, stop: Math.min(1.2, reach(d, slope) * (0.82 + Math.random() * 0.36)), r: 0.09 + Math.random() * 0.045, rot: Math.random() * 6, kind: i % 3, born: S.t }) }
          // o tragere nouă mai împinge puțin ce a rămas, dacă panta e aproape bună
          S.solids.forEach(s => { if (!s.out && s.born !== S.t) s.stop = Math.min(1.2, s.stop + (reach(d, slope) === 1 ? 1 : 0.05 * reach(d, slope))) })
        }
        let moved = false
        for (const s of S.solids) if (!s.out) {
          const front = Math.max(-1, ...S.waves.map(t => (S.t - t) * speed)), wet = front > s.x - 0.02, lim = s.stop
          const target = wet && s.x < lim ? speed * Math.min(1, (lim - s.x) * 7 + 0.08) : 0
          s.v += (target - s.v) * Math.min(1, dt * 5); s.x += s.v * dt; s.rot += s.v * dt * 9
          if (s.x > 1) { s.out = true; S.out++; moved = true }
        }
        if (moved) S.solids = S.solids.filter(s => !s.out)
        cb.current?.(S.sent, S.solids.filter(s => s.v < 0.012 && s.x > 0 && S.t - s.born > 1.5).length)
      }
      if (still) { for (let i = 0; i < 400; i++) upd(0.04) } else upd(dt)
      g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, w, h)
      const { D, x0, a, len, y0 } = G, inner = D * 0.9, wall = D * 0.05
      if (!mini) { // linia orizontală de referință și unghiul
        g.strokeStyle = 'rgba(21,24,26,.35)'; g.lineWidth = 1; g.setLineDash([2, 6]); g.beginPath(); g.moveTo(x0, y0 + D / 2 + 16); g.lineTo(x0 + (G.x1 - x0), y0 + D / 2 + 16); g.stroke(); g.setLineDash([])
      }
      g.save(); g.translate(x0, y0); g.rotate(a)
      // spatele țevii
      const back = g.createLinearGradient(0, -D / 2, 0, D / 2); back.addColorStop(0, '#8f979a'); back.addColorStop(0.35, '#c2c8ca'); back.addColorStop(0.8, '#aab1b4'); back.addColorStop(1, '#8b9396')
      g.fillStyle = back; g.fillRect(0, -D / 2, len, D)
      g.save(); g.beginPath(); g.rect(0, -inner / 2, len, inner); g.clip()
      // apa: un val pe fiecare tragere, plus o peliculă
      const depth = f.fill * inner, base = verdict === 'zero' ? 0.5 : 0.16
      const level = (x: number) => { let v = base; for (const t of S.waves) { const age = S.t - t, head = age * speed, tail = head - (verdict === 'mare' ? 0.36 : verdict === 'zero' ? 2 : 0.62); if (x < head) { const q = Math.min(1, (head - x) / 0.14), k = q * q * (3 - 2 * q) * (x > tail ? 1 : Math.exp(-(tail - x) * (verdict === 'mare' ? 14 : 3.2))); v = Math.max(v, base + (1 - base) * k) } } return v * depth * (1 + 0.05 * Math.sin(x * 60 - S.t * 9 * Math.max(0.3, f.v))) }
      g.beginPath(); g.moveTo(0, inner / 2); for (let i = 0; i <= 160; i++) { const x = i / 160; g.lineTo(x * len, inner / 2 - level(x)) } g.lineTo(len, inner / 2); g.closePath()
      const wg = g.createLinearGradient(0, inner / 2 - depth, 0, inner / 2); wg.addColorStop(0, 'rgba(120,186,222,.92)'); wg.addColorStop(1, 'rgba(47,111,160,.95)'); g.fillStyle = wg; g.fill()
      g.strokeStyle = 'rgba(255,255,255,.8)'; g.lineWidth = 1.6; g.beginPath(); for (let i = 0; i <= 160; i++) { const x = i / 160; g.lineTo(x * len, inner / 2 - level(x)) } g.stroke()
      // dârele arată viteza
      g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 1.4; for (let i = 0; i < 16; i++) { const u = (i * 0.137 + S.t * speed * 1.15) % 1, l = level(u); if (l < depth * 0.4) continue; const y = inner / 2 - l * (0.25 + 0.5 * ((i * 0.37) % 1)), q = Math.max(4, f.v * 26); g.beginPath(); g.moveTo(u * len, y); g.lineTo(u * len - q, y); g.stroke() }
      for (const s of S.solids) {
        if (s.x < 0) continue
        const r = s.r * inner * 1.35, lv = level(s.x), y = inner / 2 - Math.max(r * 0.8, Math.min(lv * 0.75, inner - r)) + (s.v > 0.02 ? 0 : r * 0.05), stuck = s.v < 0.012 && S.t - s.born > 1.5
        g.save(); g.translate(s.x * len, y); g.rotate(s.kind ? Math.sin(s.rot) * 0.4 : s.rot * 0.35)
        g.fillStyle = s.kind ? (s.kind === 1 ? '#f4f0e6' : d === 110 ? '#e6dfce' : '#d9c58c') : d === 110 ? '#7a5638' : '#b9a06a'; g.strokeStyle = 'rgba(30,18,8,.45)'; g.lineWidth = 1
        g.beginPath(); if (s.kind) { for (let i = 0; i < 9; i++) { const t = (i / 9) * Math.PI * 2, q = r * (0.85 + 0.25 * Math.sin(i * 2.7 + s.born)); i ? g.lineTo(Math.cos(t) * q * 1.15, Math.sin(t) * q * 0.8) : g.moveTo(q * 1.15, 0) } g.closePath() } else g.roundRect(-r * 1.25, -r * 0.72, r * 2.5, r * 1.44, r * 0.72)
        g.fill(); g.stroke(); g.restore()
        if (stuck && !mini) { g.strokeStyle = '#b3321c'; g.lineWidth = 2; g.beginPath(); g.moveTo(s.x * len, inner / 2 + wall + 6); g.lineTo(s.x * len, inner / 2 + wall + 16); g.stroke() }
      }
      const sh = g.createLinearGradient(0, -inner / 2, 0, inner / 2); sh.addColorStop(0, 'rgba(15,22,26,.34)'); sh.addColorStop(0.22, 'rgba(15,22,26,.04)'); sh.addColorStop(1, 'rgba(15,22,26,.1)'); g.fillStyle = sh; g.fillRect(0, -inner / 2, len, inner)
      g.restore()
      // pereții tăiați și mufele
      g.fillStyle = '#5c6569'; g.fillRect(0, -D / 2, len, wall); g.fillRect(0, D / 2 - wall, len, wall)
      const cap = (x: number, l: number) => { const q = g.createLinearGradient(0, -D * 0.58, 0, D * 0.58); q.addColorStop(0, '#6f787c'); q.addColorStop(0.25, '#dfe3e4'); q.addColorStop(0.7, '#a6adb0'); q.addColorStop(1, '#6b7377'); g.fillStyle = q; g.beginPath(); g.roundRect(x, -D * 0.58, l, D * 1.16, 7); g.fill() }
      if (!mini) { cap(-26, 44); cap(len - 18, 44) }
      g.restore()
      if (!still) raf = requestAnimationFrame(frame)
    }
    raf = requestAnimationFrame(frame); return () => cancelAnimationFrame(raf)
  }, [w, h, mini, ...(calm() ? [d, slope, reset] : [])])
  const G = geo(slope), drag = (e: React.PointerEvent) => { if (!(e.buttons & 1) || !onSlope) return; const r = ref.current!.getBoundingClientRect(), y = e.clientY - r.top - G.y0; onSlope(Math.round(Math.min(10, Math.max(0, (y / (G.x1 - G.x0)) * 100)) * 4) / 4) }
  return <div ref={ref} className={`lab-drain ${mini ? 'is-mini' : ''}`}>
    <canvas ref={cv} style={{ width: w, height: h }} aria-hidden />
    {!mini && w > 0 && <>
      <button type="button" className="lab-drain__grip" style={{ left: G.x1, top: G.yEnd }} role="slider" aria-label="Capătul țevii: trage în jos ca să mărești panta" aria-valuemin={0} aria-valuemax={10} aria-valuenow={slope} aria-valuetext={`${num(slope, 2)} cm pe metru`}
        onPointerDown={e => { e.currentTarget.setPointerCapture(e.pointerId) }} onPointerMove={drag} onKeyDown={e => { const s = { ArrowDown: 0.25, ArrowRight: 0.25, ArrowUp: -0.25, ArrowLeft: -0.25 }[e.key]; if (s) { e.preventDefault(); onSlope?.(Math.min(10, Math.max(0, slope + s))) } }}><svg width="20" height="28" viewBox="0 0 20 28" aria-hidden><path d="M10 2 4 9h12ZM10 26l6-7H4Z" fill="currentColor" /></svg></button>
      <span className="lab-drain__deg" style={{ left: G.x1 + 40, top: G.yEnd }}>{num((G.a * 180) / Math.PI, 1)}°</span>
      <span className="lab-drain__from" style={{ left: G.x0 - 26, top: G.y0 + G.D * 0.58 + 24 }}>de la {d === 110 ? 'WC' : d === 75 ? 'baie' : 'lavoar'}</span><span className="lab-drain__to" style={{ left: G.x1 + 26, top: G.yEnd + G.D * 0.58 + 24 }}>spre coloană</span>
    </>}
  </div>
}

function explain(d: Pipe, s: number, left: number): { tone: Tone; title: string; text: string } {
  const p = PIPES[d], v = drainVerdict(d, s), f = flow(d, s)
  if (v === 'zero') return { tone: 'pericol', title: 'Apa băltește.', text: 'Scurgerea nu are pompă, doar gravitație. Fără pantă nu există viteză, deci tot ce intră se așază pe fund și rămâne acolo.' }
  if (v === 'mica') return { tone: 'pericol', title: 'Panta e prea mică, solidele se depun.', text: `Apa merge cu ${num(f.v, 2)} m/s, sub cei 0,7 m/s de care are nevoie ca să le împingă. Se opresc pe drum${left ? `, acum sunt ${left} pe țeavă` : ''}, iar următoarele se agață de ele.` }
  if (v === 'mare') return { tone: s > p.max + 1.5 ? 'pericol' : 'atentie', title: 'Panta e prea mare, apa fuge singură.', text: `Curge cu ${num(f.v, 2)} m/s, dar are doar ${num(f.depth)} mm adâncime. Solidele nu mai plutesc, apa trece pe lângă ele și le lasă în urmă${left ? `: ${left} pe țeavă` : ''}.` }
  return { tone: 'bun', title: 'Panta e bună, apa duce tot.', text: `Are viteză, ${num(f.v, 2)} m/s, și destulă adâncime, ${num(f.depth)} mm, ca să ridice solidele. Regula e ${num(p.min, p.min % 1 ? 1 : 0)} cm pe metru la țeava de ${d}.` }
}

export default function Scurgere({ compact }: { compact?: boolean }) {
  const [d, setD] = useState<Pipe>(110), [slope, setS] = useState(1), [len, setLen] = useState(4), [n, setN] = useState({ sent: 0, left: 0 }), [reset, setReset] = useState(0)
  const f = flow(d, slope), p = PIPES[d], count = useRef(n)
  const onCount = (sent: number, left: number) => { if (count.current.sent !== sent || count.current.left !== left) { count.current = { sent, left }; setN({ sent, left }) } }
  return <div className={`lab lab-drainlab ${compact ? 'lab--compact' : ''}`}>
    <div className="lab-drainlab__stage">
      <DrainStage d={d} slope={slope} onSlope={setS} onCount={onCount} reset={reset} />
      <div className="lab-float lab-float--tl"><Pills small label="Diametrul țevii" value={d} options={[50, 75, 110].map(v => ({ value: v as Pipe, label: `${v} mm` }))} onChange={setD} /><p className="xs">{p.use}</p></div>
      <div className="lab-float lab-float--tr"><p className="xs num">{n.sent - n.left < 0 ? 0 : n.left} din {n.sent} solide au rămas pe țeavă</p><Button kind="soft" onClick={() => setReset(r => r + 1)}>Curăță țeava</Button></div>
      <div className="lab-drainlab__nums"><Stat label="Viteza apei" value={f.v} dec={2} unit="m/s" /><Stat label="Adâncimea apei" value={f.depth} unit="mm" /></div>
    </div>
    <div className="lab-drainlab__ctl">
      <div className="lab-drainlab__slope"><Big value={slope} dec={2} unit="cm pe metru" /><div className="lab-zone"><span style={{ left: `${p.min * 10}%`, width: `${(p.max - p.min) * 10}%` }}>zona bună</span><Slider label="Panta" value={slope} min={0} max={10} step={0.25} format={v => `${num(v, v % 1 ? 2 : 0)}%`} onChange={setS} /></div></div>
      <Say {...explain(d, slope, n.left)} />
      <div className="lab-drainlab__len"><Slider label="Lungimea țevii" value={len} min={1} max={10} step={0.5} unit="m" onChange={setLen} /><p className="small">Pe {num(len, len % 1 ? 1 : 0)} m, capătul coboară cu <b className="num">{num(len * slope, (len * slope) % 1 ? 1 : 0)} cm</b>. Atât loc îți trebuie în podea.</p></div>
    </div>
  </div>
}
