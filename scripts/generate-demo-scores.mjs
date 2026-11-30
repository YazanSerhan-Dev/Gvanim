// Regenerates the demo scores in public/data/settlements.json. Run it with: npm run demo-data
//
// Every score is a number from 60 to 80, computed from the settlement's id and the domain's name.
// It looks random but is always the same, so running the script again gives the same file.
// There is deliberately no pattern by settlement type, size or community, and the band is narrow,
// so no real place is made to look weak by invented numbers.
// Real scores will come from the cluster's regional GIS and replace these.

import { readFileSync, writeFileSync } from 'node:fs'

const FILE = new URL('../public/data/settlements.json', import.meta.url)
// Must match the domain ids in src/domain/domains.ts (a test fails if a score is missing)
const DOMAINS = ['community', 'education', 'housing', 'nature', 'employment', 'health', 'transport', 'culture']
const LOWEST = 60
const HIGHEST = 80
const SOURCE = 'נתוני הדגמה של צוות B10: שמות יישובים אמיתיים, ציונים אקראיים בטווח 60–80'

// FNV-1a, a small well-known string hash: the same text always gives the same number
function hash(text) {
  let value = 2166136261
  for (let i = 0; i < text.length; i++) {
    value ^= text.charCodeAt(i)
    value = Math.imul(value, 16777619)
  }
  return value >>> 0 // as a positive whole number
}

const data = JSON.parse(readFileSync(FILE, 'utf8'))

for (const settlement of data.settlements) {
  for (const domain of DOMAINS) {
    settlement.scores[domain] = LOWEST + (hash(`${settlement.id}:${domain}`) % (HIGHEST - LOWEST + 1))
  }
}
data.layer.source = SOURCE
data.layer.updatedAt = new Date().toISOString().slice(0, 10)
data.layer.synthetic = true

writeFileSync(FILE, `${JSON.stringify(data, null, 2)}\n`)
console.log(`Demo scores regenerated for ${data.settlements.length} settlements (${LOWEST}–${HIGHEST}).`)
