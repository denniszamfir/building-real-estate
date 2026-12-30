import { describe, expect, it } from 'vitest'
import { LABS } from '../content/types.ts'
import { labOpen } from './plan.ts'

describe('laboratoarele pe variante', () => {
  it('gratuit se deschide doar peretele', () => { expect(LABS.filter(l => labOpen(l, false))).toEqual(['perete']) })
  it('plătit se deschid toate', () => { expect(LABS.filter(l => labOpen(l, true))).toEqual([...LABS]) })
})
