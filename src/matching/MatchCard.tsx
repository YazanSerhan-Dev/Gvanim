import { Link } from 'react-router'
import DomainChip from '../components/DomainChip'
import type { Council } from '../domain/settlements'
import { texts } from '../texts'
import { whyHere } from './engine'
import type { MatchResult } from './engine'

interface MatchCardProps {
  result: MatchResult
  rank: number
  council: Council | undefined
  compareChecked: boolean
  compareDisabled: boolean // the comparison is full and this settlement isn't in it
  onToggleCompare: () => void
}

// One settlement in the ranked list: its match score and why it's a match, with the numbers behind it
export default function MatchCard({ result, rank, council, compareChecked, compareDisabled, onToggleCompare }: MatchCardProps) {
  const t = texts.match
  const { settlement } = result
  const strengths = whyHere(result)

  return (
    <li className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-start gap-4">
        {/* The <ol> already tells screen readers the position, so the circle is only visual */}
        <span
          className="flex size-9 shrink-0 items-center justify-center rounded-full bg-blue-900 font-bold text-white"
          aria-hidden="true"
        >
          {rank}
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="text-lg font-bold">{settlement.name}</h3>
          <p className="text-sm text-slate-600">
            {texts.settlementTypes[settlement.type]}
            {council && ` · ${council.name}`}
          </p>
        </div>
        {/* A weighted average of 0–100 scores, not a percentage */}
        <div className="text-end">
          <p className="text-xs text-slate-600">{t.score}</p>
          <p className="text-2xl font-bold text-blue-900">{Math.round(result.score)}</p>
          <p className="text-xs text-slate-600">{t.scoreOutOf}</p>
        </div>
      </div>

      <div className="mt-3">
        <span className="text-sm text-slate-600">{t.reasonsLabel}:</span>
        {strengths.length > 0 ? (
          <ul className="mt-1 flex flex-wrap gap-2">
            {strengths.map((strength) => (
              <li key={strength.domain}>
                <DomainChip
                  domainId={strength.domain}
                  detail={t.strengthDetail(Math.round(strength.score), Math.round(strength.average))}
                />
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-1 text-sm text-slate-600">{t.noStrengths}</p>
        )}
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2">
        <Link
          to={`/settlements/${settlement.id}`}
          aria-label={t.details(settlement.name)}
          className="text-sm text-blue-800 underline hover:text-blue-950"
        >
          {t.detailsShort}
        </Link>
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            className="size-4 accent-blue-700"
            checked={compareChecked}
            disabled={compareDisabled}
            onChange={onToggleCompare}
            aria-label={t.compareToggleLabel(settlement.name)}
          />
          {t.compareToggle}
        </label>
      </div>
    </li>
  )
}
