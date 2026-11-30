import { DOMAINS } from '../domain/domains'
import { texts } from '../texts'
import DomainSlider from './DomainSlider'
import { useProfile } from './ProfileContext'

// Questionnaire step 2: how important each of the 8 domains is
export default function StepImportance() {
  const { profile, dispatch } = useProfile()
  const t = texts.questionnaire.importance

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-blue-950">{t.title}</h1>
        <p className="mt-2 text-slate-600">{t.subtitle}</p>
      </div>

      <div className="space-y-6">
        {DOMAINS.map((domain) => (
          <DomainSlider
            key={domain.id}
            domain={domain}
            value={profile.weights[domain.id]}
            onChange={(value) => dispatch({ type: 'setWeight', domain: domain.id, value })}
          />
        ))}
      </div>
    </div>
  )
}
