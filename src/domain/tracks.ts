// The questionnaire's first step: which WELCOME audience the user belongs to.
// The follow-up questions differ per track. Names and descriptions are in src/texts/.

export type TrackId = 'family' | 'professional' | 'educator' | 'returning'

export const TRACKS: TrackId[] = ['family', 'professional', 'educator', 'returning']

// Type guard: lets TypeScript treat a value from the URL or from storage as a TrackId after this check passes
export function isTrackId(value: unknown): value is TrackId {
  return TRACKS.includes(value as TrackId)
}
