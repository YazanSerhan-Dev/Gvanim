import type { Domain } from '../domain/domains'
import { importanceLevel } from '../domain/profile'
import { MAX_SCORE } from '../domain/scores'
import { texts } from '../texts'

interface DomainSliderProps {
  domain: Domain
  value: number // 0–100
  onChange: (value: number) => void
}

export default function DomainSlider({ domain, value, onChange }: DomainSliderProps) {
  const inputId = `weight-${domain.id}`
  const level = texts.questionnaire.importance.levels[importanceLevel(value)]

  return (
    <div>
      <div className="flex items-center justify-between gap-3">
        <label htmlFor={inputId} className="flex items-center gap-2 font-medium">
          <span className="size-3 rounded-full" style={{ backgroundColor: domain.color }} aria-hidden="true" />
          {texts.domains[domain.id].fullName}
        </label>
        <span className="text-sm text-slate-600">{level}</span>
      </div>
      <input
        id={inputId}
        type="range"
        min={0}
        max={MAX_SCORE}
        step={5}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        aria-valuetext={level}
        className="mt-2 w-full cursor-pointer"
        style={{ accentColor: domain.controlColor }}
      />
    </div>
  )
}
