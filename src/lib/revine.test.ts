import { expect, test } from 'vitest'
import { byDay, dayIn, daysTo, inDays, longDay } from './revine.ts'

const DAY = 864e5, night = (y: number, m: number, d: number) => new Date(y, m - 1, d).getTime(), at = (y: number, m: number, d: number, h: number) => new Date(y, m - 1, d, h).getTime()

test('zilele se numără de la miezul nopții, la orice oră din zi', () => {
  for (const h of [0, 9, 23]) { expect(daysTo(night(2026, 12, 30) + DAY, at(2026, 12, 30, h))).toBe(1); expect(daysTo(night(2026, 12, 30) + 35 * DAY, at(2026, 12, 30, h))).toBe(35) }
  expect(daysTo(night(2026, 12, 1), at(2026, 12, 30, 9))).toBe(0)
})
test('schimbarea orei nu mută ziua', () => {
  // în România ora se schimbă pe 28 martie și pe 31 octombrie 2027
  for (const [m, d] of [[3, 27], [10, 30]]) { const now = at(2027, m, d, 20), n = daysTo(night(2027, m, d) + 3 * DAY, now); expect(n).toBe(3); expect(dayIn(n, now).getDate()).toBe(new Date(2027, m - 1, d + 3).getDate()) }
})
test('cum se spune', () => {
  expect([0, 1, 3, 16, 35].map(inDays)).toEqual(['azi', 'mâine', 'peste 3 zile', 'peste 16 zile', 'peste 35 de zile'])
  expect(longDay(dayIn(1, at(2026, 12, 30, 9)))).toBe('joi, 31 decembrie')
})
test('fișele se strâng pe zile, în ordine', () => {
  const now = at(2026, 12, 30, 9), due = (n: number) => ({ due: night(2026, 12, 30) + n * DAY })
  expect(byDay([due(7), due(1), due(7)], now).map(g => [g.n, g.cards.length])).toEqual([[1, 1], [7, 2]])
})
