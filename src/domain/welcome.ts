// The WELCOME support request (project spec: "request personal guidance from WELCOME; the profile, top areas and
// match reasons are sent to the WELCOME team only after explicit consent").
// Only what the WELCOME team needs to call back is collected (privacy: data minimisation).

export type ContactTime = 'morning' | 'noon' | 'evening'
export const CONTACT_TIMES: ContactTime[] = ['morning', 'noon', 'evening']

export interface WelcomeFormValues {
  fullName: string
  phone: string
  email: string // optional
  contactTime: ContactTime
  consent: boolean
}

export type WelcomeField = 'fullName' | 'phone' | 'email' | 'consent'
export type WelcomeErrors = Partial<Record<WelcomeField, 'required' | 'invalid'>>

export function createEmptyWelcomeForm(): WelcomeFormValues {
  return { fullName: '', phone: '', email: '', contactTime: 'evening', consent: false }
}

// An Israeli mobile or landline number: 0 and 8–9 more digits. Spaces and dashes are allowed ("050-123 4567").
export function isPhone(value: string): boolean {
  return /^0\d{8,9}$/.test(value.replace(/[\s-]/g, ''))
}

// A simple check (something@something.something). The real check is that the team's email reaches the address.
export function isEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
}

// Returns the problem with each field; an empty object means the form can be sent
export function validateWelcomeForm(values: WelcomeFormValues): WelcomeErrors {
  const errors: WelcomeErrors = {}
  if (values.fullName.trim().length < 2) errors.fullName = 'required'
  if (values.phone.trim() === '') errors.phone = 'required'
  else if (!isPhone(values.phone)) errors.phone = 'invalid'
  if (values.email.trim() !== '' && !isEmail(values.email)) errors.email = 'invalid'
  if (!values.consent) errors.consent = 'required'
  return errors
}
