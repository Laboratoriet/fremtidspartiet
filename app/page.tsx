import { getCurrentUser } from '@/lib/auth/get-current-user'
import { getModels } from '@/lib/config/models'
import { recheckOutdatedEntries } from '@/lib/feed/review'
import { listFeed } from '@/lib/feed/store'
import { generateId } from 'ai'
import { after } from 'next/server'
import { Chat } from '../components/chat'
import { openQuestions, pickSome } from '@/lib/front-page/content'

export const dynamic = 'force-dynamic'

export default async function IndexPage() {
  // Cheap no-op unless the review rules changed since the feed was last checked
  after(recheckOutdatedEntries)

  const id = generateId()
  const models = await getModels()
  const user = await getCurrentUser()
  // A new selection on every load, so the page doesn't look the same twice:
  // eight of the 16 newest questions from visitors, six of our own.
  const publicQuestions = pickSome(await listFeed(16), 8).map(
    ({ question, createdAt }) => ({ question, createdAt })
  )
  const openQuestionsShown = pickSome(openQuestions, 6)
  return (
    <Chat
      id={id}
      models={models}
      user={user}
      publicQuestions={publicQuestions}
      openQuestions={openQuestionsShown}
      frontPage
    />
  )
}
