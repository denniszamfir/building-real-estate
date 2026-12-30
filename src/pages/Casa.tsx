import { ArrowCounterClockwise, ArrowRight, BookOpen, Cube, DiceFive, House, Lightning, Pause, Play, Ruler, SquareSplitVertical, Stack } from '@phosphor-icons/react'
import { useEffect, useMemo, useRef, useState } from 'react'
import energie from '../content/energie.json'
import { moduleOf } from '../content/index.ts'
import { estimate, LAMBDA, WALL_T } from '../engine/estimate.ts'
import { LABELS, LIMITS, metalRoof, STYLE_SET, styleOf, STYLES, type Annex, type CoverType, type FacadeType, type HeatingType, type HouseStyle, type InsulationType, type InteriorStyle, type RoofType, type WallType } from '../engine/params.ts'
import { phasesFor } from '../engine/phases.ts'
import { makePlan } from '../engine/plan.ts'
import HouseScene, { type View } from '../house/HouseScene.tsx'
import { viewFor } from '../house/view.ts'
import { INTERIORS } from '../house/materials.ts'
import { Plan2D } from '../house/Plan2D.tsx'
import { nextLesson } from '../lib/drum.ts'
import { calm } from '../lib/motion.ts'
import { href } from '../lib/router.ts'
import { useStore } from '../lib/store.ts'
import { Big, Button, IconButton, LinkButton, num, Pills, Slider, Swatch, Switch, Thermal } from '../ui/kit.tsx'
import './casa.css'

type Mode = View | 'plan'
const VIEWS: { value: Mode; label: string; icon: typeof House }[] = [
  { value: 'exterior', label: 'Exterior', icon: House }, { value: 'desfacuta', label: 'Desfăcută', icon: Stack }, { value: 'sectiune', label: 'Secțiune', icon: SquareSplitVertical }, { value: 'interior', label: 'Interior', icon: Cube },
  { value: 'raze', label: 'Raze X', icon: Lightning }, { value: 'plan', label: 'Plan cotat', icon: Ruler },
]
const TABS = ['Formă', 'Pereți', 'Energie', 'Interior'] as const
const opts = <T extends string>(l: Record<T, string>) => (Object.keys(l) as T[]).map(value => ({ value, label: l[value] }))
/** Sistemele din energie.json, după id. */
const SYSTEM_ID: Record<HeatingType, RegExp> = { pompa: /aer-apa/, gaz: /gaz/, peleti: /peleti/, electric: /electric/ }

export default function Casa({ onDark }: { onDark: (d: boolean) => void }) {
  const { params: p, set, generate, back, past, done, at: saved } = useStore()
  const phases = useMemo(() => phasesFor(p), [p.wall, p.ventilation, p.floors]), last = phases.length - 1
  const intro = useRef(!calm() && !sessionStorage.getItem('intro')).current
  const [step, setStep] = useState(intro ? 0 : last), [playing, setPlaying] = useState(intro), [explain, setExplain] = useState(false), [hold, setHold] = useState(false), [take, setTake] = useState(0)
  const [mode, setMode] = useState<Mode>('exterior'), [cutAt, setCut] = useState(0.5), [level, setLevel] = useState(0), [ceiling, setCeiling] = useState(false), [tab, setTab] = useState<(typeof TABS)[number]>('Formă')
  const at = Math.min(step, last), phase = phases[at], lv = Math.min(level, p.floors - 1), dark = mode === 'raze'
  // terasa are tavan drept, deci nu are ce arăta
  const vault = mode === 'interior' && ceiling && p.roof !== 'terasa', levels = [...(p.floors === 2 ? [{ value: 0, label: 'Parter' }, { value: 1, label: 'Etaj' }] : [{ value: 0, label: 'Parter' }]), ...(mode === 'interior' && p.roof !== 'terasa' ? [{ value: 2, label: 'Tavan' }] : [])]
  const plan = useMemo(() => makePlan(p), [p]), e = useMemo(() => estimate(p, plan), [p, plan])

  useEffect(() => { onDark(dark) }, [dark, onDark])
  useEffect(() => {
    if (!playing || hold) return
    if (at >= last) { const t = setTimeout(() => { setPlaying(false); setMode('exterior'); setExplain(false); try { sessionStorage.setItem('intro', '1') } catch { /* fără stocare */ } }, explain ? 2200 : 500); return () => clearTimeout(t) }
    // intro-ul trece repede peste etape; „Construiește” se oprește la fiecare
    const t = setTimeout(() => { const n = at + 1; setStep(n); if (explain) setMode(viewFor(phases[n].layer)) }, explain ? 4000 : 430)
    return () => clearTimeout(t)
  }, [playing, hold, at, last, explain, phases])
  const pick = (i: number) => { setPlaying(false); setExplain(true); setTake(n => n + 1); setStep(i); setMode(viewFor(phases[i].layer)) }
  const play = () => { setHold(false); if (playing) return setPlaying(false); setExplain(true); if (at >= last) { setStep(0); setMode('exterior') } setPlaying(true) }

  const sys = energie.sisteme.find(s => SYSTEM_ID[p.heating].test(s.id) && !/sol/.test(s.id))
  const perKwh = sys ? sys.leiPeKwhIntrat / (p.heating === 'pompa' && !p.floorHeating ? sys.randament * 0.82 : sys.randament) : 0
  const lossSum = e.losses.reduce((s, l) => s + l.wPerK, 0), worst = [...e.losses].sort((a, b) => b.wPerK - a.wPerK)[0]
  const order = phases.map(f => f.layer as string), spent = e.costs.filter(c => order.indexOf(c.layer) <= at).reduce((s, c) => s + c.lei, 0)
  const module = moduleOf(phase.module), weeks = phases.slice(0, at + 1).reduce((s, f) => s + f.weeks, 0)
  // până termină prima lecție, omul află aici ce e Prispa și de unde începe
  const todo = nextLesson(done, saved), start = Object.keys(done).length ? null : todo
  // ce lecție deschide legătura de lângă „Construiește”: etapa arătată sau, când șantierul stă, următoarea lecție
  const learn = explain ? { to: module.lessons[0] ? href('lectie', module.lessons[0].id) : href('lectii'), text: `Învață: ${module.title.toLowerCase()}` } : start ? null : todo ? { to: href('lectie', todo.id), text: `Următoarea lecție: ${todo.title}` } : { to: href('lectii'), text: 'Toate lecțiile' }
  const [lo, hi] = LIMITS.width(p.floors), [pl, ph] = LIMITS.pitch(p.roof)

  return (
    <main className="casa">
      <div className="casa__scene">
        {mode === 'plan'
          ? <div className="casa__plan"><Plan2D params={p} level={lv} /></div>
          : <HouseScene params={p} upTo={phase.layer} view={mode} focus={explain ? phase.layer : null} take={take} cutAt={cutAt} level={vault ? p.floors - 1 : lv} vault={vault} nav inset={{ left: 348, right: 376, top: start ? 156 : 84, bottom: mode === 'desfacuta' ? 280 : 206 }} />}
      </div>

      {start && mode !== 'plan' && <section className="casa__start" aria-label="De unde începi">
        <p>Prispa te învață cum se construiește o casă, de la teren la mobilă.</p>
        <LinkButton className="peekbtn" href={href('lectie', start.id)}>{saved[start.id] ? 'Continuă lecția' : 'Începe prima lecție'}<ArrowRight size={17} weight="bold" /></LinkButton>
      </section>}

      <section className="casa__left" aria-label="Setările casei">
        <div className="casa__title">
          <h1>Casa {p.seed}</h1>
          <p className="small">{p.floors === 2 ? 'Parter și etaj' : 'Doar parter'}, {plan.rooms.filter(r => r.kind === 'dormitor').length} dormitoare, {LABELS.roof[p.roof].toLowerCase()}</p>
          <div className="casa__gen"><Button kind="soft" onClick={() => { generate(); setExplain(false); setPlaying(false); setStep(99); setMode(m => (m === 'plan' || m === 'desfacuta' ? m : 'exterior')) }}><DiceFive size={20} />Generează altă casă</Button><IconButton label="Înapoi la casa anterioară" disabled={!past.length} onClick={back}><ArrowCounterClockwise size={19} /></IconButton></div>
        </div>
        <div className="panel glass casa__config">
          <div className="casa__tabs" role="tablist" aria-label="Ce modifici">{TABS.map(t => <button key={t} role="tab" aria-selected={t === tab} onClick={() => setTab(t)}>{t}</button>)}</div>
          <div role="tabpanel" className="casa__fields">
            {tab === 'Formă' && <>
              <Pills<HouseStyle | ''> small label="Stilul casei" value={styleOf(p) ?? ''} options={opts<HouseStyle>(STYLES)} onChange={s => { if (s && s !== styleOf(p)) { set(STYLE_SET[s]); setMode('exterior') } }} />
              <Pills small label="Niveluri" value={p.floors} options={[{ value: 1, label: 'Parter' }, { value: 2, label: 'Cu etaj' }]} onChange={floors => set({ floors: floors as 1 | 2 })} />
              <Slider label="Lungime" unit="m" value={p.width} min={lo} max={hi} step={0.2} onChange={width => set({ width })} />
              <Slider label="Lățime" unit="m" value={p.depth} min={LIMITS.depth[0]} max={LIMITS.depth[1]} step={0.2} onChange={depth => set({ depth })} />
              <Pills small label="Acoperiș" value={p.roof} options={opts<RoofType>(LABELS.roof)} onChange={roof => set({ roof, pitch: roof === 'o-apa' ? 10 : 36 })} />
              {p.roof !== 'terasa' && <Slider label="Panta acoperișului" value={p.pitch} min={pl} max={ph} format={v => `${v}°`} onChange={pitch => set({ pitch })} />}
              {(p.roof === 'doua-ape' || p.roof === 'patru-ape') && <Pills small label="Învelitoarea" value={p.cover} options={opts<CoverType>(LABELS.cover)} onChange={cover => set({ cover })} />}
              {metalRoof(p) && p.roof === 'doua-ape' && <Switch label="Tabla coboară pe pereții lungi" on={p.coverDown} onChange={coverDown => set({ coverDown })} />}
              {p.roof === 'doua-ape' && <Switch label="Fronton din sticlă" on={p.gableGlass} onChange={gableGlass => { set({ gableGlass }); if (gableGlass) setMode('exterior') }} />}
              <Switch label="Terasă cât lungimea casei" on={p.terrace} onChange={terrace => { set({ terrace }); if (terrace) setMode('exterior') }} />
              {p.floors === 2 && <Switch label="Balcon acoperit la etaj" on={p.balcony} onChange={balcony => { set({ balcony }); if (balcony) setMode('exterior') }} />}
              <Pills small label="Anexă" value={p.annex} options={opts<Annex>(LABELS.annex)} onChange={annex => set({ annex })} />
            </>}
            {tab === 'Pereți' && <>
              <Pills small label="Zidul" value={p.wall} options={opts<WallType>(LABELS.wall)} onChange={wall => set({ wall })} />
              <div className="casa__wall" role="img" aria-label="Straturile peretelui, de afară spre interior">
                <Swatch texture={p.facade === 'lemn' ? 'wood' : p.facade === 'caramida' ? 'brick' : 'plaster'} size={90} style={{ flex: '0 0 12px' }} />
                <Swatch texture={p.insulation === 'eps' ? 'eps' : p.insulation === 'vata' ? 'mineralwool' : 'cellulose'} size={90} style={{ flex: `${p.insulationCm} 0 0` }} />
                <Swatch texture={p.wall === 'caramida' ? 'hollowbrick' : p.wall === 'bca' ? 'bca' : 'clt'} size={110} style={{ flex: `${WALL_T[p.wall] * 100} 0 0` }} />
                <Swatch texture="plaster" size={90} style={{ flex: '0 0 7px' }} />
              </div>
              <p className="small casa__u"><span>U = <b className="num">{num(e.uWall, 2)}</b> W/m²K</span><a href={href('lab', 'perete')}>Strat cu strat</a></p>
              <Pills small label="Izolația" value={p.insulation} options={opts<InsulationType>(LABELS.insulation)} onChange={insulation => set({ insulation })} />
              <Slider label="Grosimea izolației" unit="cm" value={p.insulationCm} min={5} max={30} step={1} onChange={insulationCm => set({ insulationCm })} />
              <Pills small label="Fațada" value={p.facade} options={opts<FacadeType>(LABELS.facade)} onChange={facade => set({ facade })} />
              <Switch label="Volum și coș din piatră" on={p.stone} onChange={stone => { set({ stone }); if (stone) setMode('exterior') }} />
            </>}
            {tab === 'Energie' && <>
              <Slider label="Cât de multă sticlă" value={p.glazing} min={0.2} max={1} step={0.05} format={() => `${num(e.windowArea)} m²`} onChange={glazing => set({ glazing })} />
              <Pills small label="Sursa de căldură" value={p.heating} options={opts<HeatingType>(LABELS.heating)} onChange={heating => set({ heating })} />
              <Switch label="Încălzire în pardoseală" on={p.floorHeating} onChange={floorHeating => set({ floorHeating })} />
              <Switch label="Ventilație cu recuperare" on={p.ventilation} onChange={ventilation => set({ ventilation })} />
              <p className="small mute">{p.heating === 'pompa' && !p.floorHeating ? 'Pompa de căldură merge mai greu cu radiatoare mici: apa trebuie să fie mai fierbinte.' : p.ventilation ? 'Recuperatorul păstrează căldura din aerul pe care îl dai afară.' : 'Fără ventilație deschizi geamul, iar căldura iese odată cu aerul.'}</p>
            </>}
            {tab === 'Interior' && <>
              <Pills small label="Stilul" value={p.interior} options={opts<InteriorStyle>(LABELS.interior)} onChange={interior => { set({ interior }); setStep(99); setMode('interior') }} />
              <div className="casa__palette">{[INTERIORS[p.interior].wallpaint, INTERIORS[p.interior].fabric2, INTERIORS[p.interior].fabric, INTERIORS[p.interior].joinery.color, INTERIORS[p.interior].accent].map((c, i) => <i key={i} style={{ background: c, flexGrow: [6, 2, 2, 1.4, 0.6][i] }} />)}</div>
              <p className="small">{INTERIORS[p.interior].note}</p><p className="small mute">Banda de sus arată proporția: mult neutru, puțin accent. De aceea o cameră pare liniștită.</p>
            </>}
          </div>
        </div>
      </section>

      <aside className="casa__right" aria-label="Cifrele casei">
        <div className="casa__area"><Big value={e.usable} dec={1} unit="m² utili" size="l" /></div>
        <Thermal heat={(e.kwhPerM2 - 18) / 70} className="casa__heat">
          <h2>Căldura de care are nevoie</h2>
          <Big value={e.kwhPerM2} dec={0} unit="kWh/m² pe an" />
          <ul>{e.losses.map(l => <li key={l.id}><span>{l.label}</span><i><b style={{ width: `${(l.wPerK / worst.wPerK) * 100}%` }} /></i><span className="num">{num((l.wPerK / lossSum) * 100)}%</span></li>)}</ul>
          <p>Cel mai mult pierde prin {({ pereti: 'pereți', acoperis: 'acoperiș', pardoseala: 'pardoseală', ferestre: 'ferestre', aer: 'aerul schimbat' })[worst.id]}.{perKwh > 0 && <> Încălzirea ar costa cam <b className="num">{num(Math.round((e.kwhYear * perKwh) / 100) * 100)} lei</b> pe an.</>}</p>
        </Thermal>
        <div className="panel glass casa__cost">
          <h2>Cost estimat</h2>
          <Big value={e.total / 1e6} dec={2} unit="mil. lei" size="s" /><span className="small mute">orientativ, 2026</span>
          <div className="casa__bar" aria-hidden="true">{e.costs.map(c => <i key={c.layer} title={c.label} className={order.indexOf(c.layer) <= at ? (c.layer === phase.layer && explain ? 'is-now' : 'is-on') : ''} style={{ flexGrow: c.lei }} />)}</div>
          <p className="small">{explain ? <>{phase.name}: <b className="num">{num((e.costs.find(c => c.layer === phase.layer)?.lei ?? 0) / 1000)} mii</b>. Până aici, {num((spent / e.total) * 100)}%.</> : <>Cu mobilă, fără teren. {e.outdoor.length ? 'Fără mobilă, cam' : 'Doar construcția, la cheie, e cam'} {num(Math.round(e.perM2 / 50) * 50)} lei/m².</>}</p>
          {!explain && e.outdoor.length > 0 && <p className="small casa__outdoor">{e.outdoor.map(o => <span key={o.id}>{o.label}: <b className="num">{num(o.lei / 1000)} mii</b> </span>)}</p>}
        </div>
      </aside>

      <div className="casa__views">
        {mode === 'sectiune' && <div className="glass casa__extra"><Slider label="Mută tăietura" value={cutAt} min={0.06} max={0.98} step={0.01} format={() => ''} onChange={setCut} /></div>}
        {(mode === 'interior' || mode === 'plan') && levels.length > 1 && <Pills small label="Nivel" value={vault ? 2 : lv} options={levels} onChange={v => { setCeiling(v === 2); if (v < 2) setLevel(v) }} />}
        <div className="pills pills--bar glass" role="radiogroup" aria-label="Vedere">{VIEWS.map(v => <button key={v.value} role="radio" aria-checked={mode === v.value} className="pill" onClick={() => { setMode(v.value); setPlaying(false) }}><v.icon size={18} />{v.label}</button>)}</div>
      </div>

      <section className="casa__time glass" aria-label="Etapele construcției">
        <div className="casa__phase">
          <h2>{explain ? phase.name : 'Cum se face casa asta?'}</h2>
          <p className="small">{explain ? phase.line : 'Pornește șantierul sau apasă pe o etapă. Casa se desface și îți arată ce e în ea.'}</p>
        </div>
        <div className="casa__track">
          <div className="casa__trackhead">
            <Button kind={playing && explain ? 'line' : start ? 'soft' : 'solid'} onClick={play}>{playing && explain ? <Pause size={17} weight="fill" /> : <Play size={17} weight="fill" />}{playing && explain ? 'Oprește' : 'Construiește'}</Button>
            {/* cât timp mouse-ul sau tastatura e pe legătură, șantierul așteaptă: altfel lecția s-ar schimba sub deget */}
            {learn && <span className="casa__learn" onPointerEnter={() => setHold(true)} onPointerLeave={e => setHold(!!e.currentTarget.querySelector(':focus-visible'))} onFocus={() => setHold(true)} onBlur={e => setHold(e.currentTarget.matches(':hover'))}><LinkButton kind="line" href={learn.to}><BookOpen size={18} /><span>{learn.text}</span></LinkButton></span>}
            <span className="small mute num casa__week">Săptămâna {weeks} din {phases.reduce((s, f) => s + f.weeks, 0)}</span>
          </div>
          <ol className="casa__ruler">{phases.map((f, i) => <li key={f.layer} className={i < at ? 'is-past' : i === at ? 'is-now' : ''}><button onClick={() => pick(i)} aria-current={i === at ? 'step' : undefined}><span>{f.name}</span></button></li>)}</ol>
        </div>
      </section>
    </main>
  )
}
