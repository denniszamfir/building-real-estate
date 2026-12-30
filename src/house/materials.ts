import { invalidate } from '@react-three/fiber'
import * as THREE from 'three'
import type { Texture } from '../content/types.ts'
import { metalRoof, type HouseParams, type InteriorStyle } from '../engine/params.ts'
import type { Photo } from '../lib/credite.ts'
import { PHOTO, photoImage, textureCanvas, TILE_M } from '../lib/textures.ts'
import { BETOANE, scaleOf, type Mat } from './build.ts'

interface Look { color?: string; map?: Texture; rough?: number; metal?: number; bump?: number; rot?: boolean; opacity?: number; /** altă fotografie decât cea a texturii `map`, la scara din UV_M */ photo?: Photo }

export const INTERIORS: Record<InteriorStyle, { floor: Look; wallpaint: string; joinery: Look; fabric: string; fabric2: string; accent: string; note: string }> = {
  scandinav: { floor: { map: 'parquet', color: '#fff3df' }, wallpaint: '#f6f5f1', joinery: { map: 'wood', color: '#fff2dc' }, fabric: '#c3c9cb', fabric2: '#e8e5dd', accent: '#e2b23f', note: 'Lemn deschis, mult alb, un singur accent.' },
  japandi: { floor: { map: 'parquet', color: '#e6dccd' }, wallpaint: '#ebe6dc', joinery: { map: 'wood', color: '#cdb59a' }, fabric: '#cfc8bb', fabric2: '#b9ac97', accent: '#4c5a4d', note: 'Mobilă joasă, puține obiecte, texturi naturale.' },
  cald: { floor: { map: 'parquet', color: '#c4a78c' }, wallpaint: '#e9dccb', joinery: { map: 'wood', color: '#93705a' }, fabric: '#b76a48', fabric2: '#d8c0a4', accent: '#7a2e22', note: 'Nuc, teracotă, lumină joasă și caldă.' },
  grafic: { floor: { map: 'screed', color: '#d9d9d6' }, wallpaint: '#f7f7f5', joinery: { color: '#2a2d2f' }, fabric: '#3d4245', fabric2: '#c9ccce', accent: '#ffce2e', note: 'Beton, negru mat, o singură culoare tare.' },
}

const BASE: Partial<Record<Mat, Look>> = {
  steel: { color: '#8c9296', rough: 0.38, metal: 0.85 }, frame: { color: '#33373a', rough: 0.5 }, plinth: { map: 'plaster', color: '#74787a' },
  // mai închis decât tabla, ca falțul să se vadă și privit din față
  seam: { color: '#0d0f10', rough: 0.5, metal: 0.4 },
  fieldstone: { map: 'stone', photo: 'piatra-stivuita', bump: 3 }, chimney: { map: 'stone', photo: 'piatra-rustica', bump: 3 },
  mullion: { color: '#101213', rough: 0.5, metal: 0.3 },
  wire: { color: '#ff9a1f' }, cold: { color: '#4d8fd6' }, hot: { color: '#e2472b' }, drain: { color: '#8b9298' }, heat: { color: '#ff5a24' }, 'air-in': { color: '#79b8e6' }, 'air-out': { color: '#e8a96a' },
  device: { color: '#f2f3f2', rough: 0.45 }, ceramic: { color: '#f5f5f2', rough: 0.3 }, door: { color: '#e9e6df', rough: 0.6 }, deck: { map: 'wood', color: '#c9b49c', bump: 1 }, lining: { map: 'wood', color: '#e0a878', rough: 0.7, bump: 1 }, wood: { map: 'wood', color: '#f4e6d2' },
  grass: { map: 'concrete', color: '#a9b69a', rough: 1 }, leaf: { color: '#76836a', rough: 1 }, worktop: { color: '#cfccc4', rough: 0.35 }, string: { color: '#f04a24' }, wetfloor: { map: 'tile', color: '#ffffff', rough: 0.45 }, reinforced: { map: 'reinforced' },
}
/** Culoarea feței tăiate în secțiune. */
const CUT: Partial<Record<Mat, string>> = { hollowbrick: '#a94f31', bca: '#c9ccc7', osb: '#a77c42', concrete: '#565b5e', eps: '#f4f6f7', mineralwool: '#d1b552', cellulose: '#b5b3a8', xps: '#ee9b5c', wood: '#a97842', lining: '#b9783f', deck: '#a97842', facade: '#3a3e40', soil: '#5f4a3a', sand: '#cfb176', gravel: '#77736c', grass: '#6f7d57', wallpaint: '#f3f1ec', screed: '#aeaba3', plinth: '#3a3e40', joinery: '#8b7159', door: '#d8d4cb', fabric: '#a59c8b', ceramic: '#e4e4e0', membrane: '#24282a', roofing: '#2f3335', seam: '#2f3335', mullion: '#101213', fieldstone: '#857b70', chimney: '#8d8678', stone: '#a49e94', leaf: '#5f6b54' }

export function look(mat: Mat, p: HouseParams): Look {
  const i = INTERIORS[p.interior]
  switch (mat) {
    case 'facade': return { alb: { map: 'plaster', color: '#f7f5f0' }, grafit: { map: 'plaster', color: '#4c5153' }, lemn: { map: 'wood', color: '#cbb298', rot: true, bump: 1.4 }, caramida: { map: 'brick', color: '#f2ddd0', bump: 2 } }[p.facade] as Look
    case 'roofing': return metalRoof(p) ? { color: '#23272a', rough: 0.42, metal: 0.55 } : p.roof === 'o-apa' ? { map: 'metal', color: '#a9afb3', rough: 0.45, metal: 0.4 } : p.facade === 'alb' || p.facade === 'lemn' ? { map: 'rooftile', bump: 3 } : { map: 'rooftile', color: '#e9b498', bump: 3 }
    case 'floor': return { rough: 0.55, ...i.floor }
    case 'wallpaint': return { color: i.wallpaint, rough: 0.95 }
    case 'joinery': return { rough: 0.6, ...i.joinery }
    case 'fabric': return { map: 'textile', color: i.fabric, rough: 1 }
    case 'fabric2': return { map: 'textile', color: i.fabric2, rough: 1 }
    case 'accent': return { color: i.accent, rough: 0.7 }
  }
  return BASE[mat] ?? { map: BETOANE.includes(mat) ? 'concrete' : mat as Texture, bump: 1.5 }
}

const texCache = new Map<string, THREE.Texture>()
/** Pornește de la desen; fotografia îi ia locul prima dată când textura chiar se vede, deci straturile ascunse nu descarcă nimic. */
function tex(name: Texture, mat: Mat, rot = false, srgb = true, own?: Photo) {
  const rep = own ? 1 : scaleOf(mat) / TILE_M[name], id = `${own ?? name}/${rep}/${rot}/${srgb}`, photo = own ?? PHOTO[name]
  let t = texCache.get(id)
  if (!t) {
    const n = t = new THREE.CanvasTexture(textureCanvas(name)); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; t.repeat.set(rep, rep)
    if (srgb) t.colorSpace = THREE.SRGBColorSpace
    if (rot) t.rotation = Math.PI / 2
    if (photo) n.onUpdate = () => { n.onUpdate = null; photoImage(photo).then(im => { n.dispose(); n.image = im as never; n.needsUpdate = true; invalidate() }, () => {}) }
    texCache.set(id, t)
  }
  return t
}

const GLOW: Partial<Record<Mat, string>> = { wire: '#ffb12e', cold: '#58a8ff', hot: '#ff4a2a', drain: '#b9c3ca', heat: '#ff5a24', 'air-in': '#7cc6ff', 'air-out': '#ffb878', device: '#ffffff', accent: '#ffd76a', steel: '#9fb0ba' }

export function solid(mat: Mat, p: HouseParams): THREE.Material {
  if (mat === 'pane') return new THREE.MeshPhysicalMaterial({ color: '#9fb9c4', roughness: 0.04, metalness: 0.1, transparent: true, opacity: 0.34, envMapIntensity: 1.6 })
  const l = look(mat, p)
  return new THREE.MeshStandardMaterial({
    color: l.color ?? '#ffffff', map: l.map ? tex(l.map, mat, l.rot, true, l.photo) : null, bumpMap: l.map && l.bump ? tex(l.map, mat, l.rot, false, l.photo) : null, bumpScale: l.bump ?? 1,
    roughness: l.rough ?? 0.9, metalness: l.metal ?? 0,
  })
}
/** Piesa despre care e vorba în lecție. */
export const SUN = '#ffc21f'
export const sunny = () => new THREE.MeshStandardMaterial({ color: SUN, roughness: 0.6, emissive: '#ff9d00', emissiveIntensity: 0.12 })
/** Secțiunea se umple cu stencil: fețele din spate adună, cele din față scad, iar unde rămâne ceva planul de tăiere trece prin corp. */
export const count = (side: typeof THREE.FrontSide | typeof THREE.BackSide) => {
  const op = side === THREE.BackSide ? THREE.IncrementWrapStencilOp : THREE.DecrementWrapStencilOp
  return new THREE.MeshBasicMaterial({ side, colorWrite: false, depthWrite: false, depthTest: false, stencilWrite: true, stencilFunc: THREE.AlwaysStencilFunc, stencilFail: op, stencilZFail: op, stencilZPass: op })
}
/** Fața tăiată stă chiar în planul de tăiere, deci nu are cu ce strat vecin să se bată. */
export const cut = (mat: Mat, on = false) => new THREE.MeshBasicMaterial({ color: on ? SUN : CUT[mat] ?? (BETOANE.includes(mat) ? CUT.concrete : '#8d9194'), toneMapped: false, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -4, stencilWrite: true, stencilFunc: THREE.NotEqualStencilFunc, stencilRef: 0 })
/** Aceeași culoare, pentru interiorul unui corp care încă se ridică (vezi site.ts). */
export const core = (mat: Mat) => new THREE.Color(CUT[mat] ?? (BETOANE.includes(mat) ? CUT.concrete : '#8d9194'))
/** Unde două corpuri se întrepătrund, se vede cel desenat ultimul: zidul peste vopseaua care îl îmbracă, betonul peste zid, fierul peste beton. */
const CUT_ORDER: string[] = ['teren', 'capac', 'trasare', 'mobilier', 'finisaje', 'izolatie', 'acoperis', 'pereti', 'plansee', 'fundatie', 'structura', 'ferestre', 'electric', 'sanitare', 'incalzire', 'ventilatie']
export const cutOrder = (layer: string, mat: Mat) => 1 + CUT_ORDER.indexOf(layer) * 4 + (['soil', 'sand', 'gravel', 'mineralwool'].includes(mat) ? 0 : mat === 'steel' ? 2 : 1)
export const ghost = () => new THREE.MeshBasicMaterial({ color: '#9fc3d8', transparent: true, opacity: 0.045, depthWrite: false, side: THREE.DoubleSide, toneMapped: false })
export const glow = (mat: Mat, on: boolean) => new THREE.MeshBasicMaterial({ color: GLOW[mat] ?? '#cfd8dc', transparent: !on, opacity: on ? 1 : 0.16, toneMapped: false })
