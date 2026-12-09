'use client'

import { STATUS_LABELS } from '@/lib/chat/elements'
import type { PollCounts, Vote } from '@/lib/positions/poll'
import { principleName } from '@/lib/positions/principles'
import { Position } from '@/lib/positions/register'
import { useEffect, useState } from 'react'
import { Ask, choicePill } from './shared'

const VOTE_LABELS: Record<Vote, string> = {
  enig: 'Enig',
  uenig: 'Uenig',
  usikker: 'Usikker'
}
const VOTE_ORDER = Object.keys(VOTE_LABELS) as Vote[]

type Poll = { mine: Vote | null; counts: PollCounts | null }

/** Share of all answers, as bars. Shown once the visitor has answered. */
function Results({ counts, mine }: { counts: PollCounts; mine: Vote }) {
  const total = VOTE_ORDER.reduce((sum, vote) => sum + counts[vote], 0)
  return (
    <div className="mt-3 grid gap-2">
      {VOTE_ORDER.map(vote => {
        const percent = total ? Math.round((counts[vote] / total) * 100) : 0
        return (
          <div
            key={vote}
            className="grid grid-cols-[4.5rem_1fr_2.5rem] items-center gap-3 text-sm"
          >
            <span className={vote === mine ? 'font-medium' : undefined}>
              {VOTE_LABELS[vote]}
            </span>
            <span className="h-2 overflow-hidden rounded-full bg-muted">
              <span
                className="block h-full rounded-full bg-foreground transition-[width] duration-300 ease-out motion-reduce:transition-none"
                style={{ width: `${percent}%` }}
              />
            </span>
            <span className="text-right tabular-nums text-muted-foreground">
              {percent} %
            </span>
          </div>
        )
      })}
      <p className="text-xs text-muted-foreground">
        {total} {total === 1 ? 'svar' : 'svar totalt'}. Du svarte{' '}
        {VOTE_LABELS[mine].toLowerCase()}.
      </p>
    </div>
  )
}

/**
 * A position from the register under the answer that states it: what it
 * rests on, what it is in tension with, and whether the visitor agrees.
 */
export function StanceCard({
  position,
  onAsk,
  disabled
}: {
  position: Position
  onAsk: Ask
  disabled: boolean
}) {
  const [poll, setPoll] = useState<Poll>({ mine: null, counts: null })
  const [saving, setSaving] = useState(false)
  const [failed, setFailed] = useState(false)
  const topic = position.topic

  // An earlier answer from this visitor, so the card comes back as they left it
  useEffect(() => {
    let current = true
    fetch(`/api/standpunkt?topic=${encodeURIComponent(topic)}`)
      .then(response => (response.ok ? response.json() : null))
      .then((data: Poll | null) => {
        if (current && data?.mine) setPoll(data)
      })
      .catch(() => {})
    return () => {
      current = false
    }
  }, [topic])

  async function vote(choice: Vote) {
    setSaving(true)
    setFailed(false)
    try {
      const response = await fetch('/api/standpunkt', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic, vote: choice })
      })
      if (!response.ok) throw new Error(String(response.status))
      setPoll(await response.json())
    } catch {
      setFailed(true)
    } finally {
      setSaving(false)
    }
  }

  return (
    <section
      aria-label={`Standpunkt: ${topic}`}
      className="mt-3 rounded-xl border p-4"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h3 className="text-sm font-medium">Standpunkt · {topic}</h3>
        <p className="text-xs text-muted-foreground">
          {STATUS_LABELS[position.status]}
        </p>
      </div>

      <dl className="mt-3 grid gap-x-4 gap-y-2 text-sm sm:grid-cols-[7rem_1fr]">
        <dt className="text-muted-foreground">Bygger på</dt>
        <dd>{position.principles.map(principleName).join(' · ')}</dd>
        {position.conflicts && (
          <>
            <dt className="text-muted-foreground">I spenning med</dt>
            <dd>{position.conflicts}</dd>
          </>
        )}
      </dl>

      <div className="mt-4 border-t pt-4">
        <p className="text-sm text-muted-foreground" id={`enig-${topic}`}>
          Er du enig?
        </p>
        <div
          className="mt-2 flex flex-wrap gap-2"
          role="group"
          aria-labelledby={`enig-${topic}`}
        >
          {VOTE_ORDER.map(choice => (
            <button
              key={choice}
              type="button"
              disabled={saving}
              aria-pressed={poll.mine === choice}
              onClick={() => vote(choice)}
              className={`${choicePill} aria-pressed:border-foreground aria-pressed:bg-foreground aria-pressed:text-background`}
            >
              {VOTE_LABELS[choice]}
            </button>
          ))}
        </div>
        {failed && (
          <p role="alert" className="mt-2 text-sm text-destructive">
            Svaret ble ikke lagret. Prøv igjen.
          </p>
        )}
        {poll.mine && poll.counts && (
          <Results counts={poll.counts} mine={poll.mine} />
        )}
        {poll.mine === 'uenig' && (
          <p className="mt-2 text-sm text-muted-foreground">
            Skriv hvorfor i feltet under. Veiviseren svarer på argumentet, og et
            godt argument kan endre standpunktet.
          </p>
        )}
      </div>

      <div className="mt-4 flex flex-wrap gap-2 border-t pt-4">
        <button
          type="button"
          disabled={disabled}
          onClick={() =>
            onAsk(
              `Jeg vil utfordre standpunktet om ${topic.toLowerCase()}. Hva er det svakeste punktet i det?`
            )
          }
          className={choicePill}
        >
          Utfordre dette
        </button>
        <button
          type="button"
          disabled={disabled}
          onClick={() =>
            onAsk(
              `Hva koster standpunktet om ${topic.toLowerCase()}, og hvem betaler?`
            )
          }
          className={choicePill}
        >
          Hva koster det?
        </button>
      </div>
    </section>
  )
}
