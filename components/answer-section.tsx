'use client'

import { ChatRequestOptions } from 'ai'
import { CollapsibleMessage } from './collapsible-message'
import { DefaultSkeleton } from './default-skeleton'
import { parseAnswer, STATUS_LABELS } from '@/lib/chat/elements'
import { findPosition } from '@/lib/positions/register'
import { Dilemma } from './chat-elements/dilemma'
import { QuickReplies } from './chat-elements/quick-replies'
import { StanceCard } from './chat-elements/stance-card'
import { BotMessage } from './message'
import { MessageActions } from './message-actions'

export type AnswerSectionProps = {
  content: string
  isOpen: boolean
  onOpenChange: (open: boolean) => void
  chatId?: string
  showActions?: boolean
  messageId: string
  /** Sends a message as the visitor; without it the elements are not shown */
  onAsk?: (message: string) => void
  /** Only the newest answer has live buttons */
  isLatest?: boolean
  reload?: (
    messageId: string,
    options?: ChatRequestOptions
  ) => Promise<string | null | undefined>
}

export function AnswerSection({
  content,
  isOpen,
  onOpenChange,
  chatId,
  showActions = true, // Default to true for backward compatibility
  messageId,
  onAsk,
  isLatest = false,
  reload
}: AnswerSectionProps) {
  const enableShare = process.env.NEXT_PUBLIC_ENABLE_SHARE === 'true'

  const handleReload = () => {
    if (reload) {
      return reload(messageId)
    }
    return Promise.resolve(undefined)
  }

  const { body, status, topic, replies, dilemma } = parseAnswer(content ?? '')
  const position = topic ? findPosition(topic) : undefined

  const message = content ? (
    <div className="flex flex-col gap-1">
      <BotMessage message={body} />
      {/* The card carries the status itself */}
      {status && !(position && onAsk) && (
        <p className="mt-1 text-xs text-muted-foreground">
          {STATUS_LABELS[status]}
        </p>
      )}
      {onAsk && position && (
        <StanceCard position={position} onAsk={onAsk} disabled={!isLatest} />
      )}
      {onAsk && dilemma && (
        <Dilemma sides={dilemma} onAsk={onAsk} disabled={!isLatest} />
      )}
      {onAsk && isLatest && replies.length > 1 && (
        <QuickReplies options={replies} onAsk={onAsk} disabled={false} />
      )}
      {showActions && (
        <MessageActions
          message={body} // Copy the answer without the status marker
          messageId={messageId}
          chatId={chatId}
          enableShare={enableShare}
          reload={handleReload}
        />
      )}
    </div>
  ) : (
    <DefaultSkeleton />
  )
  return (
    <CollapsibleMessage
      role="assistant"
      isCollapsible={false}
      isOpen={isOpen}
      onOpenChange={onOpenChange}
      showBorder={false}
      showIcon={false}
    >
      {message}
    </CollapsibleMessage>
  )
}
