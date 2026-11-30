import { useEffect } from 'react'
import { useSearchParams } from 'react-router'
import { isTrackId } from '../domain/tracks'
import { useProfile } from '../profile/ProfileContext'
import Questionnaire from '../profile/Questionnaire'

export default function QuestionnairePage() {
  // The home page links here with ?track=family (or another track). Anything invalid is ignored.
  const [searchParams] = useSearchParams()
  const trackParam = searchParams.get('track')
  const { dispatch } = useProfile()

  useEffect(() => {
    if (isTrackId(trackParam)) {
      dispatch({ type: 'setTrack', track: trackParam })
    }
  }, [trackParam, dispatch])

  return <Questionnaire />
}
