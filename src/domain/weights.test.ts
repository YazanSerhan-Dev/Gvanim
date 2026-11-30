import { describe, expect, it } from 'vitest'
import { DOMAINS } from './domains'
import { rankDomains, sharesToPercents, weightShares } from './weights'

const sum = (values: number[]) => values.reduce((total, value) => total + value, 0)

describe('weightShares', () => {
  it('gives each domain its weight divided by the total', () => {
    const shares = weightShares({ community: 30, education: 10, housing: 0, nature: 60, employment: 0, health: 0, transport: 0, culture: 0 })
    expect(shares.community).toBeCloseTo(0.3, 10)
    expect(shares.nature).toBeCloseTo(0.6, 10)
    expect(shares.housing).toBe(0)
  })

  it('splits evenly when every weight is 0', () => {
    const shares = weightShares({ community: 0, education: 0, housing: 0, nature: 0, employment: 0, health: 0, transport: 0, culture: 0 })
    for (const domain of DOMAINS) expect(shares[domain.id]).toBeCloseTo(1 / DOMAINS.length, 10)
  })
})

describe('sharesToPercents', () => {
  it('adds up to exactly 100 where plain rounding would give 101', () => {
    const weights = { community: 90, education: 75, housing: 50, nature: 60, employment: 30, health: 40, transport: 20, culture: 15 }
    const percents = sharesToPercents(weightShares(weights))
    expect(sum(Object.values(percents))).toBe(100)
    expect(percents).toEqual({ community: 24, education: 20, housing: 13, nature: 16, employment: 8, health: 10, transport: 5, culture: 4 })
  })

  it('adds up to exactly 100 for equal weights (12.5% each)', () => {
    const equal = weightShares({ community: 50, education: 50, housing: 50, nature: 50, employment: 50, health: 50, transport: 50, culture: 50 })
    expect(sum(Object.values(sharesToPercents(equal)))).toBe(100)
  })
})

describe('rankDomains', () => {
  it('orders domains by weight and keeps the usual order for equal weights', () => {
    const ranked = rankDomains({ community: 10, education: 80, housing: 50, nature: 80, employment: 0, health: 50, transport: 0, culture: 0 })
    expect(ranked.map((domain) => domain.id)).toEqual([
      'education', 'nature', 'housing', 'health', 'community', 'employment', 'transport', 'culture',
    ])
  })
})
