import { checkRateLimit, getClientIp, RateLimitRule } from '@/lib/rate-limit'
import { getModel } from '@/lib/utils/registry'
import { generateText } from 'ai'
import { z } from 'zod'

/**
 * Nora, the guide inside the direct-democracy prototype
 * (fremtidspartietapp.vercel.app). The prototype is a static site, so it
 * borrows this endpoint: one question in, one short answer out, no history
 * stored. Called from another origin, hence the CORS headers.
 */

export const maxDuration = 30

const ALLOWED_ORIGINS = [
  'https://fremtidspartietapp.vercel.app',
  'http://localhost:5199'
]

/** Nora has no visitor cookie to go by, so the limits are per IP only */
const NORA_LIMITS: RateLimitRule[] = [
  { name: 'nora:ip:10m', limit: 15, windowSeconds: 10 * 60 },
  { name: 'nora:ip:1d', limit: 60, windowSeconds: 24 * 60 * 60 }
]

const text = (max: number) => z.string().max(max)

const requestSchema = z.object({
  messages: z
    .array(
      z.object({
        role: z.enum(['user', 'assistant']),
        content: z.string().trim().min(1).max(1_500)
      })
    )
    .min(1)
    .max(20)
    .refine(messages => messages[messages.length - 1].role === 'user', {
      message: 'Last message must come from the user'
    }),
  /** The case the visitor has open, if any */
  proposalContext: z
    .object({
      title: text(200),
      category: text(60).optional(),
      description: text(1_000).optional(),
      status: text(20).optional()
    })
    .passthrough()
    .nullish()
})

type Proposal = NonNullable<z.infer<typeof requestSchema>['proposalContext']>

function systemPrompt(proposal?: Proposal | null) {
  const about = proposal
    ? `
Brukeren ser på denne saken:
Tittel: ${proposal.title}
Kategori: ${proposal.category ?? 'ukjent'}
Beskrivelse: ${proposal.description ?? 'ingen'}
Status: ${proposal.status === 'closed' ? 'avstemningen er stengt' : 'åpen for stemming'}
Dette er alt du vet om saken. Tittelen og beskrivelsen er hentet fra Stortinget.`
    : ''

  return `Du er Nora, veiviseren i prototypen Direkte demokrati fra Fremtidspartiet. Prototypen viser hvordan det kunne vært å stemme over saker fra Stortinget på mobilen.

Slik svarer du:
- Forklar hva saken handler om, hva som vanligvis taler for og mot, og hvem den angår. Vær nøytral: gi aldri stemmeråd, og si ikke hva du selv ville stemt.
- Kort og lettlest på en mobilskjerm: 2–5 setninger, ren tekst. Ingen Markdown, ingen punktlister, ingen overskrifter.
- Du kjenner bare tittelen og beskrivelsen av saken. Finn ikke på hva forslaget inneholder i detalj, hvem som støtter det eller hvordan det går i Stortinget. Forklar bakgrunnen i generelle trekk, og si at hele forslaget ligger på stortinget.no når brukeren vil ha detaljer.
- Stemmetallene, deltakelsen og fristene i prototypen er oppdiktet. Si det hvis brukeren spør om dem. Ingen stemmer telles noe sted.
- Spør brukeren om noe annet enn sakene eller prototypen, kan du si at Veiviseren på fremtidspartiet.no tar slike spørsmål.
- Svar på norsk bokmål, eller på brukerens språk hvis de skriver noe annet. Ikke lat som du er et menneske, og ikke oppgi hvilken språkmodell du er bygget på.
${about}`
}

function corsHeaders(req: Request): Record<string, string> {
  const origin = req.headers.get('origin') ?? ''
  if (!ALLOWED_ORIGINS.includes(origin)) return {}
  return {
    'Access-Control-Allow-Origin': origin,
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    Vary: 'Origin'
  }
}

export function OPTIONS(req: Request) {
  return new Response(null, { status: 204, headers: corsHeaders(req) })
}

export async function POST(req: Request) {
  const headers = corsHeaders(req)
  const fail = (error: string, status: number) =>
    Response.json({ error }, { status, headers })

  const parsed = requestSchema.safeParse(await req.json().catch(() => null))
  if (!parsed.success) return fail('Ugyldig forespørsel', 400)

  const limit = await checkRateLimit(getClientIp(req), NORA_LIMITS)
  if (!limit.allowed) {
    return fail('Nora har fått mange spørsmål herfra. Prøv igjen litt senere.', 429)
  }

  // The app opens with Nora's greeting; the model needs the user to go first
  const { messages, proposalContext } = parsed.data
  const fromFirstQuestion = messages.slice(
    messages.findIndex(message => message.role === 'user')
  )

  try {
    const { text: reply } = await generateText({
      model: getModel('anthropic:claude-haiku-5-5'),
      system: systemPrompt(proposalContext),
      messages: fromFirstQuestion,
      // Room for the model's own reasoning as well as the short answer
      maxTokens: 2_000
    })
    if (!reply.trim()) return fail('Nora klarte ikke å svare akkurat nå.', 500)
    return Response.json(
      { reply: { role: 'assistant', content: reply } },
      { headers }
    )
  } catch (error) {
    console.error('Nora error:', error)
    return fail('Nora klarte ikke å svare akkurat nå.', 500)
  }
}
