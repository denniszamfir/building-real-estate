import type { LabId } from '../content/types.ts'

export const INFO: Record<LabId, { title: string; nav: string; can: string[] }> = {
  perete: { title: 'Construiește un perete', nav: 'Perete', can: ['Pui straturile în ce ordine vrei', 'Muți izolația afară sau înăuntru', 'Vezi unde se face apă în zid'] },
  incalzire: { title: 'Cât costă căldura în 20 de ani', nav: 'Încălzire', can: ['Alegi mărimea casei și izolația', 'Pui prețurile tale la energie', 'Compari costul total, an de an'] },
  electric: { title: 'Împarte casa pe circuite', nav: 'Electric', can: ['Împarți aparatele pe circuite', 'Alegi cablul și siguranța', 'Pornești tot și vezi ce sare'] },
  scurgere: { title: 'Panta care nu se înfundă', nav: 'Scurgere', can: ['Alegi țeava și îi schimbi panta', 'Vezi ce trece și ce se depune', 'Afli cât loc îți trebuie în podea'] },
  beton: { title: 'Cât beton comanzi', nav: 'Beton', can: ['Pui cotele la talpă, placă sau stâlpi', 'Afli volumul și câți saci cumperi', 'Vezi ce strică apa în plus'] },
  camera: { title: 'Încape mobila?', nav: 'Cameră', can: ['Pui mobila la mărimea ei reală', 'O muți și o rotești în cameră', 'Vezi pe unde mai ai loc să treci'] },
  plan: { title: 'Desenează un plan', nav: 'Plan', can: ['Tragi pereții pe caroiaj', 'Pui uși, ferestre și nume', 'Afli pe loc ce ai greșit'] },
}
