import { DOMAINS } from './domains'
import type { DomainId } from './domains'
import type { HousingType, SettlementType } from './filters'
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

export const DEFAULT_WEIGHT = 50

export function createEmptyProfile(): FamilyProfile {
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
