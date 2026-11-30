import { Link } from 'react-router'

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white text-sm text-slate-600">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-6 sm:flex-row sm:justify-between">
        <div>
          <p>פרויקט בקורס טכנולוגיות אינטרנט מתקדמות, בראודה | בשיתוף אשכול גליל מזרחי ומיזם WELCOME</p>
          <p className="mt-1">הנתונים באתר הם להמחשה בלבד ואינם נתונים בפועל של הרשויות.</p>
        </div>
        <nav className="flex gap-4">
          <Link to="/pro" className="hover:text-blue-800">
            ממשק מקצועי
          </Link>
          <Link to="/admin" className="hover:text-blue-800">
            ניהול נתונים
          </Link>
        </nav>
      </div>
    </footer>
  )
}
