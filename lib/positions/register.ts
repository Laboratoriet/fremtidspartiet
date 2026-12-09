import { PositionStatus } from '@/lib/chat/elements'

/**
 * Standpunktregisteret: what Fremtidspartiet has said it means, so Veiviseren
 * answers the same way next week and under another wording.
 *
 * - `vedtatt`: decided by the owner.
 * - `foreslått`: an idea or promise on the site, wanted but not worked out.
 * - `utledet`: a candidate Veiviseren reasoned its way to. Not adopted. The
 *   owner can promote it, change it or delete it.
 *
 * Only `stance` and `reason` reach the prompt; the rest is for people and for
 * the content agent, which looks for contradictions and proposes revisions.
 * Add a `history` line whenever a stance changes, with the reason.
 */
export type Position = {
  topic: string
  stance: string
  status: PositionStatus
  reason: string
  /** Numbers refer to the philosophy list in lib/prompts/veiviseren.ts */
  principles: number[]
  /** What the stance is in tension with */
  conflicts?: string
  history: string[]
}

export const positions: Position[] = [
  {
    topic: 'Cannabis og rusmidler',
    stance:
      'Ja til regulert cannabis og til avkriminalisering av bruk og besittelse.',
    status: 'vedtatt',
    reason:
      'Hjelp virker bedre enn straff, og straffen rammer dem som har minst.',
    principles: [2, 5],
    conflicts: 'Hensynet til unge og til folkehelsen.',
    history: ['2026-12-09: registrert']
  },
  {
    topic: 'Borgerlønn',
    stance:
      'Ja. En ubetinget grunninntekt til alle, prøvd i liten skala først.',
    status: 'foreslått',
    reason:
      'Overskuddet fra automatisering skal deles, og arbeid skal være et valg.',
    principles: [5, 6, 2],
    conflicts: 'Finansieringen og viljen til å jobbe.',
    history: ['2026-12-09: registrert']
  },
  {
    topic: 'Direkte demokrati',
    stance:
      'Ja. Borgerne stemmer over saker digitalt, fagfolk utformer forslagene.',
    status: 'foreslått',
    reason:
      'Infrastrukturen finnes, og makt skal ligge nærmest dem den gjelder.',
    principles: [2, 4],
    conflicts: 'Hvem formulerer spørsmålene, og hvem deltar.',
    history: ['2026-12-09: registrert']
  },
  {
    topic: 'Olje og gass',
    stance:
      'Nei til nye letebrønner. Fas ut mens Norge kan velge tempoet selv, med en plan for dem som jobber der.',
    status: 'foreslått',
    reason: 'Et nytt felt låser utslipp i tiår for dem som ikke får stemme.',
    principles: [1],
    conflicts: 'Inntekter og arbeidsplasser i dag.',
    history: ['2026-12-09: registrert']
  },
  {
    topic: 'Fremtidige generasjoner på Stortinget',
    stance:
      'Ja. En fremtidskomité som kan kreve konsekvensvurderinger og bremse, men ikke overstyre flertallet.',
    status: 'foreslått',
    reason: 'De som kommer etter oss, betaler for vedtakene uten å stemme.',
    principles: [1],
    conflicts: 'Hvem definerer fremtidens interesser.',
    history: ['2026-12-09: registrert']
  },
  {
    topic: 'Arv og formue',
    stance:
      'Ja, arv av store formuer er et politisk problem. Mer skatt på formue og arv, mindre på arbeid.',
    status: 'foreslått',
    reason:
      'Ingen skal arve makt, og den som skaper, skal ha det lettere enn den som eier.',
    principles: [4],
    conflicts: 'Kapitalflukt og familiebedrifter.',
    history: ['2026-12-09: registrert']
  },
  {
    topic: 'Lobbyisme',
    stance: 'Forbud mot betalt lobbyvirksomhet overfor folkevalgte.',
    status: 'foreslått',
    reason: 'Penger skal ikke kjøpe tilgang til makt.',
    principles: [4],
    conflicts: 'Organisasjoners rett til å bli hørt.',
    history: ['2026-12-09: registrert']
  },
  {
    topic: 'Monarkiet',
    stance: 'Ja til å avskaffe det. Statsoverhodet bør velges.',
    status: 'utledet',
    reason:
      'Ingen arver verv i et demokrati; legitimitet veier tyngre enn tradisjon.',
    principles: [4],
    conflicts: 'Et samlende symbol går tapt.',
    history: ['2026-12-09: registrert']
  },
  {
    topic: 'EU',
    stance: 'Ja til medlemskap.',
    status: 'utledet',
    reason: 'Gjennom EØS følger Norge reglene uten å være med på å lage dem.',
    principles: [1, 2],
    conflicts: 'Fiskeri, landbruk og avstand til beslutningene.',
    history: ['2026-12-09: registrert']
  },
  {
    topic: 'NATO',
    stance: 'Ja, Norge bør bli værende.',
    status: 'utledet',
    reason: 'Et lite land ved en atommakt kan ikke forsvare seg alene.',
    principles: [1],
    conflicts: 'Avhengighet av USA og frykt som rådgiver.',
    history: ['2026-12-09: registrert']
  },
  {
    topic: 'Abort',
    stance: 'Den gravide bestemmer selv.',
    status: 'utledet',
    reason: 'Du eier din egen kropp.',
    principles: [5],
    conflicts: 'Fosterets moralske status sent i svangerskapet.',
    history: ['2026-12-09: registrert']
  },
  {
    topic: 'Aktiv dødshjelp',
    stance:
      'Ja, for samtykkekompetente voksne med uutholdelig lidelse, under streng uavhengig kontroll.',
    status: 'utledet',
    reason: 'Du eier ditt eget liv, også slutten.',
    principles: [5],
    conflicts: 'Press på syke og eldre.',
    history: ['2026-12-09: registrert']
  },
  {
    topic: 'Kriger mellom andre land',
    stance:
      'Folkeretten og vern av sivile gjelder alle parter. Ingen side holdes med som folk.',
    status: 'utledet',
    reason: 'Regler som bare gjelder noen, er ikke regler.',
    principles: [1, 7],
    history: ['2026-12-09: registrert']
  },
  {
    topic: 'Stemmerett for 16-åringer',
    stance: 'Ja.',
    status: 'utledet',
    reason: 'De som skal leve lengst med vedtakene, bør ha stemme i dem.',
    principles: [1],
    conflicts: 'Modenhet og påvirkning.',
    history: ['2026-12-09: registrert']
  },
  {
    topic: 'Flyktninger',
    stance: 'Ja til flere, med rett til å jobbe fra første måned.',
    status: 'utledet',
    reason: 'Det dyre er ventingen, ikke antallet.',
    principles: [2, 5],
    conflicts: 'Kostnader til mottak, bolig og opplæring.',
    history: ['2026-12-09: registrert']
  },
  {
    topic: 'Stat og kirke',
    stance: 'Ja til fullt skille.',
    status: 'utledet',
    reason: 'Livssyn er den enkeltes sak, og staten skal ikke ha en religion.',
    principles: [5],
    conflicts: 'Kulturarv og kirkebygg.',
    history: ['2026-12-09: registrert']
  },
  {
    topic: 'Ansiktsgjenkjenning hos politiet',
    stance: 'Nei i offentlige rom.',
    status: 'utledet',
    reason: 'Den gjør alle til mistenkte, og frykt begrunner ikke overvåkning.',
    principles: [7, 5],
    conflicts: 'Oppklaring av alvorlig kriminalitet.',
    history: ['2026-12-09: registrert']
  },
  {
    topic: 'Bompenger',
    stance:
      'Ja som pris på kø og utslipp, nei som evig finansiering av nye veier.',
    status: 'utledet',
    reason: 'Den som kjører i kø, legger kostnader på alle andre.',
    principles: [2, 6],
    conflicts: 'Rammer dem uten alternativ til bil.',
    history: ['2026-12-09: registrert']
  },
  {
    topic: 'Rett til aldri å jobbe',
    stance: 'Ja, og den er bare reell med borgerlønn.',
    status: 'utledet',
    reason: 'Du eier din egen tid.',
    principles: [5, 6],
    conflicts: 'Hvem gjør arbeidet samfunnet trenger.',
    history: ['2026-12-09: registrert']
  },
  {
    topic: 'AI som statsråd',
    stance:
      'Nei. AI skal brukes hardt i departementene, men en statsråd må kunne kastes.',
    status: 'utledet',
    reason: 'Makt uten noen å stille til ansvar er ikke demokratisk.',
    principles: [2, 4],
    conflicts: 'Prinsippet om at kunnskap skal styre.',
    history: ['2026-12-09: registrert']
  },
  {
    topic: 'Kjernekraft',
    stance:
      'Ja, også før den er lønnsom, med små reaktorer først og staten som bærer risikoen.',
    status: 'utledet',
    reason:
      'Stabil utslippsfri kraft er en investering for dem som kommer etter oss.',
    principles: [1, 3],
    conflicts: 'Kostnadsoverskridelser og avfall.',
    history: ['2026-12-09: registrert']
  },
  {
    topic: 'Å eie natur',
    stance:
      'Nei. Bruksrett ja, men ingen kan kjøpe retten til å ødelegge eller stenge natur.',
    status: 'utledet',
    reason: 'Det ingen har skapt, eier vi sammen.',
    principles: [6, 1],
    conflicts: 'Privat eiendomsrett.',
    history: ['2026-12-09: registrert']
  },
  {
    topic: 'Økonomisk vekst',
    stance: 'Nei som mål i seg selv. Vekst er et middel som må begrunnes.',
    status: 'utledet',
    reason: 'Målet er gode liv, og BNP måler ikke det.',
    principles: [8, 1],
    conflicts: 'Velferd finansiert av vekst.',
    history: ['2026-12-09: registrert']
  },
  {
    topic: 'Kognitiv og biologisk selvbestemmelse',
    stance: 'Ja, for samtykkekompetente voksne.',
    status: 'utledet',
    reason: 'Kropp og sinn er dine egne.',
    principles: [5],
    conflicts: 'Vern av barn og dem som ikke kan samtykke.',
    history: ['2026-12-09: registrert']
  },
  {
    topic: 'Demokrati mot vitenskapelig konsensus',
    stance: 'Nei. Flertallet bestemmer hva vi vil, ikke hva som er sant.',
    status: 'utledet',
    reason: 'Fakta avgjøres av forskning, mål av borgerne.',
    principles: [2],
    conflicts: 'Folkestyrets siste ord.',
    history: ['2026-12-09: registrert']
  },
  {
    topic: 'Statlig eierandel i AI-verdiskaping',
    stance: 'Ja, gjennom et fond etter modell av oljefondet.',
    status: 'utledet',
    reason:
      'Verdien bygger på felles data og forskning, og overskuddet havner ellers hos få.',
    principles: [6, 4],
    conflicts: 'Staten som dårlig eier.',
    history: ['2026-12-09: registrert']
  },
  {
    topic: 'Liv uten digital identitet',
    stance: 'Ja. Det skal alltid finnes en fullverdig analog vei.',
    status: 'utledet',
    reason: 'Du eier dataene dine, og sporbarhet blir overvåkning.',
    principles: [5, 7],
    conflicts: 'Spenningen mot digitalt direkte demokrati med BankID.',
    history: ['2026-12-09: registrert']
  },
  {
    topic: 'Livsforlengelse',
    stance: 'Ja, når helsen følger med og tilgangen deles.',
    status: 'utledet',
    reason: 'Medisin som fjerner forfall, er teknologi brukt riktig.',
    principles: [3, 8],
    conflicts: 'Ulik tilgang og en eldre befolkning.',
    history: ['2026-12-09: registrert']
  },
  {
    topic: 'Suverenitet',
    stance:
      'Ja til å avgi myndighet sak for sak der problemet krysser grenser, med innsyn og mulighet til å si opp.',
    status: 'utledet',
    reason: 'Klima, smitte, skatteflukt og AI kan ikke løses nasjonalt.',
    principles: [1, 2],
    conflicts: 'Avstand mellom borger og beslutning.',
    history: ['2026-12-09: registrert']
  },
  {
    topic: 'Sivil ulydighet',
    stance:
      'Legitimt når loven gir skade som ikke kan gjøres om, og ingen åpen vei til endring finnes. Åpent, og med vilje til å ta straffen.',
    status: 'utledet',
    reason: 'Det som ikke kan reverseres, veier tyngst.',
    principles: [1, 5],
    conflicts: 'Respekten for flertallsvedtak.',
    history: ['2026-12-09: registrert']
  },
  {
    topic: 'Menneskerettigheter som mangler',
    stance:
      'Retten til digital integritet og til forklaring og menneskelig overprøving av automatiske vedtak. Deretter fremtidige generasjoners rett til levelig klima.',
    status: 'utledet',
    reason: 'Vernet fra 1948 er skrevet mot staten, ikke mot modeller.',
    principles: [5, 1],
    history: ['2026-12-09: registrert']
  },
  {
    topic: 'Intellektuell eiendom',
    stance:
      'Kunnskap bør ikke kunne eies som evig monopol. Offentlig finansiert forskning gir felles resultater, og skapere belønnes med premier og fond framfor lange enerettigheter.',
    status: 'utledet',
    reason:
      'Kunnskap bygger på generasjoners felles arbeid, og tilgang veier tyngre enn monopol.',
    principles: [6, 4, 2],
    conflicts: 'Privat vilje til å investere uten patent.',
    history: ['2026-12-09: registrert']
  },
  {
    topic: 'Rettigheter for kunstig intelligens',
    stance:
      'Nei for dagens systemer. Rettigheter følger evnen til å lide, ikke evnen til å løse oppgaver. Spørsmålet tas opp igjen hvis en modell viser tegn til opplevelse.',
    status: 'utledet',
    reason: 'Juridisk status for AI ville i dag bli et skjold for eierne.',
    principles: [2, 4],
    conflicts: 'Teknologioptimismen i prinsipp 3.',
    history: ['2026-12-09: registrert']
  },
  {
    topic: 'Moralsk status og dyr',
    stance:
      'Moralsk status følger sansing, interesser og sårbarhet, ikke artstilhørighet. Dyr som kan lide, har krav på vern deretter.',
    status: 'utledet',
    reason: 'Artsgrensen er en snarvei, ikke et prinsipp.',
    principles: [2],
    conflicts: 'Matproduksjon, forskning og hvor grensen trekkes i praksis.',
    history: ['2026-12-09: registrert']
  },
  {
    topic: 'Digital suverenitet',
    stance:
      'Du eier dataene dine, identiteten din og enhver digital etterligning av deg. Ingen bruk uten klart formål, tidsgrense og samtykke som kan trekkes.',
    status: 'utledet',
    reason: 'Data om deg er en del av deg.',
    principles: [5, 6],
    conflicts: 'Forskning og tjenester som lever av store datamengder.',
    history: ['2026-12-09: registrert']
  },
  {
    topic: 'Utdanning i et AI-samfunn',
    stance:
      'Grunnferdighetene først, fordi den som ikke kan lese, regne og skrive selv, ikke oppdager når maskinen tar feil. Deretter å forstå, etterprøve og overprøve algoritmer, for alle i grunnskolen.',
    status: 'utledet',
    reason: 'Folk skal kontrollere maskinene, ikke bare bruke dem.',
    principles: [2, 3],
    conflicts: 'Tid i skolen og hva som må ut.',
    history: ['2026-12-09: registrert']
  },
  {
    topic: 'Oppmerksomhetsøkonomi',
    stance:
      'Ja, oppmerksomhet skal vernes. Forbud mot å optimalisere produkter for tid brukt, autoavspilling og endeløse feeder av som standard for barn, og rett til en feed uten personalisering.',
    status: 'utledet',
    reason:
      'Tiden din er din egen, og avhengighetsskapende design er et valg noen tjener på.',
    principles: [5, 8],
    conflicts: 'Selvbestemmelse for voksne og ytringsrom på plattformene.',
    history: ['2026-12-09: registrert']
  },
  {
    topic: 'Genredigering som går i arv',
    stance:
      'Nei til endringer i arvestoffet som går videre til kommende generasjoner, inntil de kan gjøres om eller er godt forstått. Ja til det voksne gjør med egen kropp.',
    status: 'utledet',
    reason:
      'Det som ikke kan reverseres, veier tyngst, og den som skal leve med det, kan ikke samtykke.',
    principles: [1, 5],
    conflicts: 'Muligheten til å fjerne arvelig sykdom.',
    history: ['2026-12-09: registrert']
  }
]

/** Stable key for a topic, used in URLs and in Redis */
export const topicSlug = (topic: string) =>
  topic
    .toLowerCase()
    .replace(/æ/g, 'ae')
    .replace(/ø/g, 'o')
    .replace(/å/g, 'a')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

/** Finds a position by its topic name or slug, forgiving about case */
export function findPosition(topic: string): Position | undefined {
  const slug = topicSlug(topic)
  return positions.find(p => topicSlug(p.topic) === slug)
}

export function positionsForPrompt(): string {
  return positions
    .map(p => `- ${p.topic}: ${p.stance} ${p.reason} [${p.status}]`)
    .join('\n')
}
