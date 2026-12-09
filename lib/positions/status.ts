/**
 * Veiviseren ends an answer that takes a political position with a marker on
 * its own line, e.g. `[status: utledet]`. The page shows it as a quiet label
 * under the answer instead of as text in it.
 */
export type PositionStatus = 'vedtatt' | 'foreslått' | 'utledet'

export const STATUS_LABELS: Record<PositionStatus, string> = {
  vedtatt: 'Vedtatt standpunkt',
  foreslått: 'Foreslått av Fremtidspartiet, ikke ferdig utredet',
  utledet: 'Utledet av Fremtidspartiets grunnverdier, ikke vedtatt'
}

const MARKER = /\n?\s*\[status:\s*(vedtatt|foreslått|foreslatt|utledet)\]\s*$/i
/** A marker that is still being streamed, e.g. a last line of `[stat` */
const UNFINISHED_MARKER = /\n\s*\[[^\]\n]*$/

export function splitStatus(text: string): {
  body: string
  status: PositionStatus | null
} {
  const match = MARKER.exec(text)
  if (!match) return { body: text.replace(UNFINISHED_MARKER, ''), status: null }
  const raw = match[1].toLowerCase()
  const status = (raw === 'foreslatt' ? 'foreslått' : raw) as PositionStatus
  return { body: text.slice(0, match.index).trimEnd(), status }
}
