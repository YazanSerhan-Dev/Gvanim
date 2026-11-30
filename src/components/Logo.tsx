import { DOMAINS } from '../domain/domains'

// The bars repeat this height pattern, so the logo works for any number of domains
const BAR_HEIGHTS = [14, 18, 22, 16]

// One bar per domain colour. Decorative, so screen readers skip it.
export default function Logo() {
  return (
    <span className="flex items-end gap-0.5" aria-hidden="true">
      {DOMAINS.map((domain, index) => (
        <span
          key={domain.id}
          className="w-1.5 rounded-full"
          style={{ backgroundColor: domain.color, height: BAR_HEIGHTS[index % BAR_HEIGHTS.length] }}
        />
      ))}
    </span>
  )
}
