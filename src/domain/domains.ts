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
  color: string // the domain's colour, for dots, legends, charts and the map
  // For sliders, checkboxes and large coloured text. At least 3:1 contrast on the slider's light grey track (#EFEFEF):
  // below that, the browser draws the empty part of the slider dark.
  controlColor: string
}

// Record<DomainId, ...> makes TypeScript complain if a domain is missing here.
// The order of this object is the order domains appear on screen.
const DOMAIN_COLORS: Record<DomainId, Omit<Domain, 'id'>> = {
  community: { color: '#E8901C', controlColor: '#B36A00' }, // #E8901C is only 2.5:1 on white
  education: { color: '#2563AB', controlColor: '#2563AB' },
  housing: { color: '#B0303F', controlColor: '#B0303F' },
  nature: { color: '#00937A', controlColor: '#00937A' },
  employment: { color: '#8B3F96', controlColor: '#8B3F96' },
  health: { color: '#2FA4D3', controlColor: '#1D7FA8' }, // #2FA4D3 is only 2.85:1 on white
  transport: { color: '#A88A22', controlColor: '#9C7F1E' }, // #A88A22 is only 2.9:1 on the slider's track
  culture: { color: '#D65A9C', controlColor: '#D65A9C' },
}

// One domain's colours, when you only have its id (for example from a match result)
export function domainById(id: DomainId): Domain {
  return { id, ...DOMAIN_COLORS[id] }
}

// The list every screen maps over, built from the object above so it always has every domain
export const DOMAINS: Domain[] = (Object.keys(DOMAIN_COLORS) as DomainId[]).map((id) => ({
  id,
  ...DOMAIN_COLORS[id],
}))
