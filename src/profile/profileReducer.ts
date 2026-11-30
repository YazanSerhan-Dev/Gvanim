import type { DomainId } from '../domain/domains'
import type { HousingType, SettlementType } from '../domain/filters'
import { createEmptyProfile } from '../domain/profile'
import type { FamilyProfile } from '../domain/profile'
import type { TrackId } from '../domain/tracks'

// Every way the family profile can change. Components call dispatch({ type: ..., ... }) with one of these.
// The union type means TypeScript checks that each action carries the right fields.
export type ProfileAction =
  | { type: 'setTrack'; track: TrackId }
  | { type: 'setWeight'; domain: DomainId; value: number }
  | { type: 'setThreshold'; domain: DomainId; value: number | null } // null removes the threshold
  | { type: 'toggleSettlementType'; settlementType: SettlementType }
  | { type: 'toggleHousingType'; housingType: HousingType }
  | { type: 'setMaxTravelMinutes'; minutes: number | null }
  | { type: 'reset' }

// Adds the item if it's missing, removes it if it's there. <T> lets it work for any list type.
function toggle<T>(list: T[], item: T): T[] {
  return list.includes(item) ? list.filter((x) => x !== item) : [...list, item]
}

// Takes the current profile and an action, and returns a NEW profile (never changes the old one).
export function profileReducer(profile: FamilyProfile, action: ProfileAction): FamilyProfile {
  switch (action.type) {
    case 'setTrack':
      return { ...profile, track: action.track }

    case 'setWeight':
      return { ...profile, weights: { ...profile.weights, [action.domain]: action.value } }

    case 'setThreshold': {
      const thresholds = { ...profile.thresholds }
      if (action.value === null) {
        delete thresholds[action.domain]
      } else {
        thresholds[action.domain] = action.value
      }
      return { ...profile, thresholds }
    }

    case 'toggleSettlementType':
      return {
        ...profile,
        filters: { ...profile.filters, settlementTypes: toggle(profile.filters.settlementTypes, action.settlementType) },
      }

    case 'toggleHousingType':
      return {
        ...profile,
        filters: { ...profile.filters, housingTypes: toggle(profile.filters.housingTypes, action.housingType) },
      }

    case 'setMaxTravelMinutes':
      return { ...profile, filters: { ...profile.filters, maxTravelMinutes: action.minutes } }

    case 'reset':
      return createEmptyProfile()
  }
}
