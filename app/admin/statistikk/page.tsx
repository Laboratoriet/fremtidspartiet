import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  markThisBrowserInternal,
  markVisitorInternal
} from '@/lib/actions/admin'
import { requireAdmin } from '@/lib/auth/admin'
import {
  currentVisitorUserId,
  getQuestionStats,
  listInternalIds,
  type QuestionStats
} from '@/lib/stats/questions'
import Link from 'next/link'

export const metadata = { title: 'Statistikk · Fremtidspartiet' }
export const dynamic = 'force-dynamic'

const dateFormat = new Intl.DateTimeFormat('nb-NO', {
  day: 'numeric',
  month: 'short',
  timeZone: 'Europe/Oslo'
})

function Figure({ value, label }: { value: number; label: string }) {
  return (
    <div className="border-t pt-3">
      <dd className="text-3xl font-semibold tabular-nums tracking-tight">
        {value}
      </dd>
      <dt className="text-sm text-muted-foreground">{label}</dt>
    </div>
  )
}

/** Questions per day as bars. The same numbers are in the table below it. */
function DayBars({ perDay }: { perDay: QuestionStats['perDay'] }) {
  const max = Math.max(1, ...perDay.map(day => day.questions))
  return (
    <div
      className="flex h-24 items-end gap-0.5"
      role="img"
      aria-label={`Spørsmål per dag de siste ${perDay.length} dagene. Flest på én dag: ${max}.`}
    >
      {perDay.map(day => (
        <div
          key={day.day}
          title={`${dateFormat.format(new Date(day.day))}: ${day.questions}`}
          className="flex-1 rounded-sm bg-foreground"
          style={{
            height: day.questions ? `${(day.questions / max) * 100}%` : '1px',
            opacity: day.questions ? 1 : 0.2
          }}
        />
      ))}
    </div>
  )
}

export default async function StatsPage() {
  await requireAdmin()
  const [stats, me, internalIds] = await Promise.all([
    getQuestionStats(),
    currentVisitorUserId(),
    listInternalIds()
  ])
  // Asked the set itself: a browser can be marked before it has asked anything
  const meInternal = me !== null && internalIds.has(me)
  const activeDays = stats.perDay.filter(day => day.questions > 0).reverse()

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-10 px-4 pb-10 pt-16 md:pt-10">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Statistikk</h1>
          <p className="text-sm text-muted-foreground">
            Spørsmål fra besøkende, uten våre egne tester.
          </p>
        </div>
        <Button asChild variant="outline" size="sm">
          <Link href="/admin">Samtaler</Link>
        </Button>
      </header>

      <dl className="grid grid-cols-3 gap-4">
        <Figure value={stats.questions} label="spørsmål" />
        <Figure value={stats.visitors} label="besøkende som har spurt" />
        <Figure value={stats.chats} label="samtaler" />
      </dl>

      <section className="flex min-w-0 flex-col gap-3">
        <h2 className="text-sm font-medium">Siste 30 dager</h2>
        <DayBars perDay={stats.perDay} />
        {activeDays.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            Ingen spørsmål fra besøkende de siste 30 dagene.
          </p>
        ) : (
          <table className="w-full text-sm">
            <caption className="sr-only">Spørsmål per dag</caption>
            <tbody className="divide-y">
              {activeDays.map(day => (
                <tr key={day.day}>
                  <th scope="row" className="py-1.5 text-left font-normal">
                    {dateFormat.format(new Date(day.day))}
                  </th>
                  <td className="py-1.5 text-right tabular-nums">
                    {day.questions}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>

      {stats.repeated.length > 0 && (
        <section className="flex min-w-0 flex-col gap-3">
          <h2 className="text-sm font-medium">Første spørsmål som går igjen</h2>
          <ul className="divide-y rounded-md border text-sm">
            {stats.repeated.map(entry => (
              <li
                key={entry.question}
                className="flex items-baseline justify-between gap-4 px-4 py-2.5"
              >
                <span className="line-clamp-2 min-w-0 break-words">
                  {entry.question}
                </span>
                <span className="shrink-0 tabular-nums text-muted-foreground">
                  {entry.visitors} besøkende
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="flex min-w-0 flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-sm font-medium">Hvem er oss?</h2>
            <p className="text-sm text-muted-foreground">
              Besøkende merket som interne telles ikke. Nå utelatt:{' '}
              {stats.internalQuestions} spørsmål.
            </p>
          </div>
          {me ? (
            <form action={markThisBrowserInternal}>
              <input
                type="hidden"
                name="internal"
                value={meInternal ? 'false' : 'true'}
              />
              <Button
                type="submit"
                size="sm"
                variant={meInternal ? 'outline' : 'default'}
              >
                {meInternal ? 'Tell denne nettleseren igjen' : 'Dette er meg'}
              </Button>
            </form>
          ) : (
            <p className="text-sm text-muted-foreground">
              Denne nettleseren har ingen besøks-ID ennå.
            </p>
          )}
        </div>
        {meInternal && (
          <p className="rounded-md border bg-muted/40 px-3 py-2 text-sm">
            Denne nettleseren telles ikke. Gjør det samme på telefonen og i
            andre nettlesere du tester fra.
          </p>
        )}

        {stats.visitorRows.length === 0 ? (
          <p className="rounded-md border border-dashed px-4 py-10 text-center text-sm text-muted-foreground">
            Ingen besøkende har stilt spørsmål ennå.
          </p>
        ) : (
          <ul className="divide-y rounded-md border">
            {stats.visitorRows.map(row => (
              <li
                key={row.userId}
                className="flex items-center justify-between gap-4 px-4 py-3"
              >
                <div className="min-w-0">
                  <p className="line-clamp-1 break-words text-sm font-medium">
                    {row.sample || '(uten tekst)'}
                  </p>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
                    <span>{row.questions} spørsmål</span>
                    <span>{row.chats} samtaler</span>
                    <span>
                      {dateFormat.format(row.first)}
                      {dateFormat.format(row.first) !==
                        dateFormat.format(row.last) &&
                        ` – ${dateFormat.format(row.last)}`}
                    </span>
                    {row.userId === me && (
                      <Badge variant="secondary" className="font-normal">
                        Denne nettleseren
                      </Badge>
                    )}
                    {row.internal && (
                      <Badge variant="outline" className="font-normal">
                        Intern
                      </Badge>
                    )}
                  </div>
                </div>
                <form action={markVisitorInternal} className="shrink-0">
                  <input type="hidden" name="userId" value={row.userId} />
                  <input
                    type="hidden"
                    name="internal"
                    value={row.internal ? 'false' : 'true'}
                  />
                  <Button type="submit" variant="ghost" size="sm">
                    {row.internal ? 'Tell med' : 'Merk som intern'}
                  </Button>
                </form>
              </li>
            ))}
          </ul>
        )}
      </section>

      <p className="text-sm text-muted-foreground">
        I tillegg ligger {stats.legacyQuestions} spørsmål fra før hver besøkende
        fikk sin egen ID (24. september 2026). De kan ikke fordeles på personer
        og er ikke med i tallene over.
      </p>
    </div>
  )
}
