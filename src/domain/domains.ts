// The "colour language" shared by the family profile and the map (project spec, domain dictionary).
// Names are in src/texts/ so the interface can be translated. Every place that shows a colour
// also shows the domain's name, so no information depends on colour alone.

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
  color: string
}

export const DOMAINS: Domain[] = [
  { id: 'community', color: '#E8901C' },
  { id: 'education', color: '#2563AB' },
  { id: 'housing', color: '#B0303F' },
  { id: 'nature', color: '#00937A' },
  { id: 'employment', color: '#8B3F96' },
  { id: 'health', color: '#2FA4D3' },
  { id: 'transport', color: '#A88A22' },
  { id: 'culture', color: '#D65A9C' },
]
