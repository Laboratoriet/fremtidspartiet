/**
 * Short names for the philosophy's principles, in priority order. The full
 * wording Veiviseren reasons from is in lib/prompts/veiviseren.ts; keep the
 * two lists in step. Positions refer to these by number (1-based).
 */
export const PRINCIPLES = [
  'Fremtiden har stemmerett',
  'Kunnskap trumfer tradisjon',
  'Teknologi er utgangspunktet',
  'Ingen arver makt',
  'Du eier deg selv',
  'Det ingen har skapt, eier vi sammen',
  'Frykt er en dårlig rådgiver',
  'Målet er gode liv, ikke vekst'
]

export const principleName = (number: number) => PRINCIPLES[number - 1] ?? ''
