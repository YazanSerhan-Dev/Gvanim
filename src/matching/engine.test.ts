import { describe, expect, it } from 'vitest'
import { createEmptyProfile } from '../domain/profile'
import type { FamilyProfile } from '../domain/profile'
import { averageScores } from '../domain/settlements'
import type { DomainScores, Settlement } from '../domain/settlements'
import { matchSettlement, matchSettlements, whyHere } from './engine'

function settlement(id: string, scores: DomainScores, overrides: Partial<Settlement> = {}): Settlement {
  return { id, name: id, councilId: 'test', type: 'moshav', housingTypes: ['selfBuild'], scores, ...overrides }
}

function sameScoreEverywhere(score: number): DomainScores {
  return { community: score, education: score, housing: score, nature: score, employment: score, health: score, transport: score, culture: score }
}

function noFilters() {
  return { settlementTypes: [], housingTypes: [] }
}

// The worked example from the cluster's working paper (section 7): family A and settlements A, B, C
const paperWeights = { community: 25, education: 25, housing: 15, nature: 15, employment: 10, health: 5, transport: 3, culture: 2 }
const settlementA = settlement('A', { community: 88, education: 70, housing: 45, nature: 86, employment: 40, health: 38, transport: 34, culture: 52 })
const settlementB = settlement('B', { community: 68, education: 82, housing: 66, nature: 72, employment: 64, health: 60, transport: 52, culture: 58 })
const settlementC = settlement('C', { community: 50, education: 62, housing: 78, nature: 56, employment: 82, health: 82, transport: 74, culture: 72 })
const paperSettlements = [settlementA, settlementB, settlementC]
const paperAverages = averageScores(paperSettlements)

function familyA(): FamilyProfile {
  return { ...createEmptyProfile(), track: 'family', weights: paperWeights, thresholds: { education: 65 } }
}

describe('the working paper example', () => {
  it('scores A 67.1, B 70.3 and C 64.1', () => {
    expect(matchSettlement(familyA(), settlementA, paperAverages).score).toBeCloseTo(67.1, 1)
    expect(matchSettlement(familyA(), settlementB, paperAverages).score).toBeCloseTo(70.3, 1)
    expect(matchSettlement(familyA(), settlementC, paperAverages).score).toBeCloseTo(64.1, 1)
  })

  it('ranks B before A, and filters out C because its education score 62 is below the threshold 65', () => {
    const outcome = matchSettlements(familyA(), paperSettlements)
    expect(outcome.matches.map((result) => result.settlement.id)).toEqual(['B', 'A'])
    expect(outcome.filteredOut.map((result) => result.settlement.id)).toEqual(['C'])
    expect(outcome.filteredOut[0].filterReasons).toEqual([{ kind: 'threshold', domain: 'education', required: 65, actual: 62 }])
  })

  it('gives A only the domains where it is above the average of A, B and C: community and nature', () => {
    // A's education (70) is below the average (71.3), so education is not a reason to choose A
    const strengths = whyHere(matchSettlement(familyA(), settlementA, paperAverages))
    expect(strengths.map((strength) => strength.domain)).toEqual(['community', 'nature'])
    expect(strengths[0].score).toBe(88)
    expect(strengths[0].average).toBeCloseTo((88 + 68 + 50) / 3, 10)
  })
})

describe('why here (audit #3, F-34)', () => {
  it('never gives the domain where a settlement is weakest as a reason, however much the family cares about it', () => {
    // The Safed case: the family weights education highest, and this settlement has the lowest education score
    const weakInEducation = settlement('weak', { ...sameScoreEverywhere(80), education: 58 })
    const others = [settlement('x', sameScoreEverywhere(70)), settlement('y', sameScoreEverywhere(70))]
    const educationFirst = { ...createEmptyProfile(), weights: { community: 50, education: 100, housing: 50, nature: 50, employment: 50, health: 50, transport: 50, culture: 50 } }

    const result = matchSettlement(educationFirst, weakInEducation, averageScores([weakInEducation, ...others]))
    expect(result.contributions[0].domain).toBe('education') // education still adds the most points to the score…
    expect(result.strengths.map((strength) => strength.domain)).not.toContain('education') // …but it is never a reason
    expect(result.strengths.every((strength) => strength.score > strength.average)).toBe(true)
  })

  it('gives no reasons when a settlement is not above average in anything the family cares about', () => {
    const belowEverywhere = settlement('low', sameScoreEverywhere(60))
    const averages = averageScores([belowEverywhere, settlement('high', sameScoreEverywhere(80))])
    expect(whyHere(matchSettlement(familyA(), belowEverywhere, averages))).toEqual([])
  })

  it('never reports a domain with no weight as a reason', () => {
    const onlyNature = { ...createEmptyProfile(), weights: { community: 0, education: 0, housing: 0, nature: 100, employment: 0, health: 0, transport: 0, culture: 0 } }
    expect(whyHere(matchSettlement(onlyNature, settlementA, paperAverages)).map((strength) => strength.domain)).toEqual(['nature'])
  })
})

describe('weights', () => {
  it('gives the same score when every weight is doubled (only the proportions matter)', () => {
    const doubled = { ...familyA(), weights: { community: 50, education: 50, housing: 30, nature: 30, employment: 20, health: 10, transport: 6, culture: 4 } }
    expect(matchSettlement(doubled, settlementB, paperAverages).score).toBeCloseTo(matchSettlement(familyA(), settlementB, paperAverages).score, 10)
  })

  it('treats every domain equally when every weight is 0, instead of dividing by zero', () => {
    const allZero = { ...createEmptyProfile(), weights: { community: 0, education: 0, housing: 0, nature: 0, employment: 0, health: 0, transport: 0, culture: 0 } }
    const average = (88 + 70 + 45 + 86 + 40 + 38 + 34 + 52) / 8
    expect(matchSettlement(allZero, settlementA, paperAverages).score).toBeCloseTo(average, 10)
  })
})

describe('filters', () => {
  it('filters nothing when the family chose no filters and no thresholds', () => {
    const outcome = matchSettlements(createEmptyProfile(), paperSettlements)
    expect(outcome.filteredOut).toEqual([])
    expect(outcome.matches).toHaveLength(3)
  })

  it('filters out a settlement whose type the family did not choose', () => {
    const wantsKibbutz = { ...createEmptyProfile(), filters: { ...noFilters(), settlementTypes: ['kibbutz' as const] } }
    expect(matchSettlement(wantsKibbutz, settlementA, paperAverages).filterReasons).toEqual([{ kind: 'settlementType' }])
  })

  it('filters out a settlement with none of the housing types the family wants, and keeps one with any of them', () => {
    const wantsApartment = { ...createEmptyProfile(), filters: { ...noFilters(), housingTypes: ['apartment' as const] } }
    expect(matchSettlement(wantsApartment, settlementA, paperAverages).filterReasons).toEqual([{ kind: 'housingType' }])
    const offersBoth = settlement('D', sameScoreEverywhere(60), { housingTypes: ['selfBuild', 'apartment'] })
    expect(matchSettlement(wantsApartment, offersBoth, paperAverages).filterReasons).toEqual([])
  })

  it('keeps a settlement whose score is exactly at the threshold', () => {
    const atThreshold = settlement('E', { ...sameScoreEverywhere(60), education: 65 })
    expect(matchSettlement(familyA(), atThreshold, paperAverages).filterReasons).toEqual([])
  })

  it('lists every reason when a settlement fails several filters', () => {
    const strict = {
      ...createEmptyProfile(),
      thresholds: { education: 90, health: 90 },
      filters: { ...noFilters(), settlementTypes: ['city' as const] },
    }
    expect(matchSettlement(strict, settlementA, paperAverages).filterReasons).toEqual([
      { kind: 'settlementType' },
      { kind: 'threshold', domain: 'education', required: 90, actual: 70 },
      { kind: 'threshold', domain: 'health', required: 90, actual: 38 },
    ])
  })
})

describe('order', () => {
  it('lists filtered-out settlements by name, not by score, so they never form a hidden ranking (audit #4, F-43)', () => {
    const wantsKibbutz = { ...createEmptyProfile(), filters: { ...noFilters(), settlementTypes: ['kibbutz' as const] } }
    const outcome = matchSettlements(wantsKibbutz, [
      settlement('ב', sameScoreEverywhere(90)),
      settlement('ג', sameScoreEverywhere(80)),
      settlement('א', sameScoreEverywhere(60)),
    ])
    expect(outcome.filteredOut.map((result) => result.settlement.id)).toEqual(['א', 'ב', 'ג'])
  })

  it('orders settlements with the same score by name, so the list is stable', () => {
    const outcome = matchSettlements(createEmptyProfile(), [
      settlement('ג', sameScoreEverywhere(70)),
      settlement('א', sameScoreEverywhere(70)),
      settlement('ב', sameScoreEverywhere(70)),
    ])
    expect(outcome.matches.map((result) => result.settlement.id)).toEqual(['א', 'ב', 'ג'])
  })
})
