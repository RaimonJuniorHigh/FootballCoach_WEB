import { focusLabels } from '../constants/focus.js'

// One exercise (read-only). The page decides whether it sits in a list.
export default function DrillCard({ title, duration, focus }) {
  return (
    <article className="card flex h-full flex-col gap-3 p-card">
      <h3 className="text-lg font-bold tracking-tight">{title}</h3>
      <p className="text-sm text-muted">{duration} min</p>
      <span className="pill mt-auto self-start bg-line font-medium text-body">{focusLabels[focus]}</span>
    </article>
  )
}