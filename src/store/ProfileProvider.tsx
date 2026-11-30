import { useEffect, useReducer } from 'react'
import type { ReactNode } from 'react'
import { loadProfile, saveProfile } from '../services/profileStorage'
import { ProfileContext } from './ProfileContext'
import { profileReducer } from './profileReducer'

// Owns the family profile for the whole app (like Board owns the squares in tic-tac-toe).
export default function ProfileProvider({ children }: { children: ReactNode }) {
  // The third argument runs once, on the first render, to load any saved answers
  const [profile, dispatch] = useReducer(profileReducer, undefined, loadProfile)

  // Save after every change
  useEffect(() => {
    saveProfile(profile)
  }, [profile])

  return <ProfileContext.Provider value={{ profile, dispatch }}>{children}</ProfileContext.Provider>
}
