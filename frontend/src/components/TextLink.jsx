import { Link } from 'react-router'
import { ChevronRight } from 'lucide-react'

// A text link to another page, with a chevron: "Alle oefeningen ›"
export default function TextLink({ to, children }) {
  return (
    <Link
      to={to}
      className="inline-flex items-center gap-0.5 rounded-sm text-sm font-semibold text-brand hover:underline
        focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
    >
      {children}
      <ChevronRight size={16} aria-hidden="true" className="-mr-1" />
    </Link>
  )
}