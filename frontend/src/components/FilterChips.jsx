// Reusable row of chips; exactly one is active.
export default function FilterChips({ options, value, onChange, label }) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {options.map((option) => {
        const isActive = option.id === value
        return (
          <button
            key={option.id}
            type="button"
            aria-pressed={isActive}
            onClick={() => onChange(option.id)}
            className={`chip ${isActive ? 'bg-brand text-on-brand' : 'bg-card hover:bg-secondary'}`}
          >
            {option.label}
          </button>
        )
      })}
    </div>
  )
}