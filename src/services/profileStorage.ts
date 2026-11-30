import { createEmptyProfile, parseProfile } from '../domain/profile'
import type { FamilyProfile } from '../domain/profile'

// The version is part of the key: if the profile's shape ever changes in a way parseProfile can't repair,
// raise it to v2 and old saved answers are simply ignored.
const STORAGE_KEY = 'gvanim.profile.v1'
const OLD_KEYS = ['gvanim.profile'] // keys from earlier versions, removed on load

// sessionStorage keeps the answers through a refresh, only in this browser. Nothing is sent anywhere.
// The user can delete them at any time ("clear my answers").

export function loadProfile(): FamilyProfile {
  try {
    for (const key of OLD_KEYS) sessionStorage.removeItem(key)
    const saved = sessionStorage.getItem(STORAGE_KEY)
    if (!saved) return createEmptyProfile()
    // Saved data is checked value by value, never trusted as-is (it may be from an older version)
    return parseProfile(JSON.parse(saved))
  } catch {
    // Broken JSON or storage blocked by the browser: start fresh instead of crashing
    return createEmptyProfile()
  }
}

export function saveProfile(profile: FamilyProfile): void {
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(profile))
  } catch {
    // Storage blocked or full: the answers still work, they just won't survive a refresh
  }
}
