import { describe, expect, it } from 'vitest'
import { COMPARISONS, LESSONS, MATERIALS, PAID } from '../content/index.ts'
import { LABS } from '../content/types.ts'
import { BASE, SITE } from './adresa.ts'
import { metaOf, PAGINI } from './pagini.ts'
import { href, parseHash, parsePath } from './router.ts'

describe('adresele', () => {
  it('site-ul are „/” la capăt', () => { expect(SITE.endsWith('/')).toBe(true) })
  it('fiecare adresă duce înapoi la pagina ei', () => {
    expect(parsePath(href('lectie', 'pereti-caramida'))).toEqual({ page: 'lectie', id: 'pereti-caramida' })
    expect(parsePath(href('casa'))).toEqual({ page: 'casa' })
    expect(parsePath(href('preturi'))).toEqual({ page: 'preturi' })
    expect(parsePath(BASE)).toEqual({ page: 'start' })
    expect(parsePath(`${BASE}lab/perete`)).toEqual({ page: 'lab', id: 'perete' })
    expect(parsePath(`${BASE}lectii/index.html`)).toEqual({ page: 'lectii' })
    expect(parsePath(`${BASE}nu-exista/asa/ceva/`)).toEqual({ page: 'start' })
  })
  it('linkurile vechi cu # duc la aceeași pagină', () => {
    expect(parseHash('#lectie-pereti-caramida')).toEqual({ page: 'lectie', id: 'pereti-caramida' })
    expect(parseHash('#comparatie-alese-bca--osb')).toEqual({ page: 'comparatie', id: 'alese-bca--osb' })
    expect(parseHash('#lab-perete')).toEqual({ page: 'lab', id: 'perete' })
    expect(parseHash('#casa')).toEqual({ page: 'casa' })
    expect(parseHash('#materiale')).toEqual({ page: 'materiale' })
    expect(parseHash('#preturi')).toEqual({ page: 'preturi' })
    expect(parseHash('#recapitulare')).toEqual({ page: 'lectii' })
    expect(parseHash('#lectii-verificare')).toEqual({ page: 'lectii' })
    expect(parseHash('#altceva')).toBeNull()
  })
})

describe('paginile scrise la build', () => {
  it('sunt toate, o singură dată, cu titlu și descriere proprii', () => {
    expect(PAGINI).toHaveLength(9 + LESSONS.length + PAID.length + MATERIALS.length + COMPARISONS.length + LABS.length)
    expect(new Set(PAGINI.map(p => p.path)).size).toBe(PAGINI.length)
    // o lecție închisă poate avea titlul lecției vechi din care e făcută; Google o vede doar pe cea deschisă
    const titles = PAGINI.filter(p => !p.closed).map(p => p.title)
    expect(titles.filter((t, i) => titles.indexOf(t) !== i)).toEqual([])
    for (const p of PAGINI) { expect(p.path).toMatch(/^([a-z0-9-]+\/){0,2}$/); expect(p.description.length, p.path).toBeGreaterThan(20) }
  })
  it('lecțiile plătite spun doar titlul și nu ajung în sitemap', () => {
    for (const l of PAID) {
      expect(PAGINI.find(p => p.path === `lectie/${l.id}/`)!.closed).toBe(true)
      expect(metaOf({ page: 'lectie', id: l.id }).description).not.toContain(l.goal)
    }
  })
})
