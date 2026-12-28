import { describe, expect, it } from 'vitest'
import { trimite } from './trimite.ts'

const URL = 'https://exemplu.ro/#lectie-pereti-caramida-sau-bca'
const eroare = (name: string) => Object.assign(new Error(name), { name })

describe('trimite linkul de pe telefon', () => {
  it('deschide meniul de trimitere al telefonului, cu linkul întreg', async () => {
    let dat: unknown
    expect(await trimite(URL, { share: async d => { dat = d } })).toBe('trimis')
    expect(dat).toEqual({ title: 'Prispa', url: URL })
  })
  it('nu copiază nimic dacă omul închide meniul', async () => {
    let copiat = ''
    expect(await trimite(URL, { share: async () => { throw eroare('AbortError') }, clipboard: { writeText: async t => { copiat = t } } })).toBe('renuntat')
    expect(copiat).toBe('')
  })
  it('copiază linkul când telefonul nu are meniu sau meniul dă eroare', async () => {
    let copiat = ''
    const clipboard = { writeText: async (t: string) => { copiat = t } }
    expect(await trimite(URL, { clipboard })).toBe('copiat')
    expect(copiat).toBe(URL)
    expect(await trimite(URL, { share: async () => { throw eroare('NotAllowedError') }, clipboard })).toBe('copiat')
  })
  it('spune când nu merge nimic, ca pagina să arate linkul', async () => {
    expect(await trimite(URL, {})).toBe('de-mana')
    expect(await trimite(URL, { clipboard: { writeText: async () => { throw eroare('NotAllowedError') } } })).toBe('de-mana')
  })
})
