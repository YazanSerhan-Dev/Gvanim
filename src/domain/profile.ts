import { DOMAINS } from './domains'
import type { DomainId } from './domains'
import { HOUSING_TYPES, SETTLEMENT_TYPES, TRAVEL_TIME_OPTIONS } from './filters'
import type { HousingType, SettlementType } from './filters'
import { isTrackId } from './tracks'
import type { TrackId } from './tracks'

// Everything the questionnaire collects about a family. The match engine and every result screen read this.
export interface FamilyProfile {
  track: TrackId | null
  weights: Record<DomainId, number> // how important each domain is, 0–100
  thresholds: Partial<Record<DomainId, number>> // must-have minimum score, only for the domains that have one
  filters: {
    settlementTypes: SettlementType[] // empty = any type
    housingTypes: HousingType[] // empty = any type
    maxTravelMinutes: number | null // null = doesn't matter
  }
}

// The questionnaire's rules, in one place, so the questionnaire, the engine and the result pages agree
export const MAX_SCORE = 100 // weights and domain scores are both 0–100
export const DEFAULT_WEIGHT = 50
export const IMPORTANCE_LEVEL_COUNT = 5 // not at all, a little, medium, important, critical
export const IMPORTANT_WEIGHT = 60 // "important" and above: these domains are offered a must-have threshold
export const DEFAULT_THRESHOLD = 65 // the spec's example: education 65 and up
export const MIN_THRESHOLD = 10 // a must-have of 0 would mean nothing

// Which importance level (0 to IMPORTANCE_LEVEL_COUNT - 1) a weight falls in: 0–19 → 0, 20–39 → 1, ..., 80–100 → 4
export function importanceLevel(weight: number): number {
  const levelSize = MAX_SCORE / IMPORTANCE_LEVEL_COUNT
  return Math.min(IMPORTANCE_LEVEL_COUNT - 1, Math.floor(weight / levelSize))
}

export function createEmptyProfile(): FamilyProfile {
  // DOMAINS always has every domain (see domains.ts), so this fills every key of the Record
  const weights = {} as Record<DomainId, number>
  for (const domain of DOMAINS) {
    weights[domain.id] = DEFAULT_WEIGHT
  }

  return {
    track: null,
    weights,
    thresholds: {},
    filters: { settlementTypes: [], housingTypes: [], maxTravelMinutes: null },
  }
}

// The shape of saved data before we trust it: every field may be missing or wrong
interface SavedProfile {
  track?: unknown
  weights?: Record<string, unknown>
  thresholds?: Record<string, unknown>
  filters?: { settlementTypes?: unknown; housingTypes?: unknown; maxTravelMinutes?: unknown }
}

// A valid weight or domain score: a number from 0 to 100
export function isScore(value: unknown): value is number {
  return typeof value === 'number' && value >= 0 && value <= MAX_SCORE
}

// Rebuilds a profile from saved data that may come from an older version of the app or be broken.
// Starts from an empty profile and copies over only the values that are still valid.
export function parseProfile(raw: unknown): FamilyProfile {
  const profile = createEmptyProfile()
  if (typeof raw !== 'object' || raw === null) return profile
  const saved = raw as SavedProfile

  if (isTrackId(saved.track)) profile.track = saved.track

  for (const domain of DOMAINS) {
    const weight = saved.weights?.[domain.id]
    if (isScore(weight)) profile.weights[domain.id] = weight
    const threshold = saved.thresholds?.[domain.id]
    if (isScore(threshold)) profile.thresholds[domain.id] = threshold
  }

  const settlementTypes = saved.filters?.settlementTypes
  if (Array.isArray(settlementTypes)) {
    profile.filters.settlementTypes = SETTLEMENT_TYPES.filter((type) => settlementTypes.includes(type))
  }
  const housingTypes = saved.filters?.housingTypes
  if (Array.isArray(housingTypes)) {
    profile.filters.housingTypes = HOUSING_TYPES.filter((type) => housingTypes.includes(type))
  }
  const maxTravel = saved.filters?.maxTravelMinutes
  if (TRAVEL_TIME_OPTIONS.includes(maxTravel as number | null)) {
    profile.filters.maxTravelMinutes = maxTravel as number | null
  }

  return profile
}
