import { DOMAINS } from '../domain/domains'
import type { DomainId } from '../domain/domains'
import { texts } from '../texts'

export interface RadarSeries {
  key: string
  label: string
  values: Record<DomainId, number> // 0–100 per domain
  color: string
  dashed?: boolean
}

interface RadarChartProps {
  series: RadarSeries[]
  label: string // what the chart shows, for screen readers
}

const SIZE = 360
const CENTER = SIZE / 2
const RADIUS = 120
const RINGS = [25, 50, 75, 100]

// The point for a value (0–100) on a domain's axis. Axis 0 points up, and the axes go around clockwise.
function point(axis: number, value: number): [number, number] {
  const angle = -Math.PI / 2 + (axis * 2 * Math.PI) / DOMAINS.length
  const distance = (RADIUS * value) / 100
  return [CENTER + distance * Math.cos(angle), CENTER + distance * Math.sin(angle)]
}

const polygon = (values: (axis: number) => number) =>
  DOMAINS.map((_, axis) => point(axis, values(axis)).join(',')).join(' ')

// A radar ("spider") chart in plain SVG, with no chart library: one axis per domain, one shape per series.
// The same numbers are in the table under the chart, so nothing depends on seeing the chart.
export default function RadarChart({ series, label }: RadarChartProps) {
  return (
    <svg viewBox={`0 0 ${SIZE} ${SIZE}`} className="mx-auto w-full max-w-md" role="img" aria-label={label}>
      {/* The rings (25, 50, 75, 100) and the axes */}
      {RINGS.map((ring) => (
        <polygon key={ring} points={polygon(() => ring)} fill="none" stroke="#e2e8f0" />
      ))}
      {DOMAINS.map((domain, axis) => {
        const [x, y] = point(axis, 100)
        const [labelX, labelY] = point(axis, 122)
        return (
          <g key={domain.id}>
            <line x1={CENTER} y1={CENTER} x2={x} y2={y} stroke="#e2e8f0" />
            {/* The domain's name is always next to its colour */}
            <text x={labelX} y={labelY} textAnchor="middle" dominantBaseline="middle" fontSize="13" fontWeight="700" fill={domain.controlColor}>
              {texts.domains[domain.id].name}
            </text>
          </g>
        )
      })}

      {/* One shape per series: the family (dashed) and each chosen settlement */}
      {series.map((item) => (
        <polygon
          key={item.key}
          points={polygon((axis) => item.values[DOMAINS[axis].id])}
          fill={item.color}
          fillOpacity={item.dashed ? 0.05 : 0.15}
          stroke={item.color}
          strokeWidth="2.5"
          strokeDasharray={item.dashed ? '6 4' : undefined}
        />
      ))}
    </svg>
  )
}
