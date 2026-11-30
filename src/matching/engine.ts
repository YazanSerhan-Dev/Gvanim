import { DOMAINS } from '../domain/domains'
import type { DomainId } from '../domain/domains'
import type { FamilyProfile } from '../domain/profile'
import type { Settlement } from '../domain/settlements'
import { weightShares } from '../domain/weights'

// The match engine (project spec, "match engine"). Pure calculations: no React, no data loading,
// so it can be tested on its own and later moved to a server without changes.
//
// For one family and one settlement:
//   1. Filter: drop the settlement if it fails a hard filter or a must-have threshold, and say why.
//   2. Score:  Σ (domain share × settlement's domain score). The shares add up to 1, so this is exactly
//              the spec's Σ(weight × score) ÷ Σ(weights), a number from 0 to 100.
//   3. Explain: how many points each domain added. The biggest ones are the "why here" reasons.
//
// Not applied yet: the maximum travel time to work. It needs to know where the family works,
// which the questionnaire doesn't ask yet (an open question for the interview with the cluster).

// Why a settlement was filtered out
export type FilterReason =
  | { kind: 'settlementType' }
  | { kind: 'housingType' }
  | { kind: 'threshold'; domain: DomainId; required: number; actual: number }

// How many points of the final score one domain gave (its share × the settlement's score in it)
export interface Contribution {
  domain: DomainId
  points: number
}

export interface MatchResult {
  settlement: Settlement
  score: number // 0–100
  contributions: Contribution[] // biggest first
  reasons: FilterReason[] // empty = the settlement passed every filter
}

export interface MatchOutcome {
  matches: MatchResult[] // passed the filters, best match first
  filteredOut: MatchResult[] // failed at least one filter, each with its reasons
}

export function filterReasons(profile: FamilyProfile, settlement: Settlement): FilterReason[] {
  const reasons: FilterReason[] = []
  const { settlementTypes, housingTypes } = profile.filters

  // An empty list means "any type"
  if (settlementTypes.length > 0 && !settlementTypes.includes(settlement.type)) {
    reasons.push({ kind: 'settlementType' })
  }
  // The settlement must offer at least one of the housing types the family wants
  if (housingTypes.length > 0 && !housingTypes.some((type) => settlement.housingTypes.includes(type))) {
    reasons.push({ kind: 'housingType' })
  }
  for (const domain of DOMAINS) {
    const required = profile.thresholds[domain.id]
    const actual = settlement.scores[domain.id]
    if (required !== undefined && actual < required) {
      reasons.push({ kind: 'threshold', domain: domain.id, required, actual })
    }
  }

  return reasons
}

export function matchSettlement(profile: FamilyProfile, settlement: Settlement): MatchResult {
  const shares = weightShares(profile.weights)

  const contributions: Contribution[] = DOMAINS.map((domain) => ({
    domain: domain.id,
    points: shares[domain.id] * settlement.scores[domain.id],
  }))
  const score = contributions.reduce((sum, contribution) => sum + contribution.points, 0)
  contributions.sort((a, b) => b.points - a.points)

  return { settlement, score, contributions, reasons: filterReasons(profile, settlement) }
}

// Best score first. Equal scores are ordered by name, so the list never jumps around between visits.
function byScore(a: MatchResult, b: MatchResult): number {
  return b.score - a.score || a.settlement.name.localeCompare(b.settlement.name, 'he')
}

export function matchSettlements(profile: FamilyProfile, settlements: Settlement[]): MatchOutcome {
  const results = settlements.map((settlement) => matchSettlement(profile, settlement))
  return {
    matches: results.filter((result) => result.reasons.length === 0).sort(byScore),
    filteredOut: results.filter((result) => result.reasons.length > 0).sort(byScore),
  }
}

// The "why here" reasons: the domains that added the most points (only ones that added any)
export function topReasons(result: MatchResult, count = 3): DomainId[] {
  return result.contributions
    .filter((contribution) => contribution.points > 0)
    .slice(0, count)
    .map((contribution) => contribution.domain)
}
