// Hard filters: they don't change the family's colour, they limit where we search (project spec).
// The spec's third hard filter, the maximum travel time to work, isn't asked yet: it needs to know
// where the family works, which is a question for the interview with the cluster.

export type SettlementType = 'city' | 'localCouncil' | 'community' | 'moshav' | 'kibbutz'

export const SETTLEMENT_TYPES: SettlementType[] = ['city', 'localCouncil', 'community', 'moshav', 'kibbutz']

export type HousingType = 'selfBuild' | 'apartment' | 'rental'

export const HOUSING_TYPES: HousingType[] = ['selfBuild', 'apartment', 'rental']
