import { useEffect } from 'react'
import { useSearchParams } from 'react-router'
import { isTrackId } from '../domain/tracks'
import { useProfile } from '../profile/ProfileContext'
import Questionnaire from '../profile/Questionnaire'

export default function QuestionnairePage() {
  // The home page links here with ?track=family (or another track). Anything invalid is ignored.
  const [searchParams, setSearchParams] = useSearchParams()
  const trackParam = searchParams.get('track')
  const { dispatch } = useProfile()

  useEffect(() => {
    if (trackParam === null) return
    if (isTrackId(trackParam)) {
      dispatch({ type: 'setTrack', track: trackParam })
    }
    // Remove ?track= from the URL once used, so a refresh can't undo a track the user changed afterwards.
    // replace: true swaps the history entry instead of adding one, so Back doesn't return to it.
    setSearchParams(
      (params) => {
        const next = new URLSearchParams(params)
        next.delete('track')
        return next
      },
      { replace: true },
    )
  }, [trackParam, dispatch, setSearchParams])

  return <Questionnaire />
}
