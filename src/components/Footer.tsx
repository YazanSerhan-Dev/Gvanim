import { Link } from 'react-router'
import { texts } from '../texts'

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white text-sm text-slate-600">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-6 sm:flex-row sm:justify-between">
        <div>
          <p>{texts.footer.project}</p>
          <p className="mt-1">{texts.footer.dataNote}</p>
        </div>
        <nav aria-label={texts.footer.navLabel} className="flex gap-4">
          <Link to="/pro" className="hover:text-blue-800">
            {texts.footer.pro}
          </Link>
          <Link to="/admin" className="hover:text-blue-800">
            {texts.footer.admin}
          </Link>
        </nav>
      </div>
    </footer>
  )
}
