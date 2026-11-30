import { domainById } from '../domain/domains'
import type { DomainId } from '../domain/domains'
import { texts } from '../texts'

// A domain's colour dot together with its name: the colour is never shown alone
export default function DomainChip({ domainId }: { domainId: DomainId }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-sm">
      <span className="size-2.5 rounded-full" style={{ backgroundColor: domainById(domainId).color }} aria-hidden="true" />
      {texts.domains[domainId].name}
    </span>
  )
}
