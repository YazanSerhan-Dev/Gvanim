// Hard filters: they don't change the family's colour, they limit where we search (project spec).

export type SettlementType = 'city' | 'localCouncil' | 'community' | 'moshav' | 'kibbutz'

export const SETTLEMENT_TYPES: SettlementType[] = ['city', 'localCouncil', 'community', 'moshav', 'kibbutz']

export type HousingType = 'selfBuild' | 'apartment' | 'rental'

export const HOUSING_TYPES: HousingType[] = ['selfBuild', 'apartment', 'rental']

// Maximum travel time to work, in minutes. null means "doesn't matter".
export const TRAVEL_TIME_OPTIONS: (number | null)[] = [20, 30, 45, 60, null]
