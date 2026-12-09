import { getRedisClient } from '@/lib/redis/config'

/**
 * «Er du enig?» under a position: one vote per visitor per topic, changeable.
 * Each answer is a sorted set of visitor ids, so the counts are real people
 * (cookies), not clicks.
 */
export const VOTES = ['enig', 'uenig', 'usikker'] as const
export type Vote = (typeof VOTES)[number]
export type PollCounts = Record<Vote, number>

const voteKey = (slug: string, vote: Vote) => `poll:${slug}:${vote}`
const visitorKey = (visitor: string) => `poll:visitor:${visitor}`

export async function getVote(
  visitor: string,
  slug: string
): Promise<Vote | null> {
  const redis = await getRedisClient()
  const votes = await redis.hgetall<Record<string, string>>(visitorKey(visitor))
  const vote = votes?.[slug]
  return VOTES.includes(vote as Vote) ? (vote as Vote) : null
}

export async function getCounts(slug: string): Promise<PollCounts> {
  const redis = await getRedisClient()
  const [enig, uenig, usikker] = await Promise.all(
    VOTES.map(vote => redis.zcard(voteKey(slug, vote)))
  )
  return { enig, uenig, usikker }
}

export async function castVote(
  visitor: string,
  slug: string,
  vote: Vote
): Promise<void> {
  const redis = await getRedisClient()
  await Promise.all(
    VOTES.filter(other => other !== vote).map(other =>
      redis.zrem(voteKey(slug, other), visitor)
    )
  )
  await redis.zadd(voteKey(slug, vote), Date.now(), visitor)
  await redis.hmset(visitorKey(visitor), { [slug]: vote })
}
