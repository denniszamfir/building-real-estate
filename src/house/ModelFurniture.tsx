/** Mobila din parterul casei-model (MODEL_HOUSE), în metri, desenată subțire ca pe un plan. Stă doar pe casa asta. */
const BOX: [number, number, number, number, number?][] = [
  [0.05, 0.05, 1.7, 0.7, 0.12], [0, 1.02, 0.2, 0.4], [0, 2.45, 0.45, 0.6, 0.06], // baia: cadă, rezervor, lavoar
  [0.5, 3.97, 1.8, 0.4], [0.4, 6.35, 2.2, 0.9, 0.12], [0.9, 5.3, 1.1, 0.6, 0.06], // livingul: comodă TV, canapea, măsuță
  [4.3, 5.75, 0.9, 1.6, 0.05], ...[5.95, 6.65].flatMap((z): [number, number, number, number, number][] => [[3.8, z, 0.42, 0.45, 0.08], [5.28, z, 0.42, 0.45, 0.08]]), // masa cu patru scaune
  [6.7, 3.97, 0.6, 0.62], [7.3, 3.97, 2.7, 0.6], [9.4, 4.57, 0.6, 2.4], // bucătăria: frigider, blaturi
  [7.5, 1.6, 0.64, 1.8], [9.35, 1, 0.6, 0.6, 0.04], [9.35, 2.6, 0.6, 0.6, 0.3], // cuierul din hol, mașina de spălat, boilerul
]
const LINES = 'M.62 6.35V7.05M2.38 6.35V7.05M.4 7.05H2.6M1.5 6.35V7.05M7.82 1.6V3.4M9.65 1.12a.18 .18 0 1 0 .01 0M9.48 5.45h.44v.62h-.44ZM8 4.1h.56v.36H8Z'
export const ModelFurniture = () => <g className="pl-furn">
  {BOX.map(([x, y, w, d, r], i) => <rect key={i} x={x} y={y} width={w} height={d} rx={r} />)}
  <path d="M.2 1.05h.2a.22 .17 0 0 1 0 .34h-.2Z" /><path d={LINES} />
</g>
