import type { HouseLayer, ModuleId } from '../content/types.ts'
import type { HouseParams } from './params.ts'

export interface Phase { layer: HouseLayer; name: string; weeks: number; module: ModuleId; line: string }

const ALL: Record<HouseLayer, Phase> = {
  teren: { layer: 'teren', name: 'Teren', weeks: 2, module: 'teren', line: 'Înainte de prima lopată: studiu geotehnic, proiect, autorizație. Apoi se trasează axele casei pe pământ.' },
  fundatie: { layer: 'fundatie', name: 'Fundație', weeks: 4, module: 'fundatie', line: 'Săpătura coboară sub îngheț. Talpa lată împarte greutatea casei pe pământ, iar placa închide totul la nivelul zero.' },
  pereti: { layer: 'pereti', name: 'Pereți', weeks: 5, module: 'pereti', line: 'Zidurile se ridică rând cu rând. Unele duc greutatea casei, altele doar despart camerele.' },
  structura: { layer: 'structura', name: 'Structură', weeks: 3, module: 'structura', line: 'Stâlpișori și centuri din beton armat leagă zidurile între ele. Asta ține casa întreagă la cutremur.' },
  plansee: { layer: 'plansee', name: 'Planșee', weeks: 4, module: 'structura', line: 'Podeaua etajului și scara. Betonul are nevoie de cam 28 de zile ca să ajungă la rezistența din proiect.' },
  acoperis: { layer: 'acoperis', name: 'Acoperiș', weeks: 3, module: 'acoperis', line: 'Schelet, folie, strat de aer, învelitoare. Aici casa ajunge „la roșu” și interiorul rămâne uscat.' },
  ferestre: { layer: 'ferestre', name: 'Ferestre', weeks: 2, module: 'ferestre', line: 'Casa se închide. Contează la fel de mult montajul ca profilul: o fereastră bună montată prost trage aer.' },
  izolatie: { layer: 'izolatie', name: 'Izolație', weeks: 4, module: 'izolatii', line: 'Un strat continuu pe afară, de la soclu la acoperiș. Orice întrerupere e o punte prin care fuge căldura.' },
  electric: { layer: 'electric', name: 'Electric', weeks: 2, module: 'electric', line: 'Tablou, circuite separate, trasee drepte. Acum se decide unde stă patul și unde stă televizorul.' },
  sanitare: { layer: 'sanitare', name: 'Sanitare', weeks: 2, module: 'sanitare', line: 'Apa rece și caldă vin sub presiune, scurgerea pleacă doar prin pantă. De aici pornește poziția băilor.' },
  incalzire: { layer: 'incalzire', name: 'Încălzire', weeks: 3, module: 'incalzire', line: 'Sursa face căldura, distribuția o duce în camere. Cu cât apa din instalație e mai rece, cu atât plătești mai puțin.' },
  ventilatie: { layer: 'ventilatie', name: 'Ventilație', weeks: 1, module: 'incalzire', line: 'O casă etanșă trebuie aerisită controlat. Recuperatorul păstrează căldura aerului care iese.' },
  finisaje: { layer: 'finisaje', name: 'Finisaje', weeks: 13, module: 'finisaje', line: 'Tencuială, șapă, gresie, glet, vopsea, parchet. Ordinea și timpii de uscare fac diferența.' },
  mobilier: { layer: 'mobilier', name: 'Interior', weeks: 3, module: 'interior', line: 'Mobilă, lumină, textile. Un plan bun de mobilare s-a făcut deja în faza de proiect.' },
}

/** La casele din lemn scheletul se ridică înaintea pereților. */
export function phasesFor(p: HouseParams): Phase[] {
  const wood = p.wall === 'lemn'
  const order: HouseLayer[] = ['teren', 'fundatie', ...(wood ? (['structura', 'pereti'] as const) : (['pereti', 'structura'] as const)), 'plansee', 'acoperis', 'ferestre', 'izolatie', 'electric', 'sanitare', 'incalzire', ...(p.ventilation ? (['ventilatie'] as const) : []), 'finisaje', 'mobilier']
  return order.map(l => {
    const f = ALL[l]
    // zidurile de la etaj stau pe planșeu, deci se ridică după el
    if (l === 'plansee' && p.floors === 2) return wood ? { ...f, weeks: 1, line: 'Grinzi și plăci din lemn, montate uscat. Pe ele se ridică apoi pereții etajului.' } : { ...f, line: 'Podeaua etajului și scara, apoi pereții de la etaj, care stau pe ea. Betonul ajunge la rezistența din proiect în cam 28 de zile.' }
    if (!wood) return f
    if (l === 'structura') return { ...f, weeks: 2, line: 'Montanți din lemn la 60 cm, prinși între talpa de jos și cea de sus. Scheletul se ridică în câteva zile.' }
    if (l === 'pereti') return { ...f, weeks: 2, line: 'Plăcile OSB închid scheletul și îl fac rigid. Între montanți intră izolația.' }
    if (l === 'plansee') return { ...f, weeks: 1, line: 'Grinzi și plăci din lemn, montate uscat. Poți urca pe ele în aceeași zi.' }
    return f
  })
}
