// The exercises that fit a player's development points (same focus tag).
// Later the backend returns these per player; this imitates that with the mock data.
export function getDrillsFor(points, drills) {
  const focuses = points.map((point) => point.focus)
  return drills.filter((drill) => focuses.includes(drill.focus))
}