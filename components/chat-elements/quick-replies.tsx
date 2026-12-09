'use client'

import { Ask, choicePill } from './shared'

/** Short answers to a question Veiviseren asked. Picking one sends it. */
export function QuickReplies({
  options,
  onAsk,
  disabled
}: {
  options: string[]
  onAsk: Ask
  disabled: boolean
}) {
  return (
    <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Svar">
      {options.map(option => (
        <button
          key={option}
          type="button"
          disabled={disabled}
          onClick={() => onAsk(option)}
          className={choicePill}
        >
          {option}
        </button>
      ))}
    </div>
  )
}
