// One key figure: big value, small label. Use inside a <dl>.
// size "lg" = hero tile with a larger number; className = placement in the grid (e.g. row-span-2)
const valueSizes = {
  md: 'text-3xl',
  lg: 'text-6xl',
}

export default function StatTile({ value, label, size = 'md', className = '' }) {
  return (
    <div className={`card flex flex-col-reverse justify-end p-card ${className}`}>
      <dt className="text-sm text-muted">{label}</dt>
      <dd className={`font-bold tracking-tight ${valueSizes[size]}`}>{value}</dd>
    </div>
  )
}