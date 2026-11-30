import { DOMAINS } from '../domain/domains'
import { texts } from '../texts'
import { useProfile } from './ProfileContext'

const IMPORTANT_WEIGHT = 60 // "important" and above on the step 2 slider
const DEFAULT_THRESHOLD = 65 // the spec's example: education 65 and up

// Questionnaire step 3: a must-have minimum score for the domains the family marked as important
export default function StepThresholds() {
  const { profile, dispatch } = useProfile()
  const t = texts.questionnaire.thresholds
  const importantDomains = DOMAINS.filter((domain) => profile.weights[domain.id] >= IMPORTANT_WEIGHT)

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-blue-950">{t.title}</h1>
        <p className="mt-2 text-slate-600">{t.subtitle}</p>
      </div>

      {importantDomains.length === 0 && <p className="rounded-xl bg-amber-50 p-4 text-amber-900">{t.noneImportant}</p>}

      <div className="space-y-4">
        {importantDomains.map((domain) => {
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
                  style={{ accentColor: domain.color }}
                />
                <span className="size-3 rounded-full" style={{ backgroundColor: domain.color }} aria-hidden="true" />
                <span className="font-medium">{name}</span>
                <span className="text-sm text-slate-500">{t.toggle}</span>
              </label>

              {threshold !== undefined && (
                <div className="mt-3">
                  <p className="text-sm text-slate-700">{t.minScore(threshold)}</p>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    step={5}
                    value={threshold}
                    onChange={(event) =>
                      dispatch({ type: 'setThreshold', domain: domain.id, value: Number(event.target.value) })
                    }
                    aria-label={`${name}: ${t.minScore(threshold)}`}
                    className="mt-1 w-full cursor-pointer"
                    style={{ accentColor: domain.color }}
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
