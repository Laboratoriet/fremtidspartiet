/** Starts a chat turn with this text as the visitor's message */
export type Ask = (message: string) => void

/** The pill used for every choice inside an answer */
export const choicePill =
  'min-h-11 rounded-3xl border bg-background px-4 py-2 text-left text-sm font-medium transition-colors duration-200 ease-out hover:border-foreground/40 active:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground disabled:pointer-events-none disabled:opacity-50 motion-reduce:transition-none'
