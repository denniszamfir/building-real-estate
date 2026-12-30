import { BASE } from '../src/lib/adresa.ts'
import { PRET } from '../src/lib/pret.ts'

/**
 * Serverul de plată. Primește o cerere și întoarce un răspuns, ca un Worker de Cloudflare; în `npm run dev` îl cheamă vite.config.ts.
 * POST începe plata și întoarce adresa paginii Stripe. GET întreabă Stripe dacă plata a fost făcută.
 * Datele cardului se scriu doar pe pagina Stripe și nu trec pe aici.
 */
export const API = 'api/plata'
export type Eroare = 'fara-cheie' | 'cheie-reala' | 'cerere' | 'stripe'
const PRODUS = 'complet', BANI = PRET * 100

interface Sesiune {
  url?: string; payment_status?: string; amount_total?: number; currency?: string; metadata?: Record<string, string>
  payment_intent?: { latest_charge?: { refunded?: boolean } | null } | null
}

const json = (body: object, status = 200) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } })
const eroare = (e: Eroare, status: number) => json({ eroare: e }, status)

export async function plata(req: Request, env: { STRIPE_SECRET_KEY?: string }): Promise<Response> {
  const key = env.STRIPE_SECRET_KEY?.trim(), url = new URL(req.url)
  if (!key) return eroare('fara-cheie', 503)
  // Doar bani de probă, până sunt gata conturile și partea legală (DEN-109, DEN-110).
  if (!/^(sk|rk)_test_/.test(key)) return eroare('cheie-reala', 503)

  const stripe = async (path: string, body?: URLSearchParams): Promise<Sesiune | null> => {
    try {
      const r = await fetch(`https://api.stripe.com/v1/checkout/sessions${path}`, { method: body ? 'POST' : 'GET', headers: { authorization: `Bearer ${key}` }, body })
      const data = await r.json() as Sesiune & { error?: { message?: string } }
      if (r.ok) return data
      console.error('Stripe:', r.status, data.error?.message)
    } catch (e) { console.error('Stripe:', e instanceof Error ? e.message : e) }
    return null
  }

  if (req.method === 'POST') {
    if (req.headers.get('origin') !== url.origin) return eroare('cerere', 403)
    const back = `${url.origin}${BASE}preturi/?plata=`
    const s = await stripe('', new URLSearchParams({
      mode: 'payment', locale: 'ro', submit_type: 'pay',
      'line_items[0][quantity]': '1',
      'line_items[0][price_data][currency]': 'ron',
      'line_items[0][price_data][unit_amount]': `${BANI}`,
      'line_items[0][price_data][product_data][name]': 'Prispa, varianta completă',
      'metadata[produs]': PRODUS,
      success_url: `${back}{CHECKOUT_SESSION_ID}`, cancel_url: `${back}anulata`,
    }))
    return s?.url ? json({ url: s.url }) : eroare('stripe', 502)
  }

  if (req.method === 'GET') {
    const id = url.searchParams.get('sesiune') ?? ''
    if (!/^cs_test_\w+$/.test(id)) return eroare('cerere', 400)
    const s = await stripe(`/${id}?expand[]=payment_intent.latest_charge`)
    if (!s) return eroare('stripe', 502)
    // Contul Stripe poate avea și alte produse, deci se verifică și ce s-a plătit. Banii dați înapoi închid varianta completă.
    return json({ platit: s.payment_status === 'paid' && s.metadata?.produs === PRODUS && s.amount_total === BANI && s.currency === 'ron' && !s.payment_intent?.latest_charge?.refunded })
  }
  return eroare('cerere', 405)
}
