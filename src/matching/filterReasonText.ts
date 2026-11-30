import type { Settlement } from '../domain/settlements'
import { texts } from '../texts'
import type { FilterReason } from './engine'

// The sentence that explains one filter reason. Shared by the filtered-out list and the settlement page,
// so the same reason always reads the same way.
export function filterReasonText(reason: FilterReason, settlement: Settlement): string {
  const t = texts.match
  switch (reason.kind) {
    case 'settlementType':
      return t.reasonSettlementType(texts.settlementTypes[settlement.type])
    case 'housingType':
      return t.reasonHousingType
    case 'threshold':
      return t.reasonThreshold(texts.domains[reason.domain].name, reason.actual, reason.required)
  }
}

// A stable React key for a reason (a settlement has at most one reason of each kind per domain)
export function filterReasonKey(reason: FilterReason): string {
  return reason.kind === 'threshold' ? `threshold-${reason.domain}` : reason.kind
}
