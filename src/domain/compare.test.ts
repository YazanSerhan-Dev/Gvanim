import { describe, expect, it } from 'vitest'
import { MAX_COMPARE, parseCompareIds, preferenceShape, toggleCompareId } from './compare'

const valid = new Set(['a', 'b', 'c', 'd'])

describe('parseCompareIds', () => {
  it('returns nothing for a missing or empty parameter', () => {
    expect(parseCompareIds(null, valid)).toEqual([])
    expect(parseCompareIds('', valid)).toEqual([])
  })

  it('keeps only ids that exist in the data, without repeats', () => {
    expect(parseCompareIds('a,zzz,b,a', valid)).toEqual(['a', 'b'])
  })

  it('keeps at most MAX_COMPARE ids', () => {
    expect(parseCompareIds('a,b,c,d', valid)).toHaveLength(MAX_COMPARE)
  })
})

describe('toggleCompareId', () => {
  it('adds an id that is not chosen', () => {
    expect(toggleCompareId(['a'], 'b')).toEqual(['a', 'b'])
  })

  it('removes an id that is already chosen', () => {
    expect(toggleCompareId(['a', 'b'], 'a')).toEqual(['b'])
  })

  it('does not add a fourth settlement', () => {
    expect(toggleCompareId(['a', 'b', 'c'], 'd')).toEqual(['a', 'b', 'c'])
  })
})

describe('preferenceShape', () => {
  it('draws the most important domain at 100 and the others in proportion', () => {
    const shape = preferenceShape({ community: 80, education: 40, housing: 0, nature: 20, employment: 0, health: 0, transport: 0, culture: 0 })
    expect(shape.community).toBeCloseTo(100, 10)
    expect(shape.education).toBeCloseTo(50, 10)
    expect(shape.nature).toBeCloseTo(25, 10)
    expect(shape.housing).toBe(0)
  })

  it('draws every domain at 100 when all weights are equal', () => {
    const shape = preferenceShape({ community: 50, education: 50, housing: 50, nature: 50, employment: 50, health: 50, transport: 50, culture: 50 })
    expect(shape.culture).toBeCloseTo(100, 10)
  })
})
