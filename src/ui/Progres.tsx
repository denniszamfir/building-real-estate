import { DownloadSimple, UploadSimple } from '@phosphor-icons/react'
import { useRef, useState } from 'react'
import { LESSONS } from '../content/index.ts'
import { fileName, MAX_BYTES, read, write, type Saved } from '../lib/progres.ts'
import { useStore } from '../lib/store.ts'
import { Button } from './kit.tsx'
import './progres.css'

const lessons = (done: Saved['done']) => { const n = LESSONS.filter(l => done[l.id]).length; return n === 1 ? 'o lecție terminată' : `${n} lecții terminate` }

/** Progresul stă doar în browser; de aici îl duci pe alt calculator, printr-un fișier. */
export function Progres() {
  const { done, cards, at, restore } = useStore(), input = useRef<HTMLInputElement>(null), head = useRef<HTMLElement>(null)
  const [say, setSay] = useState<{ text: string; bad?: boolean } | null>(null), [found, setFound] = useState<Saved | null>(null)

  const save = () => {
    const url = URL.createObjectURL(new Blob([write(useStore.getState())], { type: 'application/json' })), a = document.createElement('a')
    a.href = url; a.download = fileName(); a.click(); setTimeout(() => URL.revokeObjectURL(url), 1000)
    setFound(null); setSay({ text: `Fișierul „${a.download}” e la descărcări. Copiază-l pe celălalt calculator și încarcă-l acolo, tot de aici.` })
  }
  /** butoanele de confirmare dispar, deci tastatura se întoarce la titlu */
  const back = () => head.current?.focus()
  const load = (s: Saved) => { restore(s); setFound(null); setSay({ text: `Gata. Ai din nou ${lessons(s.done)} și casa ta.` }); back() }
  const pick = async (file?: File) => {
    if (!file) return
    setFound(null)
    const r = read(file.size > MAX_BYTES ? '' : await file.text().catch(() => ''))
    if (!r.ok) return setSay({ text: `${r.why} Progresul de aici a rămas la fel.`, bad: true })
    if (![done, cards, at].some(x => Object.keys(x).length)) return load(r.saved)
    setSay(null); setFound(r.saved)
  }

  return <details className="progres">
    <summary ref={head}>Mută progresul pe alt calculator</summary>
    <div className="progres__in glass">
      {!found && !say && <p>Progresul se păstrează doar în browserul ăsta. Îl salvezi într-un fișier și îl încarci pe celălalt calculator.</p>}
      <div role="status">
        {say && <p className={say.bad ? 'progres__bad' : ''}>{say.text}</p>}
        {found && <p><b>Fișierul are {lessons(found.done)}.</b> Aici ai {lessons(done)}. Dacă îl încarci, el ia locul progresului și al casei de aici.</p>}
      </div>
      <div className="progres__acts">
        {found && <><Button onClick={() => load(found)}>Înlocuiește</Button><Button autoFocus kind="line" onClick={() => { setFound(null); back() }}>Renunță</Button></>}
        <Button hidden={!!found} kind="soft" onClick={save}><DownloadSimple size={18} />Salvează fișierul</Button>
        <Button hidden={!!found} kind="soft" onClick={() => input.current?.click()}><UploadSimple size={18} />Încarcă un fișier</Button>
        <input ref={input} type="file" accept=".json,application/json" hidden aria-label="Fișierul cu progresul" onChange={e => { void pick(e.target.files?.[0]); e.target.value = '' }} />
      </div>
    </div>
  </details>
}
