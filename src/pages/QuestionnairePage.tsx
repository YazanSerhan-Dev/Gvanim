import { useSearchParams } from 'react-router'
import PagePlaceholder from '../components/PagePlaceholder'
import { TRACKS } from '../domain/tracks'

export default function QuestionnairePage() {
  // The home page links here with ?track=family (or another track id)
  const [searchParams] = useSearchParams()
  const track = TRACKS.find((t) => t.id === searchParams.get('track'))

  return (
    <PagePlaceholder
      title="מה חשוב לכם?"
      description="שאלון של 5–7 דקות בארבעה שלבים: היכרות ומסננים, דירוג שמונת התחומים במחוונים צבעוניים, העדפות עומק וספי חובה, ותוצאה."
    >
      {track && <p className="mt-4 font-medium">המסלול שנבחר: {track.name}</p>}
    </PagePlaceholder>
  )
}
