import { Link } from 'react-router'
import DataLoadStatus from '../components/DataLoadStatus'
import DataNotice from '../components/DataNotice'
import { usePageTitle } from '../components/usePageTitle'
import type { FamilyProfile } from '../domain/profile'
import type { SettlementData } from '../domain/settlements'
import { useSettlementData } from '../services/useSettlementData'
import { useProfile } from '../store/ProfileContext'
import { texts } from '../texts'
import { matchSettlements } from './engine'
import FilteredOutList from './FilteredOutList'
import MatchCard from './MatchCard'

const t = texts.match

const linkButton = 'rounded-xl border border-slate-300 bg-white px-5 py-3 text-center font-medium hover:border-blue-400'

// The ranked list for this family, then the filtered-out settlements with their reasons
function Results({ profile, data }: { profile: FamilyProfile; data: SettlementData }) {
  const { matches, filteredOut } = matchSettlements(profile, data.settlements)
  const councilsById = new Map(data.councils.map((council) => [council.id, council]))

  return (
    <>
      <DataNotice layer={data.layer} />

      {profile.filters.maxTravelMinutes !== null && (
        <p className="rounded-xl bg-slate-100 p-4 text-sm text-slate-700">{t.travelNotApplied}</p>
      )}

      <div>
        <h2 className="text-xl font-bold">{t.matchesTitle(matches.length)}</h2>
        {matches.length === 0 ? (
          <p className="mt-3 rounded-xl bg-amber-50 p-4 text-amber-950">{t.noMatches}</p>
        ) : (
          <ol className="mt-4 space-y-3">
            {matches.map((result, index) => (
              <MatchCard
                key={result.settlement.id}
                result={result}
                rank={index + 1}
                council={councilsById.get(result.settlement.councilId)}
              />
            ))}
          </ol>
        )}
      </div>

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
