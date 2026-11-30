import { useEffect } from 'react'
import { texts } from '../texts'

// Sets the browser tab's title. Each page needs its own title: screen readers announce it when the page changes,
// and it's how people tell tabs and history entries apart (accessibility standard, "page titled").
// No title = the site's full name (used by the home page).
export function usePageTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} | ${texts.appName}` : texts.appTitle
  }, [title])
}
