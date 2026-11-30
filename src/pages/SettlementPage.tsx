import { useParams } from 'react-router'
import PagePlaceholder from '../components/PagePlaceholder'

export default function SettlementPage() {
  // :id in the route path /settlements/:id
  const { id } = useParams()

  return (
    <PagePlaceholder
      title="למה כאן?"
      description="פרטי היישוב: ציון ההתאמה, שלוש הסיבות העיקריות להתאמה לפי התחומים שתרמו הכי הרבה, ומקור ותאריך העדכון של הנתונים."
    >
      <p className="mt-4 text-sm text-slate-500">מזהה יישוב: {id}</p>
    </PagePlaceholder>
  )
}
