/**
 * Veiviseren can end an answer with marker lines, each alone on its line:
 *
 *   [status: utledet]              quiet label under the answer
 *   [standpunkt: Monarkiet]        the position card for a register topic
 *   [svar: Ja | Nei | Vet ikke]    quick replies
 *   [dilemma: Frihet | Trygghet]   a slider between two sides
 *
 * The page strips them from the text and draws the elements instead.
 */
export type PositionStatus = 'vedtatt' | 'foreslått' | 'utledet'

export const STATUS_LABELS: Record<PositionStatus, string> = {
  vedtatt: 'Vedtatt standpunkt',
  foreslått: 'Foreslått av Fremtidspartiet, ikke ferdig utredet',
  utledet: 'Utledet av Fremtidspartiets grunnverdier, ikke vedtatt'
}

export type AnswerElements = {
  body: string
  status: PositionStatus | null
  /** Topic name as written in the position register */
  topic: string | null
  replies: string[]
  dilemma: [string, string] | null
}

const MARKER_LINE =
  /\n?[ \t]*\[(status|standpunkt|svar|dilemma):([^\]\n]*)\][ \t]*$/i
/** A marker that is still being streamed, e.g. a last line of `[stat` */
const UNFINISHED_MARKER = /\n[ \t]*\[[^\]\n]*$/

const splitOptions = (value: string) =>
  value
    .split('|')
    .map(option => option.trim())
    .filter(Boolean)

export function parseAnswer(text: string): AnswerElements {
  const result: AnswerElements = {
    body: text.trimEnd(),
    status: null,
    topic: null,
    replies: [],
    dilemma: null
  }

  // Markers sit at the very end, so peel them off one line at a time
  for (let match; (match = MARKER_LINE.exec(result.body));) {
    const key = match[1].toLowerCase()
    const value = match[2].trim()
    result.body = result.body.slice(0, match.index).trimEnd()

    if (key === 'status') {
      const status = value.toLowerCase().replace('foreslatt', 'foreslått')
      if (status in STATUS_LABELS) result.status = status as PositionStatus
    } else if (key === 'standpunkt') {
      result.topic = value || null
    } else if (key === 'svar') {
      result.replies = splitOptions(value).slice(0, 4)
    } else if (key === 'dilemma') {
      const sides = splitOptions(value)
      if (sides.length === 2) result.dilemma = [sides[0], sides[1]]
    }
  }

  result.body = result.body.replace(UNFINISHED_MARKER, '')
  return result
}
