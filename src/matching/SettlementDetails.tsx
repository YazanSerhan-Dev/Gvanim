import { Link, useParams } from 'react-router'
import DataLoadStatus from '../components/DataLoadStatus'
import DataNotice from '../components/DataNotice'
import { usePageTitle } from '../components/usePageTitle'
import { domainById } from '../domain/domains'
import type { FamilyProfile } from '../domain/profile'
import { averageScores } from '../domain/settlements'
import type { Settlement, SettlementData } from '../domain/settlements'
import { allWeightsEqual, weightShares } from '../domain/weights'
import { useSettlementData } from '../services/useSettlementData'
import { useProfile } from '../store/ProfileContext'
import { texts } from '../texts'
import { filterReasons, matchSettlement, whyHere } from './engine'
import { filterReasonKey, filterReasonText } from './filterReasonText'
import ScoreBreakdown from './ScoreBreakdown'

const t = texts.settlement

const primaryButton = 'inline-block rounded-xl bg-blue-700 px-6 py-3 font-bold text-white hover:bg-blue-800'

// Why the settlement fails the family's filters. Filters don't depend on the weights, so this is shown
// in every state of the page, the same as the filtered-out list on the match page.
function FilterWarning({ profile, settlement }: { profile: FamilyProfile; settlement: Settlement }) {
  const reasons = filterReasons(profile, settlement)
  if (reasons.length === 0) return null

  return (
    <div className="rounded-xl bg-amber-50 p-4 text-amber-950">
      <p className="font-bold">{t.filteredTitle}</p>
      <ul className="mt-1 list-disc ps-5 text-sm">
        {reasons.map((reason) => (
          <li key={filterReasonKey(reason)}>{filterReasonText(reason, settlement)}</li>
        ))}
      </ul>
    </div>
  )
}

// The family's match with one settlement: the score, why it fits, and what the score is made of
function MatchDetails({ profile, settlement, data }: { profile: FamilyProfile; settlement: Settlement; data: SettlementData }) {
  // The baseline is the whole cluster, the same as on the match list
  const averages = averageScores(data.settlements)

  // Before the questionnaire, or with every domain rated the same, there's no personal score to show
  // (a score from equal weights would only be a general average). Show the settlement's profile instead.
  if (profile.track === null || allWeightsEqual(profile.weights)) {
    return (
      <>
        <div className="rounded-xl border border-blue-200 bg-blue-50 p-5">
          {profile.track === null ? (
            <>
              <p className="text-slate-700">{t.notStarted}</p>
              <Link to="/questionnaire" className={`mt-4 ${primaryButton}`}>
                {t.startQuestionnaire}
              </Link>
            </>
          ) : (
            <>
              <h2 className="text-xl font-bold text-blue-950">{texts.match.balancedTitle}</h2>
              <p className="mt-2 text-slate-700">{texts.match.balancedText}</p>
              <Link to="/questionnaire?step=2" className={`mt-4 ${primaryButton}`}>
                {texts.match.setPriorities}
              </Link>
            </>
          )}
        </div>
        <FilterWarning profile={profile} settlement={settlement} />
        <ScoreBreakdown settlement={settlement} averages={averages} />
      </>
    )
  }

  const result = matchSettlement(profile, settlement, averages)
  const strengths = whyHere(result)

  return (
    <>
      <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-5">
        <div>
          <p className="text-sm text-slate-600">{t.yourScore}</p>
          <p className="text-4xl font-bold text-blue-900">
            {Math.round(result.score)} <span className="text-base font-normal text-slate-600">{t.scoreOutOf}</span>
          </p>
        </div>
        <FilterWarning profile={profile} settlement={settlement} />
      </div>

      <div>
        <h2 className="text-xl font-bold">{t.whyHereTitle}</h2>
        {strengths.length > 0 ? (
          <>
            <p className="mt-1 text-sm text-slate-600">{t.whyHereIntro(settlement.name)}</p>
            <ul className="mt-3 space-y-2">
              {strengths.map((strength) => (
                <li key={strength.domain} className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4">
                  <span
                    className="mt-1.5 size-3 shrink-0 rounded-full"
                    style={{ backgroundColor: domainById(strength.domain).color }}
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-bold">{texts.domains[strength.domain].fullName}</p>
                    <p className="text-sm text-slate-700">
                      {t.strengthItem(Math.round(strength.score), Math.round(strength.average))}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </>
        ) : (
          <p className="mt-2 text-slate-700">{t.noStrengths(settlement.name)}</p>
        )}
      </div>

      <ScoreBreakdown settlement={settlement} averages={averages} match={{ result, shares: weightShares(profile.weights) }} />
    </>
  )
}

// The "why here" page for one settlement (/settlements/:id)
export default function SettlementDetails() {
  const { id } = useParams()
  const { profile } = useProfile()
  const { state, retry } = useSettlementData()

  const data = state.status === 'ready' ? state.data : null
  const settlement = data?.settlements.find((candidate) => candidate.id === id)
  const council = settlement && data?.councils.find((candidate) => candidate.id === settlement.councilId)

  // One heading for every state, so the focus that Layout moves to it stays on the same element
  const heading = settlement ? settlement.name : data ? t.notFoundTitle : t.title
  usePageTitle(settlement ? t.pageTitle(settlement.name) : heading)

  return (
    <section className="mx-auto max-w-3xl space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-blue-950">{heading}</h1>
        {settlement && (
          <p className="mt-1 text-slate-600">
            {texts.settlementTypes[settlement.type]}
            {council && ` · ${council.name}`}
          </p>
        )}
      </div>

      {state.status !== 'ready' ? (
        <DataLoadStatus status={state.status} onRetry={retry} />
      ) : !settlement ? (
        <p className="text-slate-700">{t.notFound}</p>
      ) : (
        <>
          <DataNotice layer={state.data.layer} />
          <MatchDetails profile={profile} settlement={settlement} data={state.data} />
        </>
      )}

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <Link
          to="/match"
          className="rounded-xl border border-slate-300 bg-white px-6 py-3 text-center font-medium hover:border-blue-400"
        >
          {t.backToList}
        </Link>
        {settlement && (
          <Link to="/welcome" className="text-center text-blue-800 underline hover:text-blue-950">
            {t.requestSupport}
          </Link>
        )}
      </div>
    </section>
  )
}
