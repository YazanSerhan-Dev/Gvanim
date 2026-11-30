import { useEffect, useRef } from 'react'
import { Outlet, useLocation } from 'react-router'
import { texts } from '../texts'
import Footer from './Footer'
import Header from './Header'

// Shared frame for every page. <Outlet /> is where React Router renders the current page.
export default function Layout() {
  const { pathname } = useLocation()
  const mainRef = useRef<HTMLElement>(null)
  const previousPath = useRef(pathname)

  // A React page change doesn't reload the browser page, so do what a real page load would:
  // start at the top, and move focus to the new page's main heading so screen readers announce it.
  useEffect(() => {
    if (previousPath.current === pathname) return
    previousPath.current = pathname
    window.scrollTo(0, 0)
    const heading = mainRef.current?.querySelector('h1')
    if (heading) {
      heading.tabIndex = -1 // lets code focus the heading without adding it to the Tab order
      heading.focus({ preventScroll: true })
    }
  }, [pathname])

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      {/* Hidden until it gets keyboard focus: lets keyboard users jump over the menu straight to the content */}
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:start-2 focus:top-2 focus:z-10 focus:rounded-lg focus:bg-blue-800 focus:px-4 focus:py-2 focus:text-white"
      >
        {texts.layout.skipToContent}
      </a>
      <Header />
      <main id="main" ref={mainRef} tabIndex={-1} className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 focus:outline-none">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
