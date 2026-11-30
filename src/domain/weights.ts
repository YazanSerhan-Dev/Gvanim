import { DOMAINS } from './domains'
import type { Domain, DomainId } from './domains'

// Calculations on the family's domain weights, shared by the family colour page and (later) the match engine.

export function totalWeight(weights: Record<DomainId, number>): number {
  return DOMAINS.reduce((sum, domain) => sum + weights[domain.id], 0)
}

// Each domain's share of the total weight, from 0 to 1. All the shares add up to 1.
// This is the "weight" in the spec's match formula: Σ(weight × score) ÷ Σ(weights).
// If every weight is 0 there is nothing to divide by, so every domain counts equally.
export function weightShares(weights: Record<DomainId, number>): Record<DomainId, number> {
  const total = totalWeight(weights)
  const shares = {} as Record<DomainId, number>
  for (const domain of DOMAINS) {
    shares[domain.id] = total === 0 ? 1 / DOMAINS.length : weights[domain.id] / total
  }
  return shares
}

// Turns the shares into whole percentages that always add up to exactly 100.
// Rounding each share on its own can total 99% or 101%. Instead ("largest remainder" method):
// round every share down, then give the missing points, one each, to the domains that lost the most by rounding.
export function sharesToPercents(shares: Record<DomainId, number>): Record<DomainId, number> {
  const percents = {} as Record<DomainId, number>
  for (const domain of DOMAINS) {
    percents[domain.id] = Math.floor(shares[domain.id] * 100)
  }

  const missing = 100 - DOMAINS.reduce((sum, domain) => sum + percents[domain.id], 0)
  const lostByRounding = (id: DomainId) => shares[id] * 100 - percents[id]
  const biggestLossFirst = [...DOMAINS].sort((a, b) => lostByRounding(b.id) - lostByRounding(a.id))
  for (let i = 0; i < missing; i++) {
    percents[biggestLossFirst[i].id] += 1
  }

  return percents
}

// The domains from most to least important. sort() keeps equal weights in the usual domain order.
export function rankDomains(weights: Record<DomainId, number>): Domain[] {
  return [...DOMAINS].sort((a, b) => weights[b.id] - weights[a.id])
}

// True when the family gave every domain the same weight, so no domain stands out
export function allWeightsEqual(weights: Record<DomainId, number>): boolean {
  return new Set(DOMAINS.map((domain) => weights[domain.id])).size === 1
}
