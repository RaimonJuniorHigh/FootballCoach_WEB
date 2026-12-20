import FocusTags from './FocusTags.jsx'

// One exercise (read-only): what it is and what it trains. The page decides whether it sits in a list.
export default function DrillCard({ title, description, focus }) {
  return (
    <article className="card flex h-full flex-col gap-3 p-card">
      <h3 className="text-lg font-bold tracking-tight">{title}</h3>
      <p className="text-sm text-muted">{description}</p>
      <div className="mt-auto">
        <FocusTags focuses={[focus]} />
      </div>
    </article>
  )
}