// The questionnaire's first step: which WELCOME audience the user belongs to.
// The follow-up questions differ per track.

export type TrackId = 'family' | 'professional' | 'educator' | 'returning'

export interface Track {
  id: TrackId
  name: string
  description: string
}

export const TRACKS: Track[] = [
  { id: 'family', name: 'משפחה', description: 'מחפשים בית לכל המשפחה' },
  { id: 'professional', name: 'איש/אשת מקצוע', description: 'עוברים בעקבות עבודה או תחום עיסוק' },
  { id: 'educator', name: 'איש/אשת חינוך', description: 'מורים, גננות ואנשי צוות חינוכי' },
  { id: 'returning', name: 'תושבים חוזרים', description: 'חוזרים לגור בגליל המזרחי' },
]
