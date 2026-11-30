import { DOMAINS, domainById } from '../domain/domains'
import type { DomainId } from '../domain/domains'
import type { DomainScores, Settlement } from '../domain/settlements'
import { sharesToPercents } from '../domain/weights'
import { texts } from '../texts'
import type { MatchResult } from './engine'

interface ScoreBreakdownProps {
  settlement: Settlement
  averages: DomainScores // the cluster average per domain
  // The family's view, when they have priorities: adds their weight per domain and the points each domain added.
  // Without it, the table only compares the settlement's scores with the cluster average.
  match?: { result: MatchResult; shares: Record<DomainId, number> }
}

// Less padding on phones so all five columns fit on a 375px screen without scrolling
const cell = 'px-2 py-2 text-center tabular-nums sm:px-3'

// What the match score is made of, domain by domain (spec: the calculation is transparent and explainable)
export default function ScoreBreakdown({ settlement, averages, match }: ScoreBreakdownProps) {
  const t = texts.settlement
  const oneDecimal = new Intl.NumberFormat(texts.locale, { maximumFractionDigits: 1 })
  const percents = match ? sharesToPercents(match.shares) : undefined
  const points = new Map(match?.result.contributions.map((contribution) => [contribution.domain, contribution.points]))
  // With priorities: the domains that added the most points first. Without: the usual domain order.
  const rows = match ? match.result.contributions.map((contribution) => contribution.domain) : DOMAINS.map((d) => d.id)

  return (
    <div>
      <h2 className="text-xl font-bold">{match ? t.breakdownTitle : t.profileTitle(settlement.name)}</h2>
      {match && <p className="mt-1 text-sm text-slate-600">{t.breakdownIntro}</p>}

      {/* Fits a phone screen. On an even narrower screen the table scrolls inside this box, never the whole page */}
      <div className="mt-3 overflow-x-auto rounded-xl border border-slate-200 bg-white">
        <table className="w-full text-sm">
          <caption className="sr-only">
            {match ? t.breakdownCaption(settlement.name) : t.profileCaption(settlement.name)}
          </caption>
          <thead className="bg-slate-100 text-slate-700">
            <tr>
              <th scope="col" className="px-2 py-2 text-start sm:px-3">
                {t.columnDomain}
              </th>
              {match && (
                <th scope="col" className={cell}>
                  {t.columnWeight}
                </th>
              )}
              <th scope="col" className={cell}>
                {t.columnScore}
              </th>
              <th scope="col" className={cell}>
                {t.columnAverage}
              </th>
              {match && (
                <th scope="col" className={cell}>
                  {t.columnPoints}
                </th>
              )}
            </tr>
          </thead>
          <tbody>
            {rows.map((domainId) => {
              const score = settlement.scores[domainId]
              return (
                <tr key={domainId} className="border-t border-slate-200">
                  <th scope="row" className="px-2 py-2 text-start font-medium sm:px-3">
                    <span className="flex items-center gap-2">
                      <span
                        className="size-2.5 shrink-0 rounded-full"
                        style={{ backgroundColor: domainById(domainId).color }}
                        aria-hidden="true"
                      />
                      {/* The short name keeps the table narrow on phones; the full names appear across the site */}
                      {texts.domains[domainId].name}
                    </span>
                  </th>
                  {percents && <td className={cell}>{texts.familyColor.percent(percents[domainId])}</td>}
                  {/* Bold = above the cluster average (the average is in the next column too) */}
                  <td className={`${cell} ${score > averages[domainId] ? 'font-bold' : ''}`}>{score}</td>
                  <td className={cell}>{oneDecimal.format(averages[domainId])}</td>
                  {match && <td className={cell}>{oneDecimal.format(points.get(domainId) ?? 0)}</td>}
                </tr>
              )
            })}
          </tbody>
          {match && (
            <tfoot>
              <tr className="border-t-2 border-slate-300 bg-slate-50 font-bold">
                <th scope="row" className="px-2 py-2 text-start sm:px-3">
                  {t.total}
                </th>
                <td className={cell}>{texts.familyColor.percent(100)}</td>
                <td className={cell} />
                <td className={cell} />
                <td className={cell}>{oneDecimal.format(match.result.score)}</td>
              </tr>
            </tfoot>
          )}
        </table>
      </div>
      {/* Each value is rounded on its own, so the column may not add up exactly to the total (audit #4, F-44) */}
      {match && <p className="mt-2 text-xs text-slate-600">{t.roundingNote}</p>}
    </div>
  )
}
