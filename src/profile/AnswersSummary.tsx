import { DOMAINS } from '../domain/domains'
import type { FamilyProfile } from '../domain/profile'
import { texts } from '../texts'

interface AnswersSummaryProps {
  profile: FamilyProfile
}

// "What you chose": the track, the hard filters and the must-have thresholds, as a term/value list
export default function AnswersSummary({ profile }: AnswersSummaryProps) {
  const t = texts.familyColor
  const { settlementTypes, housingTypes, maxTravelMinutes } = profile.filters

  const thresholds: string[] = []
  for (const domain of DOMAINS) {
    const score = profile.thresholds[domain.id]
    if (score !== undefined) {
      thresholds.push(t.thresholdItem(texts.domains[domain.id].name, score))
    }
  }

  const rows = [
    { term: t.track, value: profile.track ? texts.tracks[profile.track].name : '' },
    {
      term: t.settlementTypes,
      value: settlementTypes.length > 0 ? settlementTypes.map((type) => texts.settlementTypes[type]).join(', ') : t.any,
    },
    {
      term: t.housingTypes,
      value: housingTypes.length > 0 ? housingTypes.map((type) => texts.housingTypes[type]).join(', ') : t.any,
    },
    { term: t.maxTravel, value: maxTravelMinutes === null ? t.anyTravel : t.minutes(maxTravelMinutes) },
    { term: t.thresholds, value: thresholds.length > 0 ? thresholds.join(', ') : t.noThresholds },
  ]

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5">
      <h2 className="text-lg font-bold">{t.answersTitle}</h2>
      <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 text-sm">
        {rows.map((row) => (
          <div key={row.term} className="contents">
            <dt className="font-medium text-slate-600">{row.term}</dt>
            <dd>{row.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
