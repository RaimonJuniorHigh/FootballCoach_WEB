import { Link } from 'react-router'
import { ChevronLeft, Menu } from 'lucide-react'

// back: optional { to, label } for a link to the parent page, shown above the title
export default function Header({ title, back, onOpenMenu, children }) {
  return (
    <header className="flex h-topbar items-center gap-3 bg-header px-page">
      <button
        onClick={onOpenMenu}
        className="rounded-md p-2 text-header-icon hover:bg-header-hover lg:hidden"
        aria-label="Open sidebar"
      >
        <Menu size={20} />
      </button>

      {/* The title keeps the same spot on every page; the back link floats just above it */}
      <div className="relative">
        {back && (
          <nav aria-label="Kruimelpad" className="absolute bottom-full left-0 mb-1">
            <Link
              to={back.to}
              className="-ml-1.5 flex items-center gap-0.5 rounded-sm text-meta font-medium text-header-subtle transition-colors
                hover:text-header-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
            >
              <ChevronLeft size={16} aria-hidden="true" />
              {back.label}
            </Link>
          </nav>
        )}
        <h1 className="text-page-title text-header-text">{title}</h1>
      </div>

      {/* Page-specific actions (buttons, greeting) go on the right */}
      {children && <div className="ml-auto flex items-center gap-2">{children}</div>}
    </header>
  )
}