import { describe, expect, it } from 'vitest'
import { createEmptyProfile } from '../domain/profile'
import type { FamilyProfile } from '../domain/profile'
import type { DomainScores, Settlement } from '../domain/settlements'
import { matchSettlement, matchSettlements, topReasons } from './engine'

function settlement(id: string, scores: DomainScores, overrides: Partial<Settlement> = {}): Settlement {
  return { id, name: id, councilId: 'test', type: 'moshav', housingTypes: ['selfBuild'], scores, ...overrides }
}

function sameScoreEverywhere(score: number): DomainScores {
  return { community: score, education: score, housing: score, nature: score, employment: score, health: score, transport: score, culture: score }
}

// The worked example from the cluster's working paper (section 7): family A and settlements A, B, C
const paperWeights = { community: 25, education: 25, housing: 15, nature: 15, employment: 10, health: 5, transport: 3, culture: 2 }
const settlementA = settlement('A', { community: 88, education: 70, housing: 45, nature: 86, employment: 40, health: 38, transport: 34, culture: 52 })
const settlementB = settlement('B', { community: 68, education: 82, housing: 66, nature: 72, employment: 64, health: 60, transport: 52, culture: 58 })
const settlementC = settlement('C', { community: 50, education: 62, housing: 78, nature: 56, employment: 82, health: 82, transport: 74, culture: 72 })

function familyA(): FamilyProfile {
  return { ...createEmptyProfile(), track: 'family', weights: paperWeights, thresholds: { education: 65 } }
}

describe('the working paper example', () => {
  it('scores A 67.1, B 70.3 and C 64.1', () => {
    expect(matchSettlement(familyA(), settlementA).score).toBeCloseTo(67.1, 1)
    expect(matchSettlement(familyA(), settlementB).score).toBeCloseTo(70.3, 1)
    expect(matchSettlement(familyA(), settlementC).score).toBeCloseTo(64.1, 1)
  })

  it('ranks B before A, and filters out C because its education score 62 is below the threshold 65', () => {
    const outcome = matchSettlements(familyA(), [settlementA, settlementB, settlementC])
    expect(outcome.matches.map((result) => result.settlement.id)).toEqual(['B', 'A'])
    expect(outcome.filteredOut.map((result) => result.settlement.id)).toEqual(['C'])
    expect(outcome.filteredOut[0].reasons).toEqual([{ kind: 'threshold', domain: 'education', required: 65, actual: 62 }])
  })

  it('gives community, education and nature as the reasons for A', () => {
    expect(topReasons(matchSettlement(familyA(), settlementA))).toEqual(['community', 'education', 'nature'])
  })
})

describe('weights', () => {
  it('gives the same score when every weight is doubled (only the proportions matter)', () => {
    const doubled = { ...familyA(), weights: { ...paperWeights, community: 50, education: 50, housing: 30, nature: 30, employment: 20, health: 10, transport: 6, culture: 4 } }
    expect(matchSettlement(doubled, settlementB).score).toBeCloseTo(matchSettlement(familyA(), settlementB).score, 10)
  })

  it('treats every domain equally when every weight is 0, instead of dividing by zero', () => {
    const allZero = { ...createEmptyProfile(), weights: { community: 0, education: 0, housing: 0, nature: 0, employment: 0, health: 0, transport: 0, culture: 0 } }
    const average = (88 + 70 + 45 + 86 + 40 + 38 + 34 + 52) / 8
    expect(matchSettlement(allZero, settlementA).score).toBeCloseTo(average, 10)
  })

  it('never reports a domain with no weight as a reason', () => {
    const onlyNature = { ...createEmptyProfile(), weights: { community: 0, education: 0, housing: 0, nature: 100, employment: 0, health: 0, transport: 0, culture: 0 } }
    expect(topReasons(matchSettlement(onlyNature, settlementA))).toEqual(['nature'])
  })
})

describe('filters', () => {
  it('filters nothing when the family chose no filters and no thresholds', () => {
    const outcome = matchSettlements(createEmptyProfile(), [settlementA, settlementB, settlementC])
    expect(outcome.filteredOut).toEqual([])
    expect(outcome.matches).toHaveLength(3)
  })

  it('filters out a settlement whose type the family did not choose', () => {
    const wantsKibbutz = { ...createEmptyProfile(), filters: { settlementTypes: ['kibbutz' as const], housingTypes: [], maxTravelMinutes: null } }
    expect(matchSettlement(wantsKibbutz, settlementA).reasons).toEqual([{ kind: 'settlementType' }])
  })

  it('filters out a settlement with none of the housing types the family wants, and keeps one with any of them', () => {
    const wantsApartment = { ...createEmptyProfile(), filters: { settlementTypes: [], housingTypes: ['apartment' as const], maxTravelMinutes: null } }
    expect(matchSettlement(wantsApartment, settlementA).reasons).toEqual([{ kind: 'housingType' }])
    const offersBoth = settlement('D', sameScoreEverywhere(60), { housingTypes: ['selfBuild', 'apartment'] })
    expect(matchSettlement(wantsApartment, offersBoth).reasons).toEqual([])
  })

  it('keeps a settlement whose score is exactly at the threshold', () => {
    const atThreshold = settlement('E', { ...sameScoreEverywhere(60), education: 65 })
    expect(matchSettlement(familyA(), atThreshold).reasons).toEqual([])
  })

  it('lists every reason when a settlement fails several filters', () => {
    const strict = {
      ...createEmptyProfile(),
      thresholds: { education: 90, health: 90 },
      filters: { settlementTypes: ['city' as const], housingTypes: [], maxTravelMinutes: null },
    }
    expect(matchSettlement(strict, settlementA).reasons).toEqual([
      { kind: 'settlementType' },
      { kind: 'threshold', domain: 'education', required: 90, actual: 70 },
      { kind: 'threshold', domain: 'health', required: 90, actual: 38 },
    ])
  })
})

describe('order', () => {
  it('orders settlements with the same score by name, so the list is stable', () => {
    const outcome = matchSettlements(createEmptyProfile(), [
      settlement('ג', sameScoreEverywhere(70)),
      settlement('א', sameScoreEverywhere(70)),
      settlement('ב', sameScoreEverywhere(70)),
    ])
    expect(outcome.matches.map((result) => result.settlement.id)).toEqual(['א', 'ב', 'ג'])
  })
})
