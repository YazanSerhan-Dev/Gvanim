import { describe, expect, it } from 'vitest'
import { DEFAULT_WEIGHT, importanceLevel, parseProfile } from './profile'

describe('importanceLevel', () => {
  it('maps weights to the 5 levels: 0–19, 20–39, 40–59, 60–79, 80–100', () => {
    expect([0, 19, 20, 39, 40, 59, 60, 79, 80, 100].map(importanceLevel)).toEqual([0, 0, 1, 1, 2, 2, 3, 3, 4, 4])
  })
})

describe('parseProfile', () => {
  it('keeps valid saved values and drops invalid ones', () => {
    const profile = parseProfile({
      track: 'alien',
      weights: { community: 999, education: 40, housing: 'high' },
      thresholds: { nature: 70, mars: 50, health: -5 },
      filters: { settlementTypes: ['city', 'mars'], housingTypes: 'rental', maxTravelMinutes: 37 },
    })
    expect(profile.track).toBeNull()
    expect(profile.weights.community).toBe(DEFAULT_WEIGHT)
    expect(profile.weights.education).toBe(40)
    expect(profile.weights.housing).toBe(DEFAULT_WEIGHT)
    expect(profile.thresholds).toEqual({ nature: 70 })
    // maxTravelMinutes is a field from an older version: it's ignored, not kept
    expect(profile.filters).toEqual({ settlementTypes: ['city'], housingTypes: [] })
  })

  it('returns an empty profile for data that is not an object', () => {
    expect(parseProfile('garbage').track).toBeNull()
    expect(parseProfile(null).track).toBeNull()
  })
})
