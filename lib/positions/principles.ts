/**
 * Short names for the philosophy's eleven principles, grouped by function.
 * The owner wrote them 2026-12-09. The full wording Veiviseren reasons from
 * is in lib/prompts/veiviseren.ts; keep the two in step. Positions refer to
 * these by number (1-based). There is no ranking between them.
 */
export const PRINCIPLES = [
  // Formål
  'Målet er gode liv, ikke vekst',
  'Fremtiden har stemmerett',
  // Rettigheter og makt
  'Du eier deg selv',
  'Ingen arver makt',
  'Det ingen har skapt, eier vi sammen',
  'All makt skal kunne utfordres',
  'Beslutninger tas nær konsekvensene',
  // Metode
  'Kunnskap trumfer tradisjon',
  'Teknologi utvider mulighetsrommet',
  'Frykt er en dårlig rådgiver',
  'Samfunnet skal kunne lære'
]

export const principleName = (number: number) => PRINCIPLES[number - 1] ?? ''
