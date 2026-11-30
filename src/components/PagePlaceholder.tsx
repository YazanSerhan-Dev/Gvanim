import type { ReactNode } from 'react'
import { texts } from '../texts'
import { usePageTitle } from './usePageTitle'

interface PagePlaceholderProps {
  title: string
  description: string
  children?: ReactNode
}

// Temporary content for pages that aren't built yet: what the page will do, from the project spec.
export default function PagePlaceholder({ title, description, children }: PagePlaceholderProps) {
  usePageTitle(title)

  return (
    <section className="rounded-2xl border border-dashed border-slate-300 bg-white p-8">
      <h1 className="text-3xl font-bold text-blue-950">{title}</h1>
      <p className="mt-3 max-w-2xl text-slate-600">{description}</p>
      {children}
      <p className="mt-6 text-sm font-medium text-amber-700">{texts.placeholder.inProgress}</p>
    </section>
  )
}
