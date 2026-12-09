import { emptyPromises, ideas, openQuestions } from '@/lib/front-page/content'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { PublicQuestion } from './empty-screen'

/** Starts a chat with this text as the first message */
type Ask = (message: string) => void

function SectionHeading({
  id,
  title,
  note
}: {
  id: string
  title: string
  note?: string
}) {
  return (
    <div className="mb-6 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
      <h2 id={id} className="text-xl font-medium tracking-tight md:text-2xl">
        {title}
      </h2>
      {note && <p className="text-sm text-muted-foreground">{note}</p>}
    </div>
  )
}

/** A question as a pill. Picking it asks Veiviseren straight away. */
function QuestionPill({ question, onAsk }: { question: string; onAsk: Ask }) {
  return (
    <button
      type="button"
      onClick={() => onAsk(question)}
      className="min-h-12 rounded-3xl border border-transparent bg-muted px-5 py-2.5 text-left text-base font-medium transition-colors duration-200 ease-out hover:border-foreground/40 active:bg-border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground"
    >
      {question}
    </button>
  )
}

const PROTOTYPE_URL = 'https://fremtidspartietapp.vercel.app'

/** Classes for the two screenshot cards, which open the prototype */
const previewCard =
  'block overflow-hidden rounded-xl bg-muted transition-opacity duration-200 ease-out hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-background'

function AppPreview() {
  return (
    <section
      aria-labelledby="direkte-demokrati"
      className="grid gap-x-6 gap-y-10 lg:grid-cols-[3fr_1fr]"
    >
      <figure className="grid content-start gap-4">
        <a
          href={PROTOTYPE_URL}
          target="_blank"
          rel="noopener"
          aria-label="Prøv prototypen Direkte demokrati (åpner i ny fane)"
          className={`${previewCard} aspect-[4/3] px-6 pt-6 md:aspect-video md:px-16 md:pt-16`}
        >
          <Image
            src="/images/demokrati-app-desktop.jpg"
            alt="Prototypen Direkte demokrati: saker fra Stortinget, hver med andel for og mot og en Stem-knapp"
            width={1440}
            height={900}
            sizes="(min-width: 1024px) 70vw, 100vw"
            className="size-full rounded-t-xl object-cover object-left-top ring-1 ring-border"
          />
        </a>
        <figcaption className="grid gap-2">
          <h2
            id="direkte-demokrati"
            className="text-balance text-2xl font-medium leading-tight tracking-tight md:text-4xl"
          >
            Hvorfor lar vi fortsatt noen snakke for oss?
          </h2>
          <p className="max-w-prose text-muted-foreground">
            Vi har BankID og leverer skattemeldingen på mobilen. En prototype på
            direkte demokrati: folk med kunnskap legger fram forslagene, du
            stemmer over hver sak. Sakene er hentet fra Stortinget, stemmene er
            oppdiktet.
          </p>
          <a
            href={PROTOTYPE_URL}
            target="_blank"
            rel="noopener"
            className="group inline-flex items-center gap-1.5 justify-self-start rounded-sm font-medium underline underline-offset-4 transition-opacity duration-200 ease-out hover:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            Prøv prototypen
            <ArrowUpRight
              size={16}
              aria-hidden="true"
              className="transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none"
            />
            <span className="sr-only">(åpner i ny fane)</span>
          </a>
        </figcaption>
      </figure>
      <figure className="grid content-start gap-4">
        <a
          href={PROTOTYPE_URL}
          target="_blank"
          rel="noopener"
          aria-label="Prøv prototypen på mobil (åpner i ny fane)"
          className={`${previewCard} aspect-[4/3] px-16 pt-6 lg:aspect-[9/10] lg:px-10 lg:pt-10`}
        >
          <Image
            src="/images/demokrati-app-mobil.jpg"
            alt="Samme prototype på en telefon"
            width={390}
            height={844}
            sizes="(min-width: 1024px) 20vw, 70vw"
            className="size-full rounded-t-3xl object-cover object-top ring-1 ring-border"
          />
        </a>
        <figcaption className="grid gap-2">
          <p className="text-xl font-medium leading-snug tracking-tight">
            Stem fra mobilen, like lett som du bestiller en drosje
          </p>
          <p className="text-sm text-muted-foreground">Prototype</p>
        </figcaption>
      </figure>
    </section>
  )
}

/**
 * The start page below the chat: what Fremtidspartiet thinks about, as
 * ways into a conversation with Veiviseren. Shown only before the first
 * message.
 */
export function FrontPage({
  onAsk,
  publicQuestions = []
}: {
  onAsk: Ask
  publicQuestions?: PublicQuestion[]
}) {
  return (
    <div className="mx-auto grid w-full max-w-7xl gap-24 px-4 pb-16 md:px-10">
      <AppPreview />

      <section aria-labelledby="ideer">
        <SectionHeading id="ideer" title="Ideer" />
        <ul className="grid gap-12 md:gap-16">
          {ideas.map(idea => (
            <li
              key={idea.title}
              className="grid items-center gap-6 md:grid-cols-[2fr_3fr] md:gap-16"
            >
              {/* The flat gradient shows until the silk image has loaded */}
              <div
                aria-hidden="true"
                style={{ backgroundImage: `var(--field-${idea.field})` }}
                className="relative aspect-video overflow-hidden rounded-xl md:aspect-[4/3]"
              >
                <Image
                  src={`/images/felt-${idea.field}.webp`}
                  alt=""
                  fill
                  sizes="(min-width: 768px) 40vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="grid max-w-prose gap-4">
                <h3 className="text-balance text-2xl font-medium leading-tight tracking-tight md:text-4xl">
                  {idea.title}
                </h3>
                {idea.text.map(paragraph => (
                  <p
                    key={paragraph}
                    className="text-muted-foreground md:text-lg"
                  >
                    {paragraph}
                  </p>
                ))}
                <button
                  type="button"
                  onClick={() => onAsk(idea.prompt)}
                  className="group mt-2 inline-flex h-11 items-center gap-2 justify-self-start rounded-full bg-foreground px-5 text-sm font-medium text-background transition-opacity duration-200 ease-out hover:opacity-85 active:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                  {idea.ask}
                  <ArrowRight
                    size={16}
                    aria-hidden="true"
                    className="transition-transform duration-200 ease-out group-hover:translate-x-0.5 motion-reduce:transition-none"
                  />
                </button>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {publicQuestions.length > 0 && (
        <section aria-labelledby="andre-har-spurt">
          <SectionHeading id="andre-har-spurt" title="Andre har spurt" />
          <div className="flex flex-wrap gap-2">
            {publicQuestions.map(item => (
              <QuestionPill
                key={item.createdAt + item.question}
                question={item.question}
                onAsk={onAsk}
              />
            ))}
          </div>
        </section>
      )}

      <section aria-labelledby="apne-sporsmal">
        <SectionHeading
          id="apne-sporsmal"
          title="Spørsmål vi ikke blir ferdige med"
        />
        <div className="flex flex-wrap gap-2">
          {openQuestions.map(question => (
            <QuestionPill key={question} question={question} onAsk={onAsk} />
          ))}
        </div>
      </section>

      <section aria-labelledby="tomme-lofter">
        <SectionHeading
          id="tomme-lofter"
          title="10 tomme løfter"
          note="Tomme, fordi vi ikke stiller til valg. Løfter, fordi noen burde gi dem."
        />
        <ol className="gap-x-16 border-t md:columns-2">
          {emptyPromises.map((promise, index) => (
            <li
              key={promise}
              className="grid break-inside-avoid grid-cols-[3rem_1fr] border-b py-4 text-lg font-medium leading-snug"
            >
              <span className="font-normal tabular-nums text-muted-foreground">
                {String(index + 1).padStart(2, '0')}
              </span>
              {promise}
            </li>
          ))}
        </ol>
      </section>

      <footer className="flex flex-wrap justify-between gap-x-10 gap-y-3 border-t pt-8 text-sm text-muted-foreground">
        <p>
          Fremtidspartiet er ikke et registrert politisk parti. Det er et
          spekulativt prosjekt om politikk, teknologi og fremtid.
        </p>
        <Link
          href="/manifest"
          className="font-medium text-foreground underline-offset-4 transition-colors duration-200 ease-out hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground"
        >
          Les manifestet
        </Link>
      </footer>
    </div>
  )
}
