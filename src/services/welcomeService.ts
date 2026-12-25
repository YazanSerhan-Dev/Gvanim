import type { DomainId } from '../domain/domains'
import type { TrackId } from '../domain/tracks'
import type { WelcomeFormValues } from '../domain/welcome'

// What the WELCOME team receives: contact details, the family's colour and its leading matches
export interface WelcomeRequest {
  contact: Omit<WelcomeFormValues, 'consent'>
  track: TrackId | null
  leadingDomains: DomainId[]
  topSettlements: { id: string; name: string; reasons: DomainId[] }[]
}

export interface WelcomeResult {
  simulated: boolean // true = the prototype did not really send anything
}

// The only place that will send a request to the WELCOME team. There is no server yet, and the cluster hasn't
// decided how requests reach the team (the contact person described phone calls and manual matching), so the
// prototype sends NOTHING: no network request and no saving. The screen says so honestly.
// Later: POST the request to the server here, and the rest of the app stays the same.
export async function submitWelcomeRequest(request: WelcomeRequest): Promise<WelcomeResult> {
  void request // not sent anywhere yet
  return { simulated: true }
}
