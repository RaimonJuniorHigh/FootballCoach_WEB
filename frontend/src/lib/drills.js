// One exercise by id, or undefined
export function getDrill(id, drills) {
  return drills.find((drill) => drill.id === id)
}

// A player's individual training: the exercises assigned to their development points,
// in the order of the points and each only once
export function getAssignedDrills(points, drills) {
  const ids = [...new Set(points.map((point) => point.drillId))]
  return ids.map((id) => getDrill(id, drills)).filter(Boolean)
}

// The categories of a training, from its exercises: in order, each only once
export function getCategories(drillIds, drills) {
  const focuses = drillIds.map((id) => getDrill(id, drills)?.focus).filter(Boolean)
  return [...new Set(focuses)]
}