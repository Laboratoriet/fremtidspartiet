import { getCurrentUser } from '@/lib/auth/get-current-user'
import { getModels } from '@/lib/config/models'
import { recheckOutdatedEntries } from '@/lib/feed/review'
import { listFeed } from '@/lib/feed/store'
import { generateId } from 'ai'
import { after } from 'next/server'
import { Chat } from '../components/chat'

export const dynamic = 'force-dynamic'

export default async function IndexPage() {
  // Cheap no-op unless the review rules changed since the feed was last checked
  after(recheckOutdatedEntries)

  const id = generateId()
  const models = await getModels()
  const user = await getCurrentUser()
  const publicQuestions = (await listFeed(8)).map(({ question, createdAt }) => ({
    question,
    createdAt
  }))
  return (
    <Chat
      id={id}
      models={models}
      user={user}
      publicQuestions={publicQuestions}
      frontPage
    />
  )
}
