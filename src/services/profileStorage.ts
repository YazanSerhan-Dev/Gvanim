import { createEmptyProfile } from '../domain/profile'
import type { FamilyProfile } from '../domain/profile'

const STORAGE_KEY = 'gvanim.profile'

// sessionStorage keeps the answers through a page refresh and deletes them when the tab is closed.
// Nothing leaves the user's device, which fits the spec: anonymous by default, saved longer only with consent.

export function loadProfile(): FamilyProfile {
  const empty = createEmptyProfile()
  try {
    const saved = sessionStorage.getItem(STORAGE_KEY)
    if (!saved) return empty
    const parsed = JSON.parse(saved)
    // Start from an empty profile so that fields added in a newer version of the app still exist
    return {
      ...empty,
      ...parsed,
      weights: { ...empty.weights, ...parsed.weights },
      filters: { ...empty.filters, ...parsed.filters },
    }
  } catch {
    // Broken JSON or storage blocked by the browser: start fresh instead of crashing
    return empty
  }
}

export function saveProfile(profile: FamilyProfile): void {
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(profile))
  } catch {
    // Storage blocked or full: the answers still work, they just won't survive a refresh
  }
}
