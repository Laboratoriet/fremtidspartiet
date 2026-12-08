import { exampleMessages } from '@/lib/feed/examples'

export type PublicQuestion = { question: string; createdAt: number }

/** Starter questions under the chat field on the start page. */
export function EmptyScreen({
  submitMessage
}: {
  submitMessage: (message: string) => void
}) {
  return (
    <ul
      aria-label="Forslag til spørsmål"
      className="mt-6 flex flex-wrap justify-center gap-2"
    >
      {exampleMessages.map(example => (
        <li key={example.heading}>
          <button
            type="button"
            name={example.message}
            title={example.heading}
            onClick={() => submitMessage(example.message)}
            className="h-10 rounded-full border px-3.5 text-sm font-medium text-muted-foreground transition-colors duration-200 ease-out hover:border-foreground/40 hover:text-foreground active:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground"
          >
            {example.chip}
          </button>
        </li>
      ))}
    </ul>
  )
}
