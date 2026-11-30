import { parseSettlementData } from '../domain/settlements'
import type { SettlementData } from '../domain/settlements'

// Today the data is a static file in public/data. When the cluster's GIS API is ready, only this file changes:
// fetch from the API instead, and keep returning the same SettlementData shape.
// BASE_URL keeps the path right even if the site is hosted under a sub-folder.
const DATA_URL = `${import.meta.env.BASE_URL}data/settlements.json`

// Loaded once and shared by every page, so moving between pages doesn't download the data again
let cache: Promise<SettlementData> | null = null

async function fetchSettlementData(): Promise<SettlementData> {
  const response = await fetch(DATA_URL)
  if (!response.ok) {
    throw new Error(`Settlement data failed to load (HTTP ${response.status})`)
  }
  const raw: unknown = await response.json()
  // Never trust data as it arrives: keep only valid records (see domain/settlements.ts)
  return parseSettlementData(raw)
}

export function loadSettlementData(): Promise<SettlementData> {
  if (!cache) {
    cache = fetchSettlementData().catch((error: unknown) => {
      cache = null // don't keep a failure: the next call (a retry) tries again
      throw error
    })
  }
  return cache
}
