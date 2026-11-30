import { Link } from 'react-router'
import { usePageTitle } from '../components/usePageTitle'
import type { Domain } from '../domain/domains'
import { allWeightsEqual, rankDomains, totalWeight, weightShares } from '../domain/weights'
import { texts } from '../texts'
import AnswersSummary from './AnswersSummary'
import ColorFingerprint from './ColorFingerprint'
import DomainShares from './DomainShares'
import { useProfile } from '../store/ProfileContext'

const t = texts.familyColor

// Questionnaire step 4, the result: the family's colour (project spec, "the family's colour fingerprint")
export default function FamilyColor() {
  const { profile } = useProfile()
  usePageTitle(t.title)

  // Arrived here without answering (for example from a link): send them to the questionnaire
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

  const shares = weightShares(profile.weights)
  const ranked = rankDomains(profile.weights)
  const balanced = allWeightsEqual(profile.weights) // includes the case where every weight is 0
  // The family's "colour" is its two strongest domains, but only domains that matter at all (weight above 0).
  // When the weights aren't all equal, at least one is above 0, so `first` exists. `second` may not.
  const leading = ranked.filter((domain) => profile.weights[domain.id] > 0)
  const first = leading[0]
  const second: Domain | undefined = leading[1]

  return (
    <section className="mx-auto max-w-2xl space-y-10">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-blue-950">{t.title}</h1>
        <p className="mx-auto mt-2 max-w-lg text-slate-600">{t.intro}</p>
      </div>

      <ColorFingerprint shares={shares} />

      <div className="text-center">
        {balanced ? (
          <>
            <p className="text-4xl font-bold text-blue-950">{t.balancedTitle}</p>
            <p className="mx-auto mt-3 max-w-lg text-lg text-slate-700">{t.balancedDescription}</p>
          </>
        ) : (
          <>
            {/* The strongest domains, each in its colour (the darker shade, readable as large text) */}
            <p className="text-4xl font-bold">
              <span style={{ color: first.controlColor }}>{texts.domains[first.id].name}</span>
              {second && (
                <>
                  {' + '}
                  <span style={{ color: second.controlColor }}>{texts.domains[second.id].name}</span>
                </>
              )}
            </p>
            <p className="mx-auto mt-3 max-w-lg text-lg text-slate-700">
              {second
                ? t.description(texts.domainPhrases[first.id], texts.domainPhrases[second.id])
                : t.descriptionSingle(texts.domainPhrases[first.id])}
            </p>
          </>
        )}
        {totalWeight(profile.weights) === 0 && <p className="mt-3 text-sm text-amber-800">{t.allZeroNote}</p>}
      </div>

      <DomainShares shares={shares} ranked={ranked} />

      <AnswersSummary profile={profile} />

      <div className="flex flex-col gap-3 sm:flex-row">
        <Link
          to="/match"
          className="rounded-xl bg-blue-700 px-6 py-3 text-center font-bold text-white hover:bg-blue-800"
        >
          {t.showMatches}
        </Link>
        <Link
          to="/questionnaire?step=2"
          className="rounded-xl border border-slate-300 bg-white px-6 py-3 text-center font-medium hover:border-blue-400"
        >
          {t.editAnswers}
        </Link>
      </div>

      <p className="text-center">
        <Link to="/welcome" className="text-blue-800 underline hover:text-blue-950">
          {t.requestSupport}
        </Link>
      </p>
    </section>
  )
}
