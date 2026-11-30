import { Search } from 'lucide-react'

// Reusable search field. The page owns the value; this component only shows it.
export default function SearchField({ value, onChange, placeholder, label }) {
  return (
    <div className="relative w-full max-w-xs">
      <Search
        size={18}
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-muted"
      />
      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        aria-label={label}
        className="input-field pl-11"
      />
    </div>
  )
}