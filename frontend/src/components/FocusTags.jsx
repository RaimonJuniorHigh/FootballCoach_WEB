import { focusLabels } from '../constants/focus.js'

// One or more focus categories as tags
export default function FocusTags({ focuses }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {focuses.map((focus) => (
        <li key={focus} className="pill bg-line font-medium text-body">
          {focusLabels[focus]}
        </li>
      ))}
    </ul>
  )
}