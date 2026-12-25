import { DOMAINS } from './domains'
import type { DomainId } from './domains'
import { weightShares } from './weights'

// Rules for the comparison screen (project spec: "compare the family's preference profile with up to
// three chosen settlements on a radar chart").

export const MAX_COMPARE = 3

// The chosen settlements travel in the URL (/compare?ids=a,b,c), so a comparison can be bookmarked or shared
// and no extra state is needed. A URL can be edited by hand, so it is never trusted as-is: keep only ids that
// exist in the data, drop repeats, and keep at most MAX_COMPARE.
export function parseCompareIds(param: string | null, validIds: Set<string>): string[] {
  if (!param) return []
  const ids: string[] = []
  for (const id of param.split(',')) {
    const clean = id.trim()
    if (validIds.has(clean) && !ids.includes(clean) && ids.length < MAX_COMPARE) ids.push(clean)
  }
  return ids
}

// Adds the id if it isn't chosen yet (and there is room), or removes it if it is
export function toggleCompareId(ids: string[], id: string): string[] {
  if (ids.includes(id)) return ids.filter((chosen) => chosen !== id)
  if (ids.length >= MAX_COMPARE) return ids
  return [...ids, id]
}

// The family's preferences on the same 0–100 scale as the settlements' scores, so both fit on one radar chart.
// The most important domain is drawn at 100 and the others in proportion to it. This shows the SHAPE of what
// matters to the family; it is not a score.
export function preferenceShape(weights: Record<DomainId, number>): Record<DomainId, number> {
  const shares = weightShares(weights)
  const biggest = Math.max(...DOMAINS.map((domain) => shares[domain.id]))
  const shape = {} as Record<DomainId, number>
  for (const domain of DOMAINS) {
    shape[domain.id] = biggest === 0 ? 0 : (shares[domain.id] / biggest) * 100
  }
  return shape
}
