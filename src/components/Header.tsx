import { Link, NavLink } from 'react-router'
import { texts } from '../texts'
import Logo from './Logo'

const links = [
  { to: '/questionnaire', label: texts.nav.questionnaire },
  { to: '/match', label: texts.nav.match },
  { to: '/compare', label: texts.nav.compare },
  { to: '/welcome', label: texts.nav.welcome },
]

export default function Header() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3">
        <Link to="/" className="flex items-center gap-2 text-2xl font-bold text-blue-950">
          {texts.appName}
          <Logo />
        </Link>
        <nav aria-label={texts.nav.label}>
          <ul className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
            {links.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  className={({ isActive }) =>
                    isActive ? 'font-bold text-blue-800 underline underline-offset-4' : 'text-slate-700 hover:text-blue-800'
                  }
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
