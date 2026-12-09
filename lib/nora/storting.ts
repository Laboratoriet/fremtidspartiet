/**
 * What the Storting has published about a case, as plain text for Nora:
 * where the case stands, the proposal itself and, when the committee has
 * finished, its recommendation. From the Storting's open data
 * (data.stortinget.no), fetched at most once every six hours per case.
 */

const API = 'https://data.stortinget.no/eksport'
const SIX_HOURS = 6 * 60 * 60

/** Document types in `publikasjon_referanse_liste` that carry the substance */
const PROPOSAL = 2
const RECOMMENDATION = 6

/** Caps keep one question cheap: the two documents are at most ~12 000 tokens */
const MAX_PROPOSAL_CHARS = 10_000
const MAX_RECOMMENDATION_CHARS = 26_000
/** A recommendation ends with the minority proposals and the committee's advice, so the end is kept */
const TAIL_SHARE = 0.4

type Publication = { eksport_id: string | null; lenke_tekst: string; type: number }

type Case = {
  tittel: string
  henvisning: string | null
  ferdigbehandlet: boolean
  komite: { navn: string } | null
  kortvedtak: string | null
  vedtakstekst: string | null
  parentestekst: string | null
  publikasjon_referanse_liste: Publication[] | null
}

async function get(path: string) {
  const response = await fetch(`${API}/${path}`, {
    next: { revalidate: SIX_HOURS },
    signal: AbortSignal.timeout(8_000)
  })
  if (!response.ok) throw new Error(`Stortinget ${response.status}: ${path}`)
  return response
}

/** XML or HTML to readable text */
function plainText(markup: string) {
  return markup
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;|&#160;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/\s+/g, ' ')
    .trim()
}

async function documentText(publication: Publication, maxChars: number) {
  const response = await get(
    `publikasjon?publikasjonid=${encodeURIComponent(publication.eksport_id!)}`
  )
  const text = plainText(await response.text())
  const tail = Math.floor(maxChars * TAIL_SHARE)
  const body =
    text.length > maxChars
      ? `${text.slice(0, maxChars - tail)} … [midten er utelatt, hele dokumentet ligger på stortinget.no] … ${text.slice(-tail)}`
      : text
  return `## ${publication.lenke_tekst}\n${body}`
}

/**
 * Everything Nora may say about the case, or null when the Storting can't be
 * reached: she then falls back to the title and description from the app.
 */
export async function getCaseBrief(caseId: string): Promise<string | null> {
  if (!/^\d{1,9}$/.test(caseId)) return null

  try {
    const response = await get(`sak?sakid=${caseId}&format=json`)
    const sak: Case = await response.json()
    const publications = sak.publikasjon_referanse_liste ?? []
    const published = (type: number) =>
      publications.find(p => p.type === type && p.eksport_id)

    const proposal = published(PROPOSAL)
    const recommendation = published(RECOMMENDATION)
    const documents = await Promise.all([
      proposal ? documentText(proposal, MAX_PROPOSAL_CHARS) : null,
      recommendation
        ? documentText(recommendation, MAX_RECOMMENDATION_CHARS)
        : null
    ])

    const facts = [
      `Full tittel: ${sak.tittel}`,
      sak.henvisning && `Dokumenter: ${sak.henvisning}`,
      sak.parentestekst && plainText(sak.parentestekst),
      sak.komite && `Komité: ${sak.komite.navn}`,
      `Ferdigbehandlet i Stortinget: ${sak.ferdigbehandlet ? 'ja' : 'nei'}`,
      sak.kortvedtak && `Utfall: ${plainText(sak.kortvedtak)}`,
      sak.vedtakstekst && `Vedtak: ${plainText(sak.vedtakstekst)}`,
      `Lenke: https://www.stortinget.no/no/Saker-og-publikasjoner/Saker/Sak/?p=${caseId}`
    ]

    return [facts.filter(Boolean).join('\n'), ...documents]
      .filter(Boolean)
      .join('\n\n')
  } catch (error) {
    console.error('Nora could not read the case from the Storting:', error)
    return null
  }
}
