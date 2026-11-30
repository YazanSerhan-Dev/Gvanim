import ChoiceChip from '../components/ChoiceChip'
import { HOUSING_TYPES, SETTLEMENT_TYPES, TRAVEL_TIME_OPTIONS } from '../domain/filters'
import { TRACKS } from '../domain/tracks'
import { texts } from '../texts'
import { useProfile } from '../store/ProfileContext'

// Questionnaire step 1: who you are (pick one), and the hard filters
export default function StepIntro() {
  const { profile, dispatch } = useProfile()
  const t = texts.questionnaire.intro

  return (
    <div className="space-y-8">
      <fieldset>
        <legend className="mb-3 font-bold">{t.track}</legend>
        <div className="flex flex-wrap gap-2">
          {TRACKS.map((trackId) => (
            <ChoiceChip
              key={trackId}
              type="radio"
              name="track"
              label={texts.tracks[trackId].name}
              checked={profile.track === trackId}
              onChange={() => dispatch({ type: 'setTrack', track: trackId })}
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
              type="checkbox"
              name="settlementTypes"
              label={texts.settlementTypes[type]}
              checked={profile.filters.settlementTypes.includes(type)}
              onChange={() => dispatch({ type: 'toggleSettlementType', settlementType: type })}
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
              type="checkbox"
              name="housingTypes"
              label={texts.housingTypes[type]}
              checked={profile.filters.housingTypes.includes(type)}
              onChange={() => dispatch({ type: 'toggleHousingType', housingType: type })}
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
              type="radio"
              name="maxTravel"
              label={minutes === null ? t.anyTravel : t.minutes(minutes)}
              checked={profile.filters.maxTravelMinutes === minutes}
              onChange={() => dispatch({ type: 'setMaxTravelMinutes', minutes })}
            />
          ))}
        </div>
      </fieldset>
    </div>
  )
}
