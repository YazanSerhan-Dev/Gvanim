import { useParams } from 'react-router'
import PagePlaceholder from '../components/PagePlaceholder'
import { texts } from '../texts'

export default function SettlementPage() {
  // :id in the route path /settlements/:id
  const { id } = useParams()

  return (
    <PagePlaceholder title={texts.pages.settlement.title} description={texts.pages.settlement.description}>
      <p className="mt-4 text-sm text-slate-600">
        {texts.pages.settlement.idLabel} {id}
      </p>
    </PagePlaceholder>
  )
}
