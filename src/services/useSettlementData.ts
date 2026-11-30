import { useEffect, useState } from 'react'
import type { SettlementData } from '../domain/settlements'
import { loadSettlementData } from './settlementService'

// The three states every screen that shows settlement data must handle
type SettlementDataState =
  | { status: 'loading' }
  | { status: 'error' }
  | { status: 'ready'; data: SettlementData }

// React hook: loads the settlement data and tells the component which state it's in.
// retry() tries again after an error (for example, a dropped connection on a phone).
export function useSettlementData() {
  const [state, setState] = useState<SettlementDataState>({ status: 'loading' })
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let cancelled = false // the user may leave the page before the data arrives
    loadSettlementData()
      .then((data) => {
        if (!cancelled) setState({ status: 'ready', data })
      })
      .catch((error: unknown) => {
        console.error(error)
        if (!cancelled) setState({ status: 'error' })
      })
    return () => {
      cancelled = true
    }
  }, [attempt])

  function retry() {
    setState({ status: 'loading' })
    setAttempt((count) => count + 1)
  }

  return { state, retry }
}
