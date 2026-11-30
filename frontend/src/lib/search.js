// Make text comparable for searching: lowercase, without accents.
// "Jesse Daniëls" -> "jesse daniels", so typing "daniels" finds him.
export function normalize(text) {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()
}

// Does the text contain the query? Both are normalized first.
export function matches(text, query) {
  return normalize(text).includes(normalize(query))
}