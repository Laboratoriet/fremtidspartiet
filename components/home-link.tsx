import { cn } from '@/lib/utils'

/**
 * Link to the start page as a full page load. The chat keeps its messages
 * across client-side navigation (and the URL of a fresh chat is only swapped
 * in with replaceState), so a soft link to "/" leaves the old conversation
 * on screen.
 */
export function HomeLink({
  className,
  ...props
}: Omit<React.ComponentProps<'a'>, 'href'>) {
  return (
    // eslint-disable-next-line @next/next/no-html-link-for-pages
    <a
      href="/"
      className={cn(
        'rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground',
        className
      )}
      {...props}
    />
  )
}
