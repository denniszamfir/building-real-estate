import { afterEach, describe, expect, it, vi } from 'vitest'
import { BASE } from '../src/lib/adresa.ts'
import { API, plata } from './plata.ts'

const ORIGIN = 'http://localhost:5173', URL_API = ORIGIN + BASE + API, env = { STRIPE_SECRET_KEY: 'sk_test_x' }
const stripe = (body: object, status = 200) => { const f = vi.fn(async (_url: string, _init: RequestInit) => new Response(JSON.stringify(body), { status })); vi.stubGlobal('fetch', f); return f }
const incepe = (origin = ORIGIN, e: Parameters<typeof plata>[1] = env) => plata(new Request(URL_API, { method: 'POST', headers: { origin } }), e)
const verifica = async (sesiune = 'cs_test_1') => (await plata(new Request(`${URL_API}?sesiune=${sesiune}`), env)).json()
const PLATITA = { payment_status: 'paid', amount_total: 14900, currency: 'ron', metadata: { produs: 'complet' }, payment_intent: { latest_charge: { refunded: false } } }
afterEach(() => { vi.unstubAllGlobals(); vi.restoreAllMocks() })

describe('începe plata', () => {
  it('cere la Stripe 149 lei și întoarce adresa paginii de plată', async () => {
    const f = stripe({ url: 'https://checkout.stripe.com/x' }), r = await incepe()
    expect(await r.json()).toEqual({ url: 'https://checkout.stripe.com/x' })
    const body = f.mock.calls[0][1].body as URLSearchParams
    expect(body.get('line_items[0][price_data][unit_amount]')).toBe('14900')
    expect(body.get('line_items[0][price_data][currency]')).toBe('ron')
    expect(body.get('success_url')).toBe(`${ORIGIN}${BASE}preturi/?plata={CHECKOUT_SESSION_ID}`)
  })
  it('nu întreabă Stripe fără cheie, cu o cheie reală sau de pe alt site', async () => {
    const f = stripe({})
    expect((await incepe(ORIGIN, {})).status).toBe(503)
    expect(await (await incepe(ORIGIN, { STRIPE_SECRET_KEY: 'sk_live_x' })).json()).toEqual({ eroare: 'cheie-reala' })
    expect((await incepe('https://alt.site')).status).toBe(403)
    expect(f).not.toHaveBeenCalled()
  })
  it('spune când Stripe refuză', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {}); stripe({ error: { message: 'nu' } }, 401)
    expect((await incepe()).status).toBe(502)
  })
})

describe('verifică plata', () => {
  it('deschide doar ce s-a plătit', async () => { stripe(PLATITA); expect(await verifica()).toEqual({ platit: true }) })
  it.each([
    ['neplătit', { payment_status: 'unpaid' }], ['altă sumă', { amount_total: 100 }], ['altă monedă', { currency: 'eur' }],
    ['alt produs', { metadata: {} }], ['bani dați înapoi', { payment_intent: { latest_charge: { refunded: true } } }],
  ])('rămâne închis: %s', async (_, x) => { stripe({ ...PLATITA, ...x }); expect(await verifica()).toEqual({ platit: false }) })
  it('nu trimite la Stripe un număr inventat', async () => {
    const f = stripe(PLATITA)
    expect(await verifica('../customers')).toEqual({ eroare: 'cerere' })
    expect(f).not.toHaveBeenCalled()
  })
})
