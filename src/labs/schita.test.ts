import { describe, expect, it } from 'vitest'
import { addWall, area, checkPlan, cuts, doorAt, EMPTY, erase, FAULTY, GOOD, H, nameRoom, parseM, removeWall, rooms, turnDoor, W, windowAt, type Sketch } from './schita.ts'

const bad = (s: Sketch) => checkPlan(s).filter(c => c.mark === 'gresit').map(c => c.label)
const right = (s: Sketch): Sketch => { const c = [0, ...cuts(s), W]; return { ...s, cote: c.slice(1).map((b, i) => String((b - c[i]) / 2).replace('.', ',')) } }

describe('laboratorul de plan', () => {
  it('foaia goală e o singură încăpere de 63 m²', () => { expect(rooms(EMPTY)).toHaveLength(1); expect(area(EMPTY, rooms(EMPTY)[0])).toBeCloseTo(63) })
  it('un perete dus până la capăt împarte casa, unul oprit la mijloc nu', () => {
    expect(rooms(addWall(EMPTY, [0, 6], [W, 6]))).toHaveLength(2)
    const half = addWall(EMPTY, [0, 6], [8, 6]); expect(rooms(half)).toHaveLength(1)
    expect(checkPlan(half).some(c => c.id === 'capat')).toBe(true)
  })
  it('peretele interior ia din suprafața utilă', () => { const s = addWall(EMPTY, [10, 0], [10, H]); expect(rooms(s).reduce((a, r) => a + area(s, r), 0)).toBeCloseTo(63 - 7 * 0.115) })
  it('planul bun, cu cotele completate, trece tot', () => { const c = checkPlan(right(GOOD)); expect(c.filter(x => x.mark !== 'bun')).toEqual([]) })
  it('planul cu greșeli arată exact greșelile puse în el', () => {
    const b = bad(FAULTY).join(' | '); expect(b).toMatch(/lovește/); expect(b).toMatch(/Dormitorul nu are fereastră/); expect(bad(FAULTY)).toHaveLength(2)
  })
  it('cotele: suma greșită e prinsă, la fel și două cote inversate', () => {
    expect(cuts(GOOD)).toEqual([10])
    expect(bad({ ...GOOD, cote: ['5', '3,5'] })[0]).toMatch(/8,50/)
    expect(bad({ ...GOOD, cote: ['4', '5'] })[0]).toMatch(/Suma iese/)
    expect(checkPlan({ ...GOOD, cote: ['5', ''] }).find(c => c.id === 'cote')!.mark).toBe('merge')
    expect(parseM('4,50')).toBe(4.5); expect(parseM('4.5 m')).toBe(4.5); expect(parseM('abc')).toBeNaN(); expect(parseM('')).toBeNaN()
  })
  it('camera fără ușă și casa fără intrare sunt greșeli', () => {
    expect(bad({ ...GOOD, doors: GOOD.doors.filter(d => d.y !== 0) }).join()).toMatch(/intrare/)
    expect(bad({ ...GOOD, doors: GOOD.doors.filter(d => d.x !== 12) }).join()).toMatch(/Baia nu are ușă/)
  })
  it('ușa nu încape fără perete, iar cea existentă nu se dublează', () => {
    expect(doorAt(EMPTY, 9, 7)).toBeNull(); expect(doorAt(GOOD, 6, 4)).toBeNull(); expect(doorAt(EMPTY, 0.2, 7)!.doors).toHaveLength(1)
    expect(windowAt(GOOD, 9, 6)).toBeNull(); expect(windowAt(EMPTY, 0.1, 0.2)!.wins[0]).toMatchObject({ y: 0 })
  })
  it('ușa de la intrare se deschide mereu înăuntru', () => { let s = doorAt(EMPTY, 9, H)!; for (let i = 0; i < 4; i++) { expect(s.doors[0].side).toBe(-1); s = turnDoor(s, s.doors[0].id) } })
  it('ștergerea unui perete ia și ușa din el; ștergerea la un clic se oprește la colț', () => {
    const s = removeWall(GOOD, [6, 0], [6, 6]); expect(s.doors.some(d => d.axis === 'v' && d.x === 6)).toBe(false); expect(rooms(s)).toHaveLength(4)
    expect(rooms(erase(GOOD, 10, 10)!)).toHaveLength(4)
  })
  it('numele rămâne la cameră după ce o împarți', () => { const s = addWall(nameRoom(EMPTY, rooms(EMPTY)[0], 'living'), [0, 2], [W, 2]); expect(rooms(s).filter(r => r.kind === 'living')).toHaveLength(1) })
  it('holul de 1 m e sub minimul legal', () => {
    let s = addWall(addWall(EMPTY, [0, 6], [W, 6]), [0, 8], [W, 8]); s = nameRoom(s, rooms(s).find(r => r.cells.some(([, y]) => y === 6))!, 'hol'); expect(bad(s).join()).toMatch(/Holul are doar 1,00 m/)
  })
})
