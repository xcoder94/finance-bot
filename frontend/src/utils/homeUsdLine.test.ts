import { describe, expect, it } from 'vitest'

import { formatUsdLine } from './homeUsdLine'

describe('formatUsdLine', () => {
  it('positive dollars keep the app-wide «+ $120»', () => {
    expect(formatUsdLine(120)).toBe('+ $120')
  })
  it('negative dollars are «− $50», no plus', () => {
    expect(formatUsdLine(-50)).toBe('− $50')
  })
  it('thousands are grouped', () => {
    expect(formatUsdLine(-1500)).toMatch(/^− \$1\D500$/)
  })
})
