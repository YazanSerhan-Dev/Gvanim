import type { Domain, DomainId } from '../domain/domains'
import { sharesToPercents } from '../domain/weights'
import { texts } from '../texts'

interface DomainSharesProps {
  shares: Record<DomainId, number> // each domain's share of the weight, adding up to 1
  ranked: Domain[] // the domains from most to least important
}

// The proportional colour bar, and the same numbers as a list with every domain's name
export default function DomainShares({ shares, ranked }: DomainSharesProps) {
  const t = texts.familyColor
  const percents = sharesToPercents(shares) // whole numbers that add up to exactly 100

  return (
    <div>
      <h2 className="text-lg font-bold">{t.sharesTitle}</h2>

      {/* Same numbers as the list below, so screen readers skip the bar */}
      <div className="mt-3 flex h-4 overflow-hidden rounded-full bg-slate-200" aria-hidden="true">
        {ranked.map((domain) => (
          <div key={domain.id} style={{ width: `${shares[domain.id] * 100}%`, backgroundColor: domain.color }} />
        ))}
      </div>

      <ul className="mt-4 grid gap-2 sm:grid-cols-2">
        {ranked.map((domain) => (
          <li
            key={domain.id}
            className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 bg-white px-3 py-2"
          >
            <span className="flex items-center gap-2">
              <span className="size-3 shrink-0 rounded-full" style={{ backgroundColor: domain.color }} aria-hidden="true" />
              {texts.domains[domain.id].fullName}
            </span>
            <span className="font-medium tabular-nums">{t.percent(percents[domain.id])}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
