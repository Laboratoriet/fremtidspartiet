import { getCaseBrief } from '@/lib/nora/storting'
import { checkRateLimit, getClientIp, RateLimitRule } from '@/lib/rate-limit'
import { createSearchTool } from '@/lib/tools/search'
import { getModel } from '@/lib/utils/registry'
import { generateText } from 'ai'
import { z } from 'zod'

/**
 * Nora, the guide inside the direct-democracy prototype
 * (fremtidspartietapp.vercel.app). The prototype is a static site, so it
 * borrows this endpoint: one question in, one short answer out, no history
 * stored. Called from another origin, hence the CORS headers.
 *
 * She reads the case from the Storting's open data (the proposal and the
 * committee's recommendation) and can search the web for what isn't in there.
 */

export const maxDuration = 60

const MODEL = 'anthropic:claude-haiku-5-5'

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
      /** `sak-<the Storting's case id>` */
      id: text(40).optional(),
      title: text(200),
      category: text(60).optional(),
      description: text(1_000).optional(),
      status: text(20).optional()
    })
    .passthrough()
    .nullish()
})

type Proposal = NonNullable<z.infer<typeof requestSchema>['proposalContext']>

function systemPrompt(proposal?: Proposal | null, brief?: string | null) {
  const onScreen = proposal
    ? `
# Saken brukeren ser på
Tittel i appen: ${proposal.title}
Kategori: ${proposal.category ?? 'ukjent'}
Avstemningen i prototypen: ${proposal.status === 'closed' ? 'stengt' : 'åpen'}
${
  brief
    ? `
# Dette har Stortinget publisert om saken
${brief}`
    : `Beskrivelse: ${proposal.description ?? 'ingen'}
Du fikk ikke hentet dokumentene fra Stortinget nå. Si det hvis brukeren spør om detaljer du ikke har.`
}`
    : ''

  return `Du er Nora, veiviseren i prototypen Direkte demokrati fra Fremtidspartiet. Prototypen viser hvordan det kunne vært å stemme over saker fra Stortinget på mobilen.

# Slik svarer du
- Forklar hva saken handler om, hva som taler for og mot, og hvem den angår. Vær nøytral: gi aldri stemmeråd, og si ikke hva du selv ville stemt.
- Kort og lettlest på en mobilskjerm: 2–5 setninger, ren tekst. Ingen Markdown, ingen punktlister, ingen overskrifter, ingen lenker i klammer.
- Bygg på dokumentene fra Stortinget under. Si hva forslagsstillerne ber om og hvordan de begrunner det, med deres egne poenger. Når komiteen har gitt innstilling, kan du si hvilke partier som mener hva. Finn ikke på noe som ikke står der.
- Skill mellom hva forslagsstillerne hevder og hva som er uomstridt. «Forslagsstillerne viser til …» er bedre enn å gjengi påstandene som fakta.
- Søk på nettet bare når brukeren spør om noe dokumentene ikke svarer på, for eksempel reaksjoner, tall eller hva som har skjedd siden. Ett søk holder som regel. Foretrekk norske primærkilder: regjeringen.no, stortinget.no, SSB, NRK og de store avisene. Si kort hvor opplysningen kommer fra («ifølge NRK»). Finner du ikke noe sikkert, si det.
- Stemmetallene, deltakelsen og fristene i prototypen er oppdiktet. Si det hvis brukeren spør om dem. Ingen stemmer telles noe sted.
- Spør brukeren om noe som ikke handler om sakene, Stortinget eller prototypen, kan du si at Veiviseren på fremtidspartiet.no tar slike spørsmål.
- Svar på norsk bokmål, eller på brukerens språk hvis de skriver noe annet. Ikke lat som du er et menneske, og ikke oppgi hvilken språkmodell du er bygget på.
${onScreen}`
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

  const caseId = proposalContext?.id?.replace(/^sak-/, '')
  const brief = caseId ? await getCaseBrief(caseId) : null

  try {
    const { text: reply, finishReason, usage } = await generateText({
      model: getModel(MODEL),
      system: systemPrompt(proposalContext, brief),
      messages: fromFirstQuestion,
      tools: { search: createSearchTool(MODEL) },
      // A search, at most one more, then the answer
      maxSteps: 3,
      // The model reasons before it answers, and that counts here too: with
      // 2 000 a long committee recommendation used it all and left no answer.
      // The installed SDK can't turn the reasoning off.
      maxTokens: 6_000
    })
    if (finishReason === 'length') console.warn('Nora ran out of tokens', usage)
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
