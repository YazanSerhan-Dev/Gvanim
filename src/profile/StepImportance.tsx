import { DOMAINS } from '../domain/domains'
import DomainSlider from './DomainSlider'
import { useProfile } from '../store/ProfileContext'

// Questionnaire step 2: how important each of the 8 domains is
export default function StepImportance() {
  const { profile, dispatch } = useProfile()

  return (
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
  )
}
