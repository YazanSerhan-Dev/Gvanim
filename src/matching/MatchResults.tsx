import { useState } from 'react'
import { Link } from 'react-router'
import DataLoadStatus from '../components/DataLoadStatus'
import DataNotice from '../components/DataNotice'
import { usePageTitle } from '../components/usePageTitle'
import type { FamilyProfile } from '../domain/profile'
import type { Council, SettlementData } from '../domain/settlements'
import { MAX_COMPARE, toggleCompareId } from '../domain/compare'
import { allWeightsEqual } from '../domain/weights'
import { useSettlementData } from '../services/useSettlementData'
import { useProfile } from '../store/ProfileContext'
import { texts } from '../texts'
import { matchSettlements } from './engine'
import type { MatchResult } from './engine'
import FilteredOutList from './FilteredOutList'
import MatchCard from './MatchCard'

const t = texts.match

const linkButton = 'rounded-xl border border-slate-300 bg-white px-5 py-3 text-center font-medium hover:border-blue-400'

// The family rated every domain the same, so any ranking would only be a general average of all settlements:
// the "league table" the cluster's principles forbid ("match, not ranking"). Ask for priorities instead,
// and list the settlements that pass the filters alphabetically, with no scores.
function BalancedNotice({ matches, councilsById }: { matches: MatchResult[]; councilsById: Map<string, Council> }) {
  const alphabetical = [...matches].sort((a, b) => a.settlement.name.localeCompare(b.settlement.name, texts.locale))

  return (
    <>
      <div className="rounded-xl border border-blue-200 bg-blue-50 p-5">
        <h2 className="text-xl font-bold text-blue-950">{t.balancedTitle}</h2>
        <p className="mt-2 text-slate-700">{t.balancedText}</p>
        <Link
          to="/questionnaire?step=2"
          className="mt-4 inline-block rounded-xl bg-blue-700 px-6 py-3 font-bold text-white hover:bg-blue-800"
        >
          {t.setPriorities}
        </Link>
      </div>

      {alphabetical.length > 0 && (
        <div>
          <h2 className="text-lg font-bold">{t.balancedListTitle(alphabetical.length)}</h2>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {alphabetical.map(({ settlement }) => (
              <li key={settlement.id} className="rounded-lg border border-slate-200 bg-white px-3 py-2">
                <span className="font-medium">{settlement.name}</span>
                <span className="text-sm text-slate-600">
                  {' · '}
                  {texts.settlementTypes[settlement.type]}
                  {councilsById.has(settlement.councilId) && ` · ${councilsById.get(settlement.councilId)?.name}`}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  )
}

// The ranked list for this family, then the filtered-out settlements with their reasons
function Results({ profile, data }: { profile: FamilyProfile; data: SettlementData }) {
  // The settlements the family marked for comparison. They go to the comparison page in its URL.
  const [compareIds, setCompareIds] = useState<string[]>([])

  // Every record was invalid or the source is empty: say so, instead of blaming the family's filters
  if (data.settlements.length === 0) {
    return <p className="rounded-xl bg-slate-100 p-6 text-center text-slate-700">{texts.loading.noData}</p>
  }

  const { matches, filteredOut } = matchSettlements(profile, data.settlements, texts.locale)
  const councilsById = new Map(data.councils.map((council) => [council.id, council]))
  const balanced = allWeightsEqual(profile.weights)

  return (
    <>
      <DataNotice layer={data.layer} />

      {balanced ? (
        <BalancedNotice matches={matches} councilsById={councilsById} />
      ) : (
        <div>
          <h2 className="text-xl font-bold">{t.matchesTitle(matches.length)}</h2>
          {matches.length === 0 ? (
            <p className="mt-3 rounded-xl bg-amber-50 p-4 text-amber-950">{t.noMatches}</p>
          ) : (
            <>
              <p className="mt-1 text-sm text-slate-600">{t.reasonsHelp}</p>
              <p className="mt-1 text-sm text-slate-600">{t.compareHelp(MAX_COMPARE)}</p>
              <ol className="mt-4 space-y-3">
                {matches.map((result, index) => (
                  <MatchCard
                    key={result.settlement.id}
                    result={result}
                    rank={index + 1}
                    council={councilsById.get(result.settlement.councilId)}
                    compareChecked={compareIds.includes(result.settlement.id)}
                    compareDisabled={compareIds.length >= MAX_COMPARE && !compareIds.includes(result.settlement.id)}
                    onToggleCompare={() => setCompareIds((ids) => toggleCompareId(ids, result.settlement.id))}
                  />
                ))}
              </ol>
              {compareIds.length > 0 && (
                <Link
                  to={`/compare?ids=${compareIds.join(',')}`}
                  className="mt-4 inline-block rounded-xl bg-blue-700 px-6 py-3 font-bold text-white hover:bg-blue-800"
                >
                  {t.compareLink(compareIds.length, MAX_COMPARE)}
                </Link>
              )}
            </>
          )}
        </div>
      )}

      {filteredOut.length > 0 && <FilteredOutList results={filteredOut} />}

      <Link to="/questionnaire?step=1" className={`inline-block ${linkButton}`}>
        {t.editAnswers}
      </Link>
    </>
  )
}

export default function MatchResults() {
  const { profile } = useProfile()
  const { state, retry } = useSettlementData()
  usePageTitle(t.title)

  if (profile.track === null) {
    return (
      <section className="mx-auto max-w-xl py-8 text-center">
        <h1 className="text-3xl font-bold text-blue-950">{t.notStartedTitle}</h1>
        <p className="mt-3 text-slate-600">{t.notStarted}</p>
        <Link
          to="/questionnaire"
          className="mt-6 inline-block rounded-xl bg-blue-700 px-6 py-3 font-bold text-white hover:bg-blue-800"
        >
          {t.startQuestionnaire}
        </Link>
      </section>
    )
  }

  return (
    <section className="mx-auto max-w-3xl space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-blue-950">{t.title}</h1>
        <p className="mt-2 text-slate-600">{t.intro}</p>
      </div>

      {state.status === 'ready' ? (
        <Results profile={profile} data={state.data} />
      ) : (
        <DataLoadStatus status={state.status} onRetry={retry} />
      )}
    </section>
  )
}
