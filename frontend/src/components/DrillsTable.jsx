import { focusLabels } from '../constants/focus.js'

// The exercise library as a table (read-only). Only what matters to a player:
// name, focus and duration. Setup details (area, group size) are for the coach app.
export default function DrillsTable({ drills }) {
  return (
    <div className="card overflow-hidden">
      <table className="w-full table-fixed text-left">
        <thead className="text-sm text-muted">
          <tr>
            <th scope="col" className="px-card py-3 font-semibold">Oefening</th>
            <th scope="col" className="w-1/4 px-card py-3 font-semibold">Focus</th>
            <th scope="col" className="w-28 px-card py-3 text-right font-semibold">Duur</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-divider border-t border-divider">
          {drills.map((d) => (
            <tr key={d.id}>
              <td className="px-card py-4 font-semibold">{d.title}</td>
              <td className="px-card py-4">
                <span className="pill bg-line font-medium text-body">{focusLabels[d.focus]}</span>
              </td>
              <td className="px-card py-4 text-right text-sm whitespace-nowrap text-muted">{d.duration} min</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}