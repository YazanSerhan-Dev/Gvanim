import { Link } from 'react-router'
import { texts } from '../texts'
import type { MatchResult } from './engine'
import { filterReasonKey, filterReasonText } from './filterReasonText'

// The spec asks to show filtered-out settlements separately, each with the reason it was filtered
export default function FilteredOutList({ results }: { results: MatchResult[] }) {
  const t = texts.match

  return (
    <div>
      <h2 className="text-xl font-bold">{t.filteredTitle(results.length)}</h2>
      <p className="mt-1 text-sm text-slate-600">{t.filteredIntro}</p>
      <ul className="mt-3 space-y-2">
        {results.map(({ settlement, filterReasons }) => (
          <li key={settlement.id} className="rounded-xl border border-slate-200 bg-slate-100 p-4">
            <p>
              <Link to={`/settlements/${settlement.id}`} className="font-bold text-blue-900 underline hover:text-blue-950">
                {settlement.name}
              </Link>
              <span className="text-sm text-slate-600"> · {texts.settlementTypes[settlement.type]}</span>
            </p>
            <ul className="mt-1 list-disc ps-5 text-sm text-slate-700">
              {filterReasons.map((reason) => (
                <li key={filterReasonKey(reason)}>{filterReasonText(reason, settlement)}</li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </div>
  )
}
