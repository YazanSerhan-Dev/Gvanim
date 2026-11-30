import { describe, expect, it } from 'vitest'
import demoData from '../../public/data/settlements.json'
import { parseSettlementData } from './settlements'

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

  it('treats data as synthetic unless it says synthetic: false', () => {
    expect(parseSettlementData({ ...withSettlements([]), layer: { source: 's', updatedAt: '2026-11-30' } }).layer.synthetic).toBe(true)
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
})
