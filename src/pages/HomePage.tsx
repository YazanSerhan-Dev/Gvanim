import { Link } from 'react-router'
import { usePageTitle } from '../components/usePageTitle'
import { DOMAINS } from '../domain/domains'
import { TRACKS } from '../domain/tracks'
import { texts } from '../texts'

export default function HomePage() {
  usePageTitle()

  return (
    <div className="space-y-12">
      <section className="text-center">
        <h1 className="text-4xl font-bold text-blue-950 sm:text-5xl">{texts.home.title}</h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600">{texts.home.intro}</p>
      </section>

      <section>
        <h2 className="text-center text-xl font-bold">{texts.home.whoAreYou}</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TRACKS.map((trackId) => (
            <Link
              key={trackId}
              to={`/questionnaire?track=${trackId}`}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-blue-400 hover:shadow-md"
            >
              <h3 className="text-lg font-bold text-blue-900">{texts.tracks[trackId].name}</h3>
              <p className="mt-1 text-sm text-slate-600">{texts.tracks[trackId].description}</p>
            </Link>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-center text-xl font-bold">{texts.home.domainsTitle}</h2>
        <ul className="mt-4 flex flex-wrap justify-center gap-2">
          {DOMAINS.map((domain) => (
            <li
              key={domain.id}
              className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1 text-sm"
            >
              <span className="size-3 rounded-full" style={{ backgroundColor: domain.color }} />
              {texts.domains[domain.id].fullName}
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
