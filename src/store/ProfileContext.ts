import { createContext, useContext } from 'react'
import type { Dispatch } from 'react'
import type { FamilyProfile } from '../domain/profile'
import type { ProfileAction } from './profileReducer'

interface ProfileContextValue {
  profile: FamilyProfile
  dispatch: Dispatch<ProfileAction>
}

// Shared by every page that needs the family's answers, so we don't pass them down through every component.
export const ProfileContext = createContext<ProfileContextValue | null>(null)

export function useProfile(): ProfileContextValue {
  const value = useContext(ProfileContext)
  if (!value) {
    throw new Error('useProfile must be used inside <ProfileProvider>')
  }
  return value
}
