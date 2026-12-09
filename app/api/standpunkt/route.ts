import { getCurrentUserId } from '@/lib/auth/get-current-user'
import { castVote, getCounts, getVote, VOTES } from '@/lib/positions/poll'
import { findPosition, topicSlug } from '@/lib/positions/register'
import { checkRateLimit, RateLimitRule } from '@/lib/rate-limit'
import { z } from 'zod'

/** Votes are cheap, so the limit only stops scripts */
const VOTE_LIMITS: RateLimitRule[] = [
  { name: 'poll:10m', limit: 40, windowSeconds: 10 * 60 }
]

const bodySchema = z.object({
  topic: z.string().min(1).max(120),
  vote: z.enum(VOTES)
})

/** A visitor without the cookie gets a throwaway id, which must not count */
const hasCookie = (visitor: string) => !visitor.includes('tmp-')

/** The visitor's own vote, and the counts once they have voted */
export async function GET(req: Request) {
  const topic = new URL(req.url).searchParams.get('topic') ?? ''
  const position = findPosition(topic)
  if (!position) return Response.json({ error: 'Ukjent tema' }, { status: 404 })

  const slug = topicSlug(position.topic)
  const visitor = await getCurrentUserId()
  const mine = hasCookie(visitor) ? await getVote(visitor, slug) : null
  return Response.json({ mine, counts: mine ? await getCounts(slug) : null })
}

export async function POST(req: Request) {
  const parsed = bodySchema.safeParse(await req.json().catch(() => null))
  if (!parsed.success) {
    return Response.json({ error: 'Ugyldig stemme' }, { status: 400 })
  }
  const position = findPosition(parsed.data.topic)
  if (!position) return Response.json({ error: 'Ukjent tema' }, { status: 404 })

  const visitor = await getCurrentUserId()
  if (!hasCookie(visitor)) {
    return Response.json({ error: 'Mangler besøkscookie' }, { status: 400 })
  }
  const limit = await checkRateLimit(visitor, VOTE_LIMITS)
  if (!limit.allowed) {
    return Response.json({ error: 'For mange stemmer' }, { status: 429 })
  }

  const slug = topicSlug(position.topic)
  await castVote(visitor, slug, parsed.data.vote)
  return Response.json({
    mine: parsed.data.vote,
    counts: await getCounts(slug)
  })
}
