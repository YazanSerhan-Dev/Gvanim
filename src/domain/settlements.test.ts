import { describe, expect, it } from 'vitest'
import demoData from '../../public/data/settlements.json'
import { averageScores, parseSettlementData } from './settlements'

const scores = { community: 70, education: 70, housing: 70, nature: 70, employment: 70, health: 70, transport: 70, culture: 70 }
const layer = { source: 'test', updatedAt: '2026-11-30', synthetic: true }
const councils = [{ id: 'c1', name: 'מועצה', type: 'regionalCouncil' }]

function withSettlements(settlements: unknown[]) {
  return { layer, councils, settlements }
}

describe('parseSettlementData', () => {
  it('reads a valid settlement', () => {
    const data = parseSettlementData(
      withSettlements([{ id: 's1', name: 'יישוב', councilId: 'c1', type: 'moshav', housingTypes: ['rental'], scores }]),
    )
    expect(data.settlements).toEqual([{ id: 's1', name: 'יישוב', councilId: 'c1', type: 'moshav', housingTypes: ['rental'], scores }])
    expect(data.layer).toEqual(layer)
  })

  it('leaves out settlements that are missing a score, have a score out of range, an unknown council or an unknown type', () => {
    const { community: _, ...missingCommunity } = scores
    const data = parseSettlementData(
      withSettlements([
        { id: 'missing-score', name: 'א', councilId: 'c1', type: 'moshav', housingTypes: [], scores: missingCommunity },
        { id: 'out-of-range', name: 'ב', councilId: 'c1', type: 'moshav', housingTypes: [], scores: { ...scores, health: 140 } },
        { id: 'unknown-council', name: 'ג', councilId: 'nowhere', type: 'moshav', housingTypes: [], scores },
        { id: 'unknown-type', name: 'ד', councilId: 'c1', type: 'castle', housingTypes: [], scores },
        { id: 'ok', name: 'ה', councilId: 'c1', type: 'kibbutz', housingTypes: [], scores },
      ]),
    )
    expect(data.settlements.map((settlement) => settlement.id)).toEqual(['ok'])
  })

  it('drops housing types it does not know', () => {
    const data = parseSettlementData(
      withSettlements([{ id: 's1', name: 'א', councilId: 'c1', type: 'moshav', housingTypes: ['rental', 'tent'], scores }]),
    )
    expect(data.settlements[0].housingTypes).toEqual(['rental'])
  })

  it('refuses data without a source and an update date', () => {
    expect(() => parseSettlementData({ councils, settlements: [] })).toThrow()
  })

  it('refuses an update date that is not a real date', () => {
    expect(() => parseSettlementData({ ...withSettlements([]), layer: { ...layer, updatedAt: 'yesterday' } })).toThrow()
  })

  it('keeps only the first settlement when an id appears twice (audit #3, F-40)', () => {
    const data = parseSettlementData(
      withSettlements([
        { id: 'twice', name: 'ראשון', councilId: 'c1', type: 'moshav', housingTypes: [], scores },
        { id: 'twice', name: 'שני', councilId: 'c1', type: 'moshav', housingTypes: [], scores },
      ]),
    )
    expect(data.settlements.map((settlement) => settlement.name)).toEqual(['ראשון'])
  })

  it('treats data as synthetic unless it says synthetic: false', () => {
    expect(parseSettlementData({ ...withSettlements([]), layer: { source: 's', updatedAt: '2026-11-30' } }).layer.synthetic).toBe(true)
  })
})

describe('averageScores', () => {
  it('averages every domain over the settlements', () => {
    const low = { id: 'a', name: 'א', councilId: 'c1', type: 'moshav' as const, housingTypes: [], scores: { ...scores, education: 60 } }
    const high = { ...low, id: 'b', scores: { ...scores, education: 80 } }
    expect(averageScores([low, high]).education).toBe(70)
    expect(averageScores([low, high]).community).toBe(70)
  })
})

describe('the demo data file', () => {
  it('has no invalid records (nothing is silently left out)', () => {
    const data = parseSettlementData(demoData)
    expect(data.councils).toHaveLength(demoData.councils.length)
    expect(data.settlements).toHaveLength(demoData.settlements.length)
  })

  it('is labelled as synthetic', () => {
    expect(parseSettlementData(demoData).layer.synthetic).toBe(true)
  })

  it('has unique settlement ids', () => {
    const ids = demoData.settlements.map((settlement) => settlement.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('keeps every demo score in the neutral 60–80 band, so no real place looks weak (audit #3, F-14)', () => {
    const allScores = parseSettlementData(demoData).settlements.flatMap((settlement) => Object.values(settlement.scores))
    expect(Math.min(...allScores)).toBeGreaterThanOrEqual(60)
    expect(Math.max(...allScores)).toBeLessThanOrEqual(80)
  })
})
