import { Link, useNavigate, useSearchParams } from 'react-router'
import DataLoadStatus from '../components/DataLoadStatus'
import DataNotice from '../components/DataNotice'
import { usePageTitle } from '../components/usePageTitle'
import { MAX_COMPARE, parseCompareIds, preferenceShape, toggleCompareId } from '../domain/compare'
import { DOMAINS } from '../domain/domains'
import type { FamilyProfile } from '../domain/profile'
import { averageScores } from '../domain/settlements'
import type { SettlementData } from '../domain/settlements'
import { allWeightsEqual, sharesToPercents, weightShares } from '../domain/weights'
import { matchSettlement } from '../matching/engine'
import { useSettlementData } from '../services/useSettlementData'
import { useProfile } from '../store/ProfileContext'
import { texts } from '../texts'
import RadarChart from './RadarChart'
import type { RadarSeries } from './RadarChart'

const t = texts.compare

// One colour per chosen settlement. They are not domain colours, and every one is also named in the legend.
const SERIES_COLORS = ['#1E3A8A', '#C2410C', '#0F766E']
const FAMILY_COLOR = '#0F172A'

function Comparison({ profile, data }: { profile: FamilyProfile; data: SettlementData }) {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const byId = new Map(data.settlements.map((settlement) => [settlement.id, settlement]))
  const ids = parseCompareIds(searchParams.get('ids'), new Set(byId.keys()))
  const chosen = ids.map((id) => byId.get(id)).filter((settlement) => settlement !== undefined)

  // The choice lives in the URL; replace (not push) so the Back button doesn't step through every checkbox.
  // The ids are written as-is (not with setSearchParams, which would turn every comma into %2C).
  function toggle(id: string) {
    const next = toggleCompareId(ids, id)
    navigate({ search: next.length > 0 ? `?ids=${next.join(',')}` : '' }, { replace: true })
  }

  const hasProfile = profile.track !== null
  const personal = hasProfile && !allWeightsEqual(profile.weights) // a personal score only makes sense then
  const percents = sharesToPercents(weightShares(profile.weights))
  const averages = averageScores(data.settlements)

  const series: RadarSeries[] = [
    ...(hasProfile
      ? [{ key: 'family', label: t.familySeries, values: preferenceShape(profile.weights), color: FAMILY_COLOR, dashed: true }]
      : []),
    ...chosen.map((settlement, index) => ({
      key: settlement.id,
      label: settlement.name,
      values: settlement.scores,
      color: SERIES_COLORS[index],
    })),
  ]

  const alphabetical = [...data.settlements].sort((a, b) => a.name.localeCompare(b.name, texts.locale))
  const full = ids.length >= MAX_COMPARE

  return (
    <>
      <DataNotice layer={data.layer} />

      {chosen.length === 0 ? (
        <p className="rounded-xl bg-blue-50 p-5 text-slate-700">{t.nothingChosen}</p>
      ) : (
        <>
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <h2 className="text-xl font-bold">{t.chartTitle}</h2>
            {/* The legend: every series by name, with its line style */}
            <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm">
              {series.map((item) => (
                <li key={item.key} className="flex items-center gap-2">
                  <svg width="28" height="10" aria-hidden="true">
                    <line x1="0" y1="5" x2="28" y2="5" stroke={item.color} strokeWidth="3" strokeDasharray={item.dashed ? '6 4' : undefined} />
                  </svg>
                  <span className="font-medium">{item.label}</span>
                </li>
              ))}
            </ul>
            <RadarChart series={series} label={t.chartLabel} />
            <p className="text-sm text-slate-600">{hasProfile ? t.familyNote : t.noProfileNote}</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[28rem] border-collapse rounded-xl bg-white text-sm">
              <caption className="mb-2 text-start text-lg font-bold">{t.tableTitle}</caption>
              <thead>
                <tr className="border-b border-slate-300 text-slate-700">
                  <th scope="col" className="p-2 text-start">{t.columnDomain}</th>
                  {hasProfile && <th scope="col" className="p-2">{t.columnWeight}</th>}
                  {chosen.map((settlement) => (
                    <th scope="col" key={settlement.id} className="p-2">{settlement.name}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {DOMAINS.map((domain) => (
                  <tr key={domain.id} className="border-b border-slate-100">
                    <th scope="row" className="p-2 text-start font-medium">
                      <span className="me-2 inline-block size-2.5 rounded-full" style={{ backgroundColor: domain.color }} aria-hidden="true" />
                      {texts.domains[domain.id].name}
                    </th>
                    {hasProfile && <td className="p-2 text-center">{texts.familyColor.percent(percents[domain.id])}</td>}
                    {chosen.map((settlement) => (
                      <td key={settlement.id} className="p-2 text-center">{settlement.scores[domain.id]}</td>
                    ))}
                  </tr>
                ))}
                {personal && (
                  <tr className="font-bold">
                    <th scope="row" className="p-2 text-start">{t.matchRow}</th>
                    <td className="p-2 text-center">–</td>
                    {chosen.map((settlement) => {
                      const result = matchSettlement(profile, settlement, averages)
                      return (
                        <td key={settlement.id} className="p-2 text-center text-blue-900">
                          {Math.round(result.score)}
                          {result.filterReasons.length > 0 && (
                            <span className="block text-xs font-normal text-amber-800">{t.filteredMark}</span>
                          )}
                        </td>
                      )
                    })}
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </>
      )}

      {/* Choose the settlements: real checkboxes, at most MAX_COMPARE */}
      <fieldset className="rounded-xl border border-slate-200 bg-white p-5">
        <legend className="px-1 text-lg font-bold">{t.chooseTitle}</legend>
        <p className="text-sm text-slate-600" aria-live="polite">
          {full ? t.full(MAX_COMPARE) : t.chooseHelp(MAX_COMPARE)}
        </p>
        <ul className="mt-3 grid gap-2 sm:grid-cols-2">
          {alphabetical.map((settlement) => {
            const checked = ids.includes(settlement.id)
            return (
              <li key={settlement.id}>
                <label className={`flex items-center gap-2 rounded-lg border px-3 py-2 ${checked ? 'border-blue-500 bg-blue-50' : 'border-slate-200'}`}>
                  <input
                    type="checkbox"
                    className="size-4 accent-blue-700"
                    checked={checked}
                    disabled={full && !checked}
                    onChange={() => toggle(settlement.id)}
                  />
                  <span>{settlement.name}</span>
                </label>
              </li>
            )
          })}
        </ul>
      </fieldset>
    </>
  )
}

// The comparison screen (project spec: "radar comparison of the family with up to 3 settlements")
export default function CompareProfiles() {
  const { profile } = useProfile()
  const { state, retry } = useSettlementData()
  usePageTitle(t.title)

  return (
    <section className="mx-auto max-w-3xl space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-blue-950">{t.title}</h1>
        <p className="mt-2 text-slate-600">{t.intro}</p>
      </div>

      {state.status === 'ready' ? <Comparison profile={profile} data={state.data} /> : <DataLoadStatus status={state.status} onRetry={retry} />}

      <div className="flex flex-wrap gap-3">
        <Link to="/match" className="rounded-xl border border-slate-300 bg-white px-5 py-3 font-medium hover:border-blue-400">
          {t.backToMatches}
        </Link>
        <Link to="/welcome" className="rounded-xl bg-blue-700 px-5 py-3 font-bold text-white hover:bg-blue-800">
          {t.requestSupport}
        </Link>
      </div>
    </section>
  )
}
