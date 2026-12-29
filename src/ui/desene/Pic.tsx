import type { Pics } from './macheta.tsx'
import './pic.css'

/** `value` e estimarea din clipa asta, iar `answer` apare după ce ai răspuns. */
export interface PicProps { name: string; value?: number; answer?: number }
/** Fiecare modul își ține desenele în fișierul lui, exportate ca `pics`. Un nume nu se repetă în alt fișier: verifică `platite.test.ts`. */
export const FILES = Object.values(import.meta.glob<{ pics?: Pics }>(['./*.tsx', '!./Pic.tsx'], { eager: true })).map(f => f.pics ?? {})
const ALL: Pics = Object.assign({}, ...FILES)
/** Desenul unui pas de lecție. */
export const Pic = (p: PicProps) => ALL[p.name]?.(p) ?? null
