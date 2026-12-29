import { describe, expect, it } from 'vitest'
import { lessonById } from '../content/index.ts'
import type { ModuleId } from '../content/types.ts'
import { find, marks, TERMS, textsOf } from './termeni.ts'

const got = (text: string, m: ModuleId) => find(text, m).map(h => text.slice(h.start, h.end))

describe('termenii din lecții', () => {
  it('îi găsește și la alte forme', () => {
    expect(got('**Extrasul de carte funciară** arată servituți, iar POT și CUT vin din certificatul de urbanism.', 'teren')).toEqual(['Extrasul de carte funciară', 'servituți', 'POT', 'CUT', 'certificatul de urbanism'])
    expect(got('Tălpile continue stau sub adâncimea de îngheț. Raportul apă/ciment contează.', 'fundatie')).toEqual(['Tălpile continue', 'adâncimea de îngheț', 'Raportul apă/ciment'])
  })
  it('nu confundă cuvinte asemănătoare', () => {
    expect(got('Pot face etaj până la tocmeală? Pană nu.', 'teren')).toEqual([])
    expect(got('Un lot cu front lat, o priză și un corp de iluminat, după plan.', 'teren')).toEqual([])
    expect(got('Pe hârtie costă o radieră. Scara e în formă de U.', 'proiect')).toEqual([])
    expect(got('Corpuri de iluminat deasupra', 'interior')).toEqual([])
  })
  it('alege definiția capitolului', () => {
    const def = (m: ModuleId) => marks(m, { before: ['Coloana casei'] }).inline.get('Coloana casei')![0].def
    expect(def('electric')).toContain('Cablul'); expect(def('sanitare')).toContain('Țeav')
  })
  it('explică fiecare termen o singură dată, la prima apariție', () => {
    const m = marks('teren', { before: ['POT și CUT'], buttons: ['Ceri POT și studiu geotehnic'], after: ['CUT și antecontract'] })
    expect(m.inline.get('POT și CUT')!.map(h => h.term)).toEqual(['POT', 'CUT'])
    expect(m.chips.map(c => c.term)).toEqual(['Studiu geotehnic'])
    expect(m.inline.get('CUT și antecontract')!.map(h => h.term)).toEqual(['Antecontract'])
  })
  it('cele patru cuvinte care lipseau sunt în dicționar', () => { for (const t of ['Extras de carte funciară', 'Antecontract', 'Studiu geotehnic', 'Plan topografic']) expect(TERMS.some(x => x.term === t)).toBe(true) })
  it('la teren, POT și CUT se explică acolo unde apar prima dată', () => {
    const s = lessonById('teren-alegere-si-geotehnic')!.steps[1], all = [...marks('teren', textsOf(s)).inline.values()].flat().map(h => h.term)
    expect(all).toEqual(expect.arrayContaining(['POT', 'CUT', 'Extras de carte funciară', 'Certificat de urbanism', 'Studiu geotehnic', 'Servitute']))
  })
})
