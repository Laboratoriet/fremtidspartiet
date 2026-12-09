import { PositionStatus } from './status'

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
  }
]

export function positionsForPrompt(): string {
  return positions
    .map(p => `- ${p.topic}: ${p.stance} ${p.reason} [${p.status}]`)
    .join('\n')
}
