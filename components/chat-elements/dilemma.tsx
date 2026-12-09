'use client'

import { useId, useState } from 'react'
import { Ask } from './shared'

const STEPS = 5
const MIDDLE = 2

/** Where the handle stands, in words, for the label and the message */
function describe(value: number, a: string, b: string): string {
  if (value === MIDDLE) return 'Midt imellom'
  const side = value < MIDDLE ? a : b
  const far = value === 0 || value === STEPS - 1
  return `${far ? 'Klart' : 'Heller mot'} «${side}»`
}

/**
 * Two considerations that pull apart. The visitor places themself between
 * them, and Veiviseren answers where Fremtidspartiet stands and why.
 */
export function Dilemma({
  sides: [a, b],
  onAsk,
  disabled
}: {
  sides: [string, string]
  onAsk: Ask
  disabled: boolean
}) {
  const id = useId()
  const [value, setValue] = useState(MIDDLE)
  const position = describe(value, a, b)

  return (
    <div className="mt-3 rounded-xl border p-4">
      <label htmlFor={id} className="text-sm text-muted-foreground">
        Hvor lander du?
      </label>
      <div className="mt-3 grid grid-cols-2 gap-4 text-sm font-medium leading-snug">
        <span>{a}</span>
        <span className="text-right">{b}</span>
      </div>
      <input
        id={id}
        type="range"
        min={0}
        max={STEPS - 1}
        step={1}
        value={value}
        disabled={disabled}
        onChange={event => setValue(Number(event.target.value))}
        aria-valuetext={position}
        className="mt-2 h-11 w-full cursor-pointer accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-default disabled:opacity-50"
      />
      <div className="mt-1 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground" aria-live="polite">
          {position}
        </p>
        <button
          type="button"
          disabled={disabled}
          onClick={() =>
            onAsk(
              `I valget mellom «${a}» og «${b}» lander jeg her: ${position.toLowerCase()}. Hvor lander Fremtidspartiet, og hvorfor?`
            )
          }
          className="min-h-11 rounded-3xl bg-foreground px-5 py-2 text-sm font-medium text-background transition-opacity duration-200 ease-out hover:opacity-85 active:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 motion-reduce:transition-none"
        >
          Send
        </button>
      </div>
    </div>
  )
}
