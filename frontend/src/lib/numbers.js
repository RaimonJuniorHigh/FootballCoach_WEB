// Numbers in Dutch notation with one decimal: 2.8 -> "2,8"
const oneDecimal = new Intl.NumberFormat('nl-NL', {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
})

export function formatScore(value) {
  return oneDecimal.format(value)
}

// A change with its sign: 0.6 -> "+0,6", -0.3 -> "−0,3"
export function formatChange(value) {
  const sign = value > 0 ? '+' : '−'
  return `${sign}${oneDecimal.format(Math.abs(value))}`
}