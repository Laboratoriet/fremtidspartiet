import {
  VISITOR_COOKIE,
  anonymousUserId,
  isValidVisitorId
} from '@/lib/auth/visitor'
import { getRedisClient } from '@/lib/redis/config'
import { ALL_CHATS_KEY } from '@/lib/redis/keys'
import { cookies } from 'next/headers'

/**
 * How many questions visitors have asked, with our own testing left out.
 *
 * A visitor is the anonymous cookie id a chat was saved under. Ids in
 * `stats:internal` are ours (marked from /admin/statistikk) and are not
 * counted. Chats from before the visitor cookie existed all share the id
 * `anonymous` and cannot be told apart, so they are reported on their own.
 */

/** Sorted set of user ids that are us, not visitors */
const INTERNAL_KEY = 'stats:internal'
/** Newest chats read for the statistics */
const MAX_CHATS = 2000
const DAYS = 30
const DAY_MS = 24 * 60 * 60 * 1000

export type VisitorRow = {
  userId: string
  chats: number
  questions: number
  first: number
  last: number
  /** The visitor's first question, to recognise who it is */
  sample: string
  internal: boolean
}

export type QuestionStats = {
  /** Counted: anonymous visitors that are not marked as internal */
  questions: number
  chats: number
  visitors: number
  /** Left out because the visitor is marked as internal */
  internalQuestions: number
  /** From before visitors had their own id; cannot be split into people */
  legacyQuestions: number
  /** Oldest first, one entry per day, for the last 30 days */
  perDay: { day: string; questions: number }[]
  /** First questions asked by more than one visitor */
  repeated: { question: string; visitors: number }[]
  visitorRows: VisitorRow[]
}

type StoredChat = { userId: string; created: number; questions: string[] }

/** Dates are grouped by the day in Norway, not in UTC */
const dayKey = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Oslo' })

function userQuestions(raw: unknown): string[] {
  let messages = raw
  if (typeof messages === 'string') {
    try {
      messages = JSON.parse(messages)
    } catch {
      return []
    }
  }
  if (!Array.isArray(messages)) return []
  return messages
    .filter(message => message?.role === 'user')
    .map(message =>
      typeof message.content === 'string'
        ? message.content
        : Array.isArray(message.content)
          ? message.content
              .map((part: { text?: string }) => part.text ?? '')
              .join(' ')
          : ''
    )
    .map(text => text.trim())
    .filter(Boolean)
}

async function loadChats(): Promise<StoredChat[]> {
  const redis = await getRedisClient()
  const keys = await redis.zrange(ALL_CHATS_KEY, 0, MAX_CHATS - 1, {
    rev: true
  })
  const rows = await Promise.all(
    keys.map(key => redis.hgetall<Record<string, any>>(key))
  )
  return rows
    .filter((row): row is Record<string, any> => !!row && !!row.userId)
    .map(row => ({
      userId: String(row.userId),
      created: new Date(row.createdAt).getTime() || 0,
      questions: userQuestions(row.messages)
    }))
}

export async function listInternalIds(): Promise<Set<string>> {
  const redis = await getRedisClient()
  return new Set(await redis.zrange(INTERNAL_KEY, 0, -1))
}

export async function setInternal(userId: string, internal: boolean) {
  const redis = await getRedisClient()
  if (internal) await redis.zadd(INTERNAL_KEY, Date.now(), userId)
  else await redis.zrem(INTERNAL_KEY, userId)
}

/** The id this browser's chats are saved under, if it has the cookie */
export async function currentVisitorUserId(): Promise<string | null> {
  const visitorId = (await cookies()).get(VISITOR_COOKIE)?.value
  return isValidVisitorId(visitorId) ? anonymousUserId(visitorId) : null
}

export async function getQuestionStats(): Promise<QuestionStats> {
  const [chats, internalIds] = await Promise.all([
    loadChats(),
    listInternalIds()
  ])

  const visitors = new Map<string, VisitorRow>()
  const firstQuestions = new Map<
    string,
    { question: string; users: Set<string> }
  >()
  const perDay = new Map<string, number>()
  let legacyQuestions = 0

  // Oldest first, so `sample` becomes each visitor's first question
  for (const chat of [...chats].sort((a, b) => a.created - b.created)) {
    if (!chat.userId.startsWith('anon:')) {
      legacyQuestions += chat.questions.length
      continue
    }
    const internal = internalIds.has(chat.userId)
    const row = visitors.get(chat.userId) ?? {
      userId: chat.userId,
      chats: 0,
      questions: 0,
      first: chat.created,
      last: chat.created,
      sample: chat.questions[0] ?? '',
      internal
    }
    row.chats += 1
    row.questions += chat.questions.length
    row.last = Math.max(row.last, chat.created)
    visitors.set(chat.userId, row)
    if (internal) continue

    const day = dayKey.format(chat.created)
    perDay.set(day, (perDay.get(day) ?? 0) + chat.questions.length)

    const first = chat.questions[0]
    if (first) {
      const key = first
        .toLowerCase()
        .replace(/[^\p{L}\p{N}]+/gu, ' ')
        .trim()
      const entry = firstQuestions.get(key) ?? {
        question: first,
        users: new Set()
      }
      entry.users.add(chat.userId)
      firstQuestions.set(key, entry)
    }
  }

  const rows = [...visitors.values()]
  const counted = rows.filter(row => !row.internal)
  const today = Date.now()

  return {
    questions: counted.reduce((sum, row) => sum + row.questions, 0),
    chats: counted.reduce((sum, row) => sum + row.chats, 0),
    visitors: counted.length,
    internalQuestions: rows
      .filter(row => row.internal)
      .reduce((sum, row) => sum + row.questions, 0),
    legacyQuestions,
    perDay: Array.from({ length: DAYS }, (_, index) => {
      const day = dayKey.format(today - (DAYS - 1 - index) * DAY_MS)
      return { day, questions: perDay.get(day) ?? 0 }
    }),
    repeated: [...firstQuestions.values()]
      .filter(entry => entry.users.size > 1)
      .map(entry => ({ question: entry.question, visitors: entry.users.size }))
      .sort((a, b) => b.visitors - a.visitors),
    visitorRows: rows.sort((a, b) => b.last - a.last)
  }
}
