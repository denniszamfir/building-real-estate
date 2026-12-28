/** Ce știe browserul să facă cu un link. Vine din `navigator`, unde fiecare parte poate lipsi. */
interface Cai { share?: (d: { title: string; url: string }) => Promise<void>; clipboard?: { writeText: (t: string) => Promise<void> } }
export type Trimis = 'trimis' | 'renuntat' | 'copiat' | 'de-mana'

/** Trimite linkul prin meniul telefonului. Dacă nu are, îl copiază. */
export async function trimite(url: string, cai: Cai): Promise<Trimis> {
  if (cai.share) try { await cai.share({ title: 'Prispa', url }); return 'trimis' } catch (e) { if ((e as Error).name === 'AbortError') return 'renuntat' }
  if (cai.clipboard) try { await cai.clipboard.writeText(url); return 'copiat' } catch { /* fără voie la copiat: linkul rămâne de copiat cu mâna */ }
  return 'de-mana'
}
