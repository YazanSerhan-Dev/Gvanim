import ChoiceChip from '../components/ChoiceChip'
import { HOUSING_TYPES, SETTLEMENT_TYPES, TRAVEL_TIME_OPTIONS } from '../domain/filters'
import { TRACKS } from '../domain/tracks'
import { texts } from '../texts'
import { useProfile } from './ProfileContext'

// Questionnaire step 1: who you are, and the hard filters
export default function StepIntro() {
  const { profile, dispatch } = useProfile()
  const t = texts.questionnaire.intro

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-blue-950">{t.title}</h1>
        <p className="mt-2 text-slate-600">{t.subtitle}</p>
      </div>

      <fieldset>
        <legend className="mb-3 font-bold">{t.track}</legend>
        <div className="flex flex-wrap gap-2">
          {TRACKS.map((trackId) => (
            <ChoiceChip
              key={trackId}
              label={texts.tracks[trackId].name}
              selected={profile.track === trackId}
              onClick={() => dispatch({ type: 'setTrack', track: trackId })}
            />
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="mb-3 font-bold">{t.settlementTypes}</legend>
        <div className="flex flex-wrap gap-2">
          {SETTLEMENT_TYPES.map((type) => (
            <ChoiceChip
              key={type}
              label={texts.settlementTypes[type]}
              selected={profile.filters.settlementTypes.includes(type)}
              onClick={() => dispatch({ type: 'toggleSettlementType', settlementType: type })}
            />
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="mb-3 font-bold">{t.housingTypes}</legend>
        <div className="flex flex-wrap gap-2">
          {HOUSING_TYPES.map((type) => (
            <ChoiceChip
              key={type}
              label={texts.housingTypes[type]}
              selected={profile.filters.housingTypes.includes(type)}
              onClick={() => dispatch({ type: 'toggleHousingType', housingType: type })}
            />
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="mb-3 font-bold">{t.maxTravel}</legend>
        <div className="flex flex-wrap gap-2">
          {TRAVEL_TIME_OPTIONS.map((minutes) => (
            <ChoiceChip
              key={minutes ?? 'any'}
              label={minutes === null ? t.anyTravel : t.minutes(minutes)}
              selected={profile.filters.maxTravelMinutes === minutes}
              onClick={() => dispatch({ type: 'setMaxTravelMinutes', minutes })}
            />
          ))}
        </div>
      </fieldset>
    </div>
  )
}
