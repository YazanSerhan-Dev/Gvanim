import { DOMAINS } from '../domain/domains'
import { DEFAULT_THRESHOLD, IMPORTANT_WEIGHT, MIN_THRESHOLD } from '../domain/profile'
import { MAX_SCORE } from '../domain/scores'
import { texts } from '../texts'
import { useProfile } from '../store/ProfileContext'

// Questionnaire step 3: a must-have minimum score for the domains the family marked as important.
// A domain that already has a threshold is always shown too, even if its importance was lowered later,
// so the family can always see (and remove) every rule that filters settlements.
export default function StepThresholds() {
  const { profile, dispatch } = useProfile()
  const t = texts.questionnaire.thresholds
  const shownDomains = DOMAINS.filter(
    (domain) => profile.weights[domain.id] >= IMPORTANT_WEIGHT || profile.thresholds[domain.id] !== undefined,
  )

  return (
    <div className="space-y-8">
      {shownDomains.length === 0 && <p className="rounded-xl bg-amber-50 p-4 text-amber-900">{t.noneImportant}</p>}

      <div className="space-y-4">
        {shownDomains.map((domain) => {
          const threshold = profile.thresholds[domain.id]
          const name = texts.domains[domain.id].fullName

          return (
            <div key={domain.id} className="rounded-xl border border-slate-200 bg-white p-4">
              <label className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={threshold !== undefined}
                  onChange={(event) =>
                    dispatch({
                      type: 'setThreshold',
                      domain: domain.id,
                      value: event.target.checked ? DEFAULT_THRESHOLD : null,
                    })
                  }
                  aria-label={`${t.toggle}: ${name}`}
                  className="size-4"
                  style={{ accentColor: domain.controlColor }}
                />
                <span className="size-3 rounded-full" style={{ backgroundColor: domain.color }} aria-hidden="true" />
                <span className="font-medium">{name}</span>
                <span className="text-sm text-slate-600">{t.toggle}</span>
              </label>

              {threshold !== undefined && (
                <div className="mt-3">
                  <p className="text-sm text-slate-700" aria-hidden="true">
                    {t.minScore(threshold)}
                  </p>
                  <input
                    type="range"
                    min={MIN_THRESHOLD}
                    max={MAX_SCORE}
                    step={5}
                    value={threshold}
                    onChange={(event) =>
                      dispatch({ type: 'setThreshold', domain: domain.id, value: Number(event.target.value) })
                    }
                    aria-label={t.sliderLabel(name)}
                    aria-valuetext={t.minScore(threshold)}
                    className="mt-1 w-full cursor-pointer"
                    style={{ accentColor: domain.controlColor }}
                  />
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
