// The "colour language" shared by the family profile and the map (project spec, domain dictionary).
// Every place that shows a colour also shows the domain's name, so no information depends on colour alone.

export type DomainId =
  | 'community'
  | 'education'
  | 'housing'
  | 'nature'
  | 'employment'
  | 'health'
  | 'transport'
  | 'culture'

export interface Domain {
  id: DomainId
  name: string // short name for sliders, chips and legends
  fullName: string // name from the spec's domain dictionary
  color: string
}

export const DOMAINS: Domain[] = [
  { id: 'community', name: 'קהילה', fullName: 'קהילה וחיי קהילה', color: '#E8901C' },
  { id: 'education', name: 'חינוך', fullName: 'חינוך ומצוינות', color: '#2563AB' },
  { id: 'housing', name: 'דיור', fullName: 'דיור וזמינות קרקע', color: '#B0303F' },
  { id: 'nature', name: 'טבע', fullName: 'טבע, נוף ושקט', color: '#00937A' },
  { id: 'employment', name: 'תעסוקה', fullName: 'תעסוקה ומוקדי עבודה', color: '#8B3F96' },
  { id: 'health', name: 'בריאות', fullName: 'בריאות ושירותים', color: '#2FA4D3' },
  { id: 'transport', name: 'תחבורה', fullName: 'תחבורה ונגישות', color: '#A88A22' },
  { id: 'culture', name: 'תרבות', fullName: 'תרבות, פנאי וספורט', color: '#D65A9C' },
]
