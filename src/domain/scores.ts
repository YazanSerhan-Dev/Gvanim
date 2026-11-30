// The 0–100 scale shared by the family's weights and the settlements' domain scores

export const MAX_SCORE = 100

// A valid weight or domain score: a number from 0 to 100
export function isScore(value: unknown): value is number {
  return typeof value === 'number' && value >= 0 && value <= MAX_SCORE
}
