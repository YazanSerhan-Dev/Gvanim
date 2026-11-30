import type { Settlement } from '../domain/settlements'
import { texts } from '../texts'
import type { FilterReason, MatchResult } from './engine'

// The spec asks to show filtered-out settlements separately, each with the reason it was filtered
function reasonText(reason: FilterReason, settlement: Settlement): string {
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

function reasonKey(reason: FilterReason): string {
  return reason.kind === 'threshold' ? `threshold-${reason.domain}` : reason.kind
}

export default function FilteredOutList({ results }: { results: MatchResult[] }) {
  const t = texts.match

  return (
    <div>
      <h2 className="text-xl font-bold">{t.filteredTitle(results.length)}</h2>
      <p className="mt-1 text-sm text-slate-600">{t.filteredIntro}</p>
      <ul className="mt-3 space-y-2">
        {results.map(({ settlement, filterReasons }) => (
          <li key={settlement.id} className="rounded-xl border border-slate-200 bg-slate-100 p-4">
            <p className="font-bold">
              {settlement.name}
              <span className="text-sm font-normal text-slate-600"> · {texts.settlementTypes[settlement.type]}</span>
            </p>
            <ul className="mt-1 list-disc ps-5 text-sm text-slate-700">
              {filterReasons.map((reason) => (
                <li key={reasonKey(reason)}>{reasonText(reason, settlement)}</li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </div>
  )
}
