interface ChoiceChipProps {
  label: string
  selected: boolean
  onClick: () => void
}

// A button that looks like a pill and shows whether it's chosen. aria-pressed tells screen readers the same.
export default function ChoiceChip({ label, selected, onClick }: ChoiceChipProps) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={`rounded-full border px-4 py-2 text-sm transition ${
        selected
          ? 'border-blue-700 bg-blue-700 text-white'
          : 'border-slate-300 bg-white text-slate-700 hover:border-blue-400'
      }`}
    >
      {label}
    </button>
  )
}
