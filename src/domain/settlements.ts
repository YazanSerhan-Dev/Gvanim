import { DOMAINS } from './domains'
import type { DomainId } from './domains'
import { HOUSING_TYPES, SETTLEMENT_TYPES } from './filters'
import type { HousingType, SettlementType } from './filters'
import { isScore } from './scores'

// The settlement data the match engine works on. Today it comes from a demo file;
// later from the cluster's regional GIS through an API, in this same shape.

export type DomainScores = Record<DomainId, number> // 0–100 per domain

// Where a set of data comes from and when it was last updated: shown to users next to the data (spec: P-5)
export interface DataLayer {
  source: string
  updatedAt: string // ISO date, e.g. "2026-11-30"
  synthetic: boolean // true = made-up demo values, must be labelled as such on screen
}

export type CouncilType = 'city' | 'localCouncil' | 'regionalCouncil'

// A local authority (one of the cluster's 18)
export interface Council {
  id: string
  name: string
  type: CouncilType
}

export interface Settlement {
  id: string
  name: string
  councilId: string
  type: SettlementType
  housingTypes: HousingType[] // the kinds of housing on offer
  scores: DomainScores
}

export interface SettlementData {
  layer: DataLayer
  councils: Council[]
  settlements: Settlement[]
}

const COUNCIL_TYPES: CouncilType[] = ['city', 'localCouncil', 'regionalCouncil']

// Loose shape of a record before it's checked: every field may be missing or wrong
type RawRecord = Record<string, unknown>

function isRecord(value: unknown): value is RawRecord {
  return typeof value === 'object' && value !== null
}

function isDate(value: unknown): value is string {
  return typeof value === 'string' && !Number.isNaN(Date.parse(value))
}

function parseLayer(raw: unknown): DataLayer {
  if (!isRecord(raw) || typeof raw.source !== 'string' || !isDate(raw.updatedAt)) {
    // Without a source and a real update date we can't show the data honestly, so refuse it
    throw new Error('Settlement data has no valid "layer" (source and update date)')
  }
  return { source: raw.source, updatedAt: raw.updatedAt, synthetic: raw.synthetic !== false }
}

function parseCouncil(raw: unknown): Council | null {
  if (!isRecord(raw) || typeof raw.id !== 'string' || typeof raw.name !== 'string') return null
  if (!COUNCIL_TYPES.includes(raw.type as CouncilType)) return null
  return { id: raw.id, name: raw.name, type: raw.type as CouncilType }
}

function parseSettlement(raw: unknown, councilIds: Set<string>): Settlement | null {
  if (!isRecord(raw) || typeof raw.id !== 'string' || typeof raw.name !== 'string') return null
  if (typeof raw.councilId !== 'string' || !councilIds.has(raw.councilId)) return null
  if (!SETTLEMENT_TYPES.includes(raw.type as SettlementType)) return null

  // Every domain needs a score: a settlement with a missing score can't be compared fairly with the others
  const rawScores = isRecord(raw.scores) ? raw.scores : {}
  const scores = {} as DomainScores
  for (const domain of DOMAINS) {
    const value = rawScores[domain.id]
    if (!isScore(value)) return null
    scores[domain.id] = value
  }

  const rawHousing = Array.isArray(raw.housingTypes) ? raw.housingTypes : []
  const housingTypes = HOUSING_TYPES.filter((type) => rawHousing.includes(type))

  return { id: raw.id, name: raw.name, councilId: raw.councilId, type: raw.type as SettlementType, housingTypes, scores }
}

// Keeps the first record for each id. A repeated id would break links (/settlements/:id) and React's list keys.
function withoutDuplicates<T extends { id: string }>(records: T[]): T[] {
  const seen = new Set<string>()
  return records.filter((record) => {
    if (seen.has(record.id)) return false
    seen.add(record.id)
    return true
  })
}

// Checks data from a file or an API and keeps only valid records.
// Throws if the data has no source and date. Invalid or repeated councils and settlements are left out.
export function parseSettlementData(raw: unknown): SettlementData {
  if (!isRecord(raw)) throw new Error('Settlement data is not an object')

  const layer = parseLayer(raw.layer)
  const rawCouncils = Array.isArray(raw.councils) ? raw.councils : []
  const councils = withoutDuplicates(rawCouncils.map(parseCouncil).filter((council) => council !== null))
  const councilIds = new Set(councils.map((council) => council.id))
  const rawSettlements = Array.isArray(raw.settlements) ? raw.settlements : []
  const settlements = withoutDuplicates(
    rawSettlements.map((settlement) => parseSettlement(settlement, councilIds)).filter((settlement) => settlement !== null),
  )

  return { layer, councils, settlements }
}

// The cluster average of every domain: the baseline for "why here" (a settlement's strengths are where it's
// above this average, like the working paper's map). Every settlement counts once, whatever its size.
export function averageScores(settlements: Settlement[]): DomainScores {
  const averages = {} as DomainScores
  for (const domain of DOMAINS) {
    const total = settlements.reduce((sum, settlement) => sum + settlement.scores[domain.id], 0)
    averages[domain.id] = settlements.length === 0 ? 0 : total / settlements.length
  }
  return averages
}
