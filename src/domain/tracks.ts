// The questionnaire's first step: which WELCOME audience the user belongs to.
// The follow-up questions differ per track. Names and descriptions are in src/texts/.

export type TrackId = 'family' | 'professional' | 'educator' | 'returning'

export const TRACKS: TrackId[] = ['family', 'professional', 'educator', 'returning']

// Type guard: lets TypeScript treat a string from the URL as a TrackId after this check passes
export function isTrackId(value: string | null): value is TrackId {
  return TRACKS.includes(value as TrackId)
}
