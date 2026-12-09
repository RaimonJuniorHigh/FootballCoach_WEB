// One key figure: big value, small label. Use inside a <dl>.
export default function StatTile({ value, label }) {
  return (
    <div className="card flex flex-col-reverse p-card">
      <dt className="text-sm text-muted">{label}</dt>
      <dd className="text-3xl font-bold tracking-tight">{value}</dd>
    </div>
  )
}