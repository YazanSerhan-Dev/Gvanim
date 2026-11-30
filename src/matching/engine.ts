import { DOMAINS } from '../domain/domains'
import type { DomainId } from '../domain/domains'
import type { FamilyProfile } from '../domain/profile'
import { averageScores } from '../domain/settlements'
import type { DomainScores, Settlement } from '../domain/settlements'
import { weightShares } from '../domain/weights'

// The match engine (project spec, "match engine"). Pure calculations: no React, no data loading,
// so it can be tested on its own and later moved to a server without changes.
//
// For one family and one settlement:
//   1. Filter:  drop the settlement if it fails a hard filter or a must-have threshold, and say why.
//   2. Score:   Σ (domain share × settlement's domain score). The shares add up to 1, so this is exactly
//               the spec's Σ(weight × score) ÷ Σ(weights), a number from 0 to 100.
//   3. Explain: the "why here" strengths are the domains the family cares about where the settlement is
//               ABOVE the cluster average, ranked by share × (score − average). A domain where the settlement
//               is weak is never given as a reason to come, however much the family cares about it.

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

// A domain where the settlement is above the cluster average, and how much that matters to this family
export interface Strength {
  domain: DomainId
  score: number // the settlement's score in this domain
  average: number // the cluster average in this domain
  advantage: number // share × (score − average): above 0, bigger = a better reason
}

export interface MatchResult {
  settlement: Settlement
  score: number // 0–100
  contributions: Contribution[] // biggest first: what the score is made of
  strengths: Strength[] // biggest advantage first: the "why here" reasons
  filterReasons: FilterReason[] // empty = the settlement passed every filter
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

// averages: the cluster average per domain (from averageScores), the baseline for the strengths
export function matchSettlement(profile: FamilyProfile, settlement: Settlement, averages: DomainScores): MatchResult {
  const shares = weightShares(profile.weights)

  const contributions: Contribution[] = DOMAINS.map((domain) => ({
    domain: domain.id,
    points: shares[domain.id] * settlement.scores[domain.id],
  }))
  const score = contributions.reduce((sum, contribution) => sum + contribution.points, 0)
  contributions.sort((a, b) => b.points - a.points)

  const strengths: Strength[] = DOMAINS.map((domain) => ({
    domain: domain.id,
    score: settlement.scores[domain.id],
    average: averages[domain.id],
    advantage: shares[domain.id] * (settlement.scores[domain.id] - averages[domain.id]),
  }))
    .filter((strength) => strength.advantage > 0) // above average AND the family gives the domain some weight
    .sort((a, b) => b.advantage - a.advantage)

  return { settlement, score, contributions, strengths, filterReasons: filterReasons(profile, settlement) }
}

// locale: the interface's language, for sorting names (the pages pass texts.locale)
export function matchSettlements(profile: FamilyProfile, settlements: Settlement[], locale = 'he'): MatchOutcome {
  const byName = (a: MatchResult, b: MatchResult) => a.settlement.name.localeCompare(b.settlement.name, locale)
  // Best score first. Equal scores are ordered by name, so the list never jumps around between visits.
  const byScore = (a: MatchResult, b: MatchResult) => b.score - a.score || byName(a, b)

  // The baseline is the whole cluster, not only the settlements that pass the family's filters
  const averages = averageScores(settlements)
  const results = settlements.map((settlement) => matchSettlement(profile, settlement, averages))
  return {
    matches: results.filter((result) => result.filterReasons.length === 0).sort(byScore),
    // Filtered-out settlements aren't matches, so they're listed by name. Ordering them by score would be
    // a hidden general ranking whenever the weights are equal (audit #4, F-43).
    filteredOut: results.filter((result) => result.filterReasons.length > 0).sort(byName),
  }
}

// The "why here" reasons to show: the biggest strengths
export function whyHere(result: MatchResult, count = 3): Strength[] {
  return result.strengths.slice(0, count)
}
