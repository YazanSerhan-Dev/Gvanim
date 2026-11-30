import { he } from './he'

// The interface language. Today only Hebrew. A new language is a new file with the same shape as he.ts.
export type Texts = typeof he

export const texts: Texts = he
