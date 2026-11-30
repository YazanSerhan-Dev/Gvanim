interface ChoiceChipProps {
  type: 'radio' | 'checkbox' // radio: pick one from the group, checkbox: pick any number
  name: string // groups the options together, like name="" on a normal form
  label: string
  checked: boolean
  onChange: () => void
}

// A real radio button or checkbox that looks like a pill. The input itself is only hidden visually (sr-only),
// so keyboards and screen readers still use it: "1 of 4", arrow keys between radio options, space to toggle.
export default function ChoiceChip({ type, name, label, checked, onChange }: ChoiceChipProps) {
  return (
    <label className="cursor-pointer">
      <input type={type} name={name} checked={checked} onChange={onChange} className="peer sr-only" />
      <span className="inline-block rounded-full border border-slate-300 bg-white px-4 py-2 text-sm text-slate-700 transition hover:border-blue-400 peer-checked:border-blue-700 peer-checked:bg-blue-700 peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-blue-500 peer-focus-visible:ring-offset-2">
        {label}
      </span>
    </label>
  )
}
