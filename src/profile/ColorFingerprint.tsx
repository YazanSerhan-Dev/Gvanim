import { DOMAINS } from '../domain/domains'
import type { Domain, DomainId } from '../domain/domains'

// The drawing area, in SVG units (the SVG scales to fit the screen)
const WIDTH = 360
const CENTER_X = WIDTH / 2
const BASELINE_Y = 180 // where the two ends of every arc sit
const INNER_RADIUS = 24 // the empty space in the middle
const TOTAL_THICKNESS = 120 // all arcs together; each domain gets its share of it
const GAP = 3 // white space between arcs

interface ColorFingerprintProps {
  shares: Record<DomainId, number> // each domain's share of the weight, adding up to 1
}

interface Arc {
  domain: Domain
  radius: number
  thickness: number
}

// SVG path of a half circle over the top: start at the left end, draw an arc to the right end
function halfCircle(radius: number): string {
  return `M ${CENTER_X - radius} ${BASELINE_Y} A ${radius} ${radius} 0 0 1 ${CENTER_X + radius} ${BASELINE_Y}`
}

// The family's colour fingerprint: one half-circle arc per domain, inspired by the cluster's logo.
// Each arc is as thick as its domain's share. The order is always the same (the domain order),
// so a colour is always in the same ring and families can compare fingerprints.
// Decorative for screen readers: the same numbers are in the list next to it (DomainShares).
export default function ColorFingerprint({ shares }: ColorFingerprintProps) {
  // Build the arcs from the inside out
  const arcs: Arc[] = []
  let radius = INNER_RADIUS
  for (const domain of DOMAINS) {
    const thickness = shares[domain.id] * TOTAL_THICKNESS
    if (thickness < 0.5) continue // a domain with no weight gets no arc
    arcs.push({ domain, radius: radius + thickness / 2, thickness })
    radius += thickness + GAP
  }

  // Round line ends stick out below the baseline by half the thickness, so leave room for the thickest one
  const thickest = Math.max(0, ...arcs.map((arc) => arc.thickness))
  const height = BASELINE_Y + thickest / 2 + 2

  return (
    <svg viewBox={`0 0 ${WIDTH} ${height}`} className="mx-auto w-full max-w-sm" aria-hidden="true">
      {arcs.map((arc) => (
        <path
          key={arc.domain.id}
          d={halfCircle(arc.radius)}
          fill="none"
          stroke={arc.domain.color}
          strokeWidth={arc.thickness}
          strokeLinecap="round"
        />
      ))}
    </svg>
  )
}
