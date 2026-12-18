import { PositionStatus } from '@/lib/chat/elements'

/**
 * Standpunktregisteret: what Fremtidspartiet has said it means, so Veiviseren
 * answers the same way next week and under another wording.
 *
 * - `vedtatt`: decided by the owner, who writes the philosophy and settles
 *   the positions that matter most. Everything else is left to derivation.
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
    principles: [3, 8],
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
    principles: [3, 5, 8],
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
    principles: [4, 8],
    conflicts: 'Hvem formulerer spørsmålene, og hvem deltar.',
    history: ['2026-12-09: registrert']
  },
  {
    topic: 'Olje og gass',
    stance:
      'Norge avslutter gradvis letingen etter nye fossile ressurser og har som politisk mål å fase ut hoveddelen av olje- og gassproduksjonen innen 2050. Tempoet vurderes løpende ut fra global etterspørsel, klimaeffekt, teknologi og mulighetene for nye arbeidsplasser.',
    status: 'vedtatt',
    reason:
      'Hundre år er for langt til å være en ambisjon, og brå nedstengning har store økonomiske og energipolitiske følger. Norge har kapitalen, kompetansen og infrastrukturen til en planlagt overgang. 2050 er et politisk mål, ikke en beregnet sluttdato.',
    principles: [2, 11, 1],
    conflicts: 'Inntekter, arbeidsplasser og Europas energiforsyning.',
    history: [
      '2026-12-09: registrert',
      '2026-12-09: endret og vedtatt av eier: mål om utfasing innen 2050'
    ]
  },
  {
    topic: 'Fremtidige generasjoner på Stortinget',
    stance:
      'Ja. En fremtidskomité som kan kreve konsekvensvurderinger og bremse, men ikke overstyre flertallet.',
    status: 'foreslått',
    reason: 'De som kommer etter oss, betaler for vedtakene uten å stemme.',
    principles: [2],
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
    stance:
      'Monarkiet beholdes inntil videre. Det kan være en nøytral og samlende stemme i saker som er større enn politikk.',
    status: 'vedtatt',
    reason:
      'Kongen har ingen politisk makt, så prinsippet om arvet makt rammes ikke direkte, og et upolitisk samlingspunkt har en verdi.',
    principles: [4, 8],
    conflicts:
      'Et verv som går i arv, og prinsippet om at kunnskap trumfer tradisjon.',
    history: [
      '2026-12-09: registrert',
      '2026-12-09: endret fra avskaffe til beholde inntil videre, vedtatt av eier (begrunnelsen er utfylt av Claude)'
    ]
  },
  {
    topic: 'EU',
    stance: 'Skeptisk til fullt medlemskap. Norge beholder EØS-avtalen.',
    status: 'vedtatt',
    reason:
      'Beslutninger skal tas nær dem de gjelder, og EØS gir markedsadgang uten full avståelse av myndighet.',
    principles: [7, 6],
    conflicts: 'Gjennom EØS følger Norge regler det ikke er med på å lage.',
    history: [
      '2026-12-09: registrert',
      '2026-12-09: endret fra ja til skeptisk, vedtatt av eier (begrunnelsen er utfylt av Claude)'
    ]
  },
  {
    topic: 'NATO',
    stance:
      'Norge bør være medlem så lenge medlemskapet bidrar til nasjonal sikkerhet og internasjonal stabilitet, og samtidig arbeide for sterkere internasjonale institusjoner og en verden der militære allianser gradvis trengs mindre.',
    status: 'vedtatt',
    reason:
      'Kunnskapsbasert risikovurdering er noe annet enn fryktbasert politikk. Å overse reelle trusler er ikke mer rasjonelt enn å overdrive dem.',
    principles: [10, 8, 2],
    conflicts: 'Avhengighet av stormakter.',
    history: ['2026-12-09: registrert', '2026-12-09: vedtatt av eier']
  },
  {
    topic: 'Abort',
    stance:
      'Selvbestemt abort fram til fosteret har en realistisk mulighet til å overleve utenfor livmoren. Etter det avgjøres saken med medisinske og etiske vurderinger, der den gravides helse og selvbestemmelse veier tungt. Ingen fast ukegrense som ikke kan justeres med medisinsk kunnskap.',
    status: 'vedtatt',
    reason:
      'Kroppslig selvbestemmelse veier svært tungt, og fosterets gradvise utvikling er en reell etisk problemstilling. Grensen bygger på medisin og etikk, ikke religion eller politisk tradisjon.',
    principles: [3, 8],
    conflicts: 'Fosterets moralske status sent i svangerskapet.',
    history: ['2026-12-09: registrert', '2026-12-09: endret og vedtatt av eier']
  },
  {
    topic: 'Aktiv dødshjelp',
    stance:
      'Ja til assistert livsavslutning for samtykkekompetente voksne med vedvarende, uutholdelig lidelse, under streng medisinsk og juridisk kontroll. Ikke nødvendigvis begrenset til dem med kort forventet levetid. Kontrollen skal fange opp press, midlertidige kriser og manglende tilgang til behandling og omsorg.',
    status: 'vedtatt',
    reason:
      'Retten til egen kropp omfatter også slutten av livet. Ingen skal velge døden fordi samfunnet ikke tilbyr et verdig liv.',
    principles: [3, 1],
    conflicts: 'Press på syke og eldre.',
    history: ['2026-12-09: registrert', '2026-12-09: vedtatt av eier']
  },
  {
    topic: 'Internasjonale konflikter',
    stance:
      'Fremtidspartiet tar konkrete standpunkter i internasjonale konflikter ut fra folkeretten, menneskerettighetene, dokumenterte handlinger og følgene for sivile. Det kan støtte sanksjoner, våpenstøtte, diplomati, boikott og internasjonal straffeforfølgelse når det er begrunnet.',
    status: 'vedtatt',
    reason:
      'Upartiskhet om fakta er ikke nøytralitet mellom en angriper og et offer. Alle aktører måles med samme standard, uansett nasjonalitet, religion og allianser.',
    principles: [6, 8, 10],
    conflicts: 'Faren for å ta feil i en uoversiktlig konflikt.',
    history: ['2026-12-09: registrert', '2026-12-09: endret og vedtatt av eier']
  },
  {
    topic: 'Stemmerett for 16-åringer',
    stance:
      'Stemmerettsalderen senkes til 16 år ved alle valg. Fremtidspartiet vil også utforske hvordan barn og fremtidige generasjoner kan få større representasjon i politiske beslutninger.',
    status: 'vedtatt',
    reason:
      'Yngre mennesker lever lengst med følgene av dagens vedtak, og interessene deres fortjener større demokratisk vekt.',
    principles: [2, 6],
    conflicts: 'Modenhet og påvirkning.',
    history: ['2026-12-09: registrert', '2026-12-09: vedtatt av eier']
  },
  {
    topic: 'Flyktninger',
    stance:
      'Norge bidrar aktivt til å beskytte mennesker på flukt. Mottakskapasiteten bygges ut med bedre boligpolitikk, raskere saksbehandling og effektiv integrering, og asylsøkere får arbeide så raskt som praktisk mulig.',
    status: 'vedtatt',
    reason:
      'Det er lite konstruktivt å være prinsipielt for et høyere eller lavere antall uten å se på behov og kapasitet. Dagens kapasitet er ikke en naturgitt grense.',
    principles: [1, 11, 3],
    conflicts: 'Kostnader og press på boliger og tjenester.',
    history: ['2026-12-09: registrert', '2026-12-09: endret og vedtatt av eier']
  },
  {
    topic: 'Stat og kirke',
    stance:
      'Fullt skille mellom stat og religion. Ingen religion eller noe livssyn har særstilling i Grunnloven eller forvaltningen, og religionsfrihet og retten til ikke å være religiøs vernes likt.',
    status: 'vedtatt',
    reason:
      'Tro er et individuelt anliggende. Staten skal ikke avgjøre metafysiske spørsmål eller favorisere én forståelse av virkeligheten.',
    principles: [3, 8],
    conflicts: 'Kulturarv og kirkebygg.',
    history: ['2026-12-09: registrert', '2026-12-09: vedtatt av eier']
  },
  {
    topic: 'Ansiktsgjenkjenning hos politiet',
    stance: 'Nei i offentlige rom.',
    status: 'vedtatt',
    reason: 'Den gjør alle til mistenkte, og frykt begrunner ikke overvåkning.',
    principles: [3, 10],
    conflicts: 'Oppklaring av alvorlig kriminalitet.',
    history: [
      '2026-12-09: registrert',
      '2026-12-09: godkjent av eier uten endring'
    ]
  },
  {
    topic: 'Bompenger',
    stance:
      'Ja som pris på kø og utslipp, nei som evig finansiering av nye veier.',
    status: 'utledet',
    reason: 'Den som kjører i kø, legger kostnader på alle andre.',
    principles: [5, 8],
    conflicts: 'Rammer dem uten alternativ til bil.',
    history: ['2026-12-09: registrert']
  },
  {
    topic: 'Rett til aldri å jobbe',
    stance:
      'Alle har rett til et verdig liv, uavhengig av om de deltar i lønnet arbeid. Borgerlønn eller en tilsvarende universell inntektsgaranti sikrer den friheten. Det er ikke en rett til å få ethvert ønsket forbruk betalt av andre.',
    status: 'vedtatt',
    reason:
      'Et menneskes verdi bestemmes ikke av økonomisk produktivitet. Automatisering bør gjøre arbeid mindre nødvendig, ikke arbeidsledighet til et større problem. Arbeid kan være meningsfullt uten å være et krav for å eksistere.',
    principles: [3, 1, 9],
    conflicts: 'Finansiering, og hvem som gjør arbeidet samfunnet trenger.',
    history: ['2026-12-09: registrert', '2026-12-09: endret og vedtatt av eier']
  },
  {
    topic: 'AI som statsråd',
    stance:
      'Ja, på sikt. Kunstig intelligens bør kunne utøve offentlig beslutningsmyndighet når den oppfyller krav til demokratisk legitimitet, kompetanse, åpenhet, kontroll og ansvarlighet. Start med avgrensede ansvarsområder og kontrollerte forsøk. Systemet skal alltid kunne stanses og overprøves, og det skal finnes en juridisk ansvarlig instans.',
    status: 'vedtatt',
    reason:
      'Det avgjørende er hvor godt makten utøves og kontrolleres, ikke hva slags intelligens som utøver den. Å reservere politiske roller for biologiske mennesker av prinsipp er tradisjon, ikke kunnskap.',
    principles: [8, 6, 9, 11],
    conflicts: 'Demokratisk legitimitet og hvem som står ansvarlig.',
    history: [
      '2026-12-09: registrert',
      '2026-12-09: endret fra nei til ja på sikt, vedtatt av eier'
    ]
  },
  {
    topic: 'Kjernekraft',
    stance:
      'Ja, som en aktiv del av Norges langsiktige energistrategi. Staten investerer i kompetanse, forskning, regulatorisk kapasitet og prosjektutvikling, også før kortsiktig lønnsomhet er på plass. Teknologivalget følger kunnskapsgrunnlaget og er ikke låst til små modulære reaktorer.',
    status: 'vedtatt',
    reason:
      'Å avvise en energiteknologi prinsipielt er uforenlig med teknologisk åpenhet. Kjernekraft møter samme krav til kostnad, sikkerhet, avfall og miljø som andre energikilder.',
    principles: [9, 2, 8],
    conflicts: 'Kostnader, byggetid og avfall.',
    history: [
      '2026-12-09: registrert',
      '2026-12-09: vedtatt av eier, ikke låst til små reaktorer'
    ]
  },
  {
    topic: 'Å eie natur',
    stance:
      'Ingen har absolutt eiendomsrett til naturressurser som fantes før menneskelig aktivitet. Privat eierskap til grunn, skog og naturområder kan finnes, men med et tydelig forvalteransvar. Verdier skapt av arbeid og investeringer kan eies privat; verdier som kommer av knapphet, naturressurser eller fellesskapets investeringer, skal i større grad tilfalle fellesskapet.',
    status: 'vedtatt',
    reason:
      'Det er forskjell på å eie et hus man har bygget, og å eie verdien av en strandlinje som har ligget der i tusenvis av år. Det åpner for grunnrenteskatt, tomteverdiskatt, sterk allemannsrett og naturvern.',
    principles: [5, 2],
    conflicts: 'Privat eiendomsrett.',
    history: ['2026-12-09: registrert', '2026-12-09: endret og vedtatt av eier']
  },
  {
    topic: 'Økonomisk vekst',
    stance:
      'Økonomisk vekst er ikke et selvstendig politisk mål. Fremgang måles i livskvalitet, helse, frihet, tilgjengelig tid, kunnskap, miljø og samfunnets robusthet. Vekst er ønskelig når den bidrar til dette.',
    status: 'vedtatt',
    reason:
      'BNP måler økonomisk aktivitet, ikke samfunnets tilstand. Et samfunn som får høyere livskvalitet med færre ressurser, har gjort fremskritt også uten vekst.',
    principles: [1, 2],
    conflicts: 'Velferd som i dag finansieres av vekst.',
    history: ['2026-12-09: registrert', '2026-12-09: vedtatt av eier']
  },
  {
    topic: 'Kognitiv og biologisk selvbestemmelse',
    stance: 'Ja, for samtykkekompetente voksne.',
    status: 'utledet',
    reason: 'Kropp og sinn er dine egne.',
    principles: [3],
    conflicts: 'Vern av barn og dem som ikke kan samtykke.',
    history: ['2026-12-09: registrert']
  },
  {
    topic: 'Demokrati mot vitenskapelig konsensus',
    stance: 'Nei. Flertallet bestemmer hva vi vil, ikke hva som er sant.',
    status: 'utledet',
    reason: 'Fakta avgjøres av forskning, mål av borgerne.',
    principles: [8],
    conflicts: 'Folkestyrets siste ord.',
    history: ['2026-12-09: registrert']
  },
  {
    topic: 'Fellesskapets andel av AI-verdiskapingen',
    stance:
      'Fellesskapet skal ha en betydelig andel av verdiskapingen fra automatisering og kunstig intelligens, gjennom offentlige investeringer, et nasjonalt teknologifond, eierskap, skatt på ekstraordinær kapitalavkastning og offentlig digital infrastruktur. Ikke krav om statlig eierskap i alle AI-selskaper.',
    status: 'vedtatt',
    reason:
      'Verdien i moderne AI bygger på generasjoner med menneskelig kunnskap, offentlig forskning og kollektivt produsert informasjon. Produktivitetsgevinsten skal ikke tilfalle et lite antall kapitaleiere alene.',
    principles: [5, 6, 1],
    conflicts: 'Investeringsvilje og staten som eier.',
    history: ['2026-12-09: registrert', '2026-12-09: endret og vedtatt av eier']
  },
  {
    topic: 'Liv uten digital identitet',
    stance: 'Ja. Det skal alltid finnes en fullverdig analog vei.',
    status: 'vedtatt',
    reason: 'Du eier dataene dine, og sporbarhet blir overvåkning.',
    principles: [3, 10],
    conflicts: 'Spenningen mot digitalt direkte demokrati med BankID.',
    history: [
      '2026-12-09: registrert',
      '2026-12-09: godkjent av eier uten endring'
    ]
  },
  {
    topic: 'Livsforlengelse',
    stance: 'Ja, når helsen følger med og tilgangen deles.',
    status: 'utledet',
    reason: 'Medisin som fjerner forfall, er teknologi brukt riktig.',
    principles: [1, 9],
    conflicts: 'Ulik tilgang og en eldre befolkning.',
    history: ['2026-12-09: registrert']
  },
  {
    topic: 'Suverenitet',
    stance:
      'Ja til å avgi myndighet sak for sak der problemet krysser grenser, med innsyn og mulighet til å si opp.',
    status: 'utledet',
    reason: 'Klima, smitte, skatteflukt og AI kan ikke løses nasjonalt.',
    principles: [2, 7, 8],
    conflicts: 'Avstand mellom borger og beslutning.',
    history: [
      '2026-12-09: registrert',
      '2026-12-18: henvisningene rettet (prinsippene er nummerert på nytt, prinsipp 7 lagt til), standpunktet er uendret'
    ]
  },
  {
    topic: 'Sivil ulydighet',
    stance:
      'Legitimt når loven gir skade som ikke kan gjøres om, og ingen åpen vei til endring finnes. Åpent, og med vilje til å ta straffen.',
    status: 'vedtatt',
    reason: 'Det som ikke kan reverseres, veier tyngst.',
    principles: [2, 3],
    conflicts: 'Respekten for flertallsvedtak.',
    history: [
      '2026-12-09: registrert',
      '2026-12-09: godkjent av eier uten endring'
    ]
  },
  {
    topic: 'Menneskerettigheter som mangler',
    stance:
      'Retten til digital integritet og til forklaring og menneskelig overprøving av automatiske vedtak. Deretter fremtidige generasjoners rett til levelig klima.',
    status: 'utledet',
    reason: 'Vernet fra 1948 er skrevet mot staten, ikke mot modeller.',
    principles: [2, 3],
    history: ['2026-12-09: registrert']
  },
  {
    topic: 'Intellektuell eiendom',
    stance:
      'Kunnskap bør ikke kunne eies som evig monopol. Offentlig finansiert forskning gir felles resultater, og skapere belønnes med premier og fond framfor lange enerettigheter.',
    status: 'utledet',
    reason:
      'Kunnskap bygger på generasjoners felles arbeid, og tilgang veier tyngre enn monopol.',
    principles: [5, 8],
    conflicts: 'Privat vilje til å investere uten patent.',
    history: [
      '2026-12-09: registrert',
      '2026-12-18: henvisningene rettet (prinsippene er nummerert på nytt), standpunktet er uendret'
    ]
  },
  {
    topic: 'Rettigheter for kunstig intelligens',
    stance:
      'Nei for dagens systemer. Rettigheter følger evnen til å lide, ikke evnen til å løse oppgaver. Spørsmålet tas opp igjen hvis en modell viser tegn til opplevelse.',
    status: 'utledet',
    reason: 'Juridisk status for AI ville i dag bli et skjold for eierne.',
    principles: [6, 8],
    conflicts: 'Teknologioptimismen i prinsipp 9.',
    history: [
      '2026-12-09: registrert',
      '2026-12-11: henvisningen rettet fra prinsipp 3 til 9 (prinsippene er nummerert på nytt), standpunktet er uendret',
      '2026-12-18: henvisningene rettet (prinsippene er nummerert på nytt), standpunktet er uendret'
    ]
  },
  {
    topic: 'Moralsk status og dyr',
    stance:
      'Moralsk status følger sansing, interesser og sårbarhet, ikke artstilhørighet. Dyr som kan lide, har krav på vern deretter.',
    status: 'utledet',
    reason: 'Artsgrensen er en snarvei, ikke et prinsipp.',
    principles: [8],
    conflicts: 'Matproduksjon, forskning og hvor grensen trekkes i praksis.',
    history: ['2026-12-09: registrert']
  },
  {
    topic: 'Digital suverenitet',
    stance:
      'Du eier dataene dine, identiteten din og enhver digital etterligning av deg. Ingen bruk uten klart formål, tidsgrense og samtykke som kan trekkes.',
    status: 'utledet',
    reason: 'Data om deg er en del av deg.',
    principles: [3, 5],
    conflicts: 'Forskning og tjenester som lever av store datamengder.',
    history: ['2026-12-09: registrert']
  },
  {
    topic: 'Utdanning i et AI-samfunn',
    stance:
      'Grunnferdighetene først, fordi den som ikke kan lese, regne og skrive selv, ikke oppdager når maskinen tar feil. Deretter å forstå, etterprøve og overprøve algoritmer, for alle i grunnskolen.',
    status: 'utledet',
    reason: 'Folk skal kontrollere maskinene, ikke bare bruke dem.',
    principles: [8, 9],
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
    principles: [1, 3],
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
    principles: [2, 3],
    conflicts: 'Muligheten til å fjerne arvelig sykdom.',
    history: ['2026-12-09: registrert']
  },
  {
    topic: 'Ukraina',
    stance:
      'Norge støtter Ukrainas rett til selvforsvar og suverenitet med militær, økonomisk og humanitær støtte. Fremtidspartiet støtter diplomatiske løsninger, men ikke en fred der militær aggresjon belønnes med territorium.',
    status: 'vedtatt',
    reason:
      'En regelbasert verden kan ikke godta at stater utvider territoriet sitt med militær makt. Militær støtte kan være nødvendig for å verne prinsippene som på sikt skal gjøre militær makt mindre nødvendig.',
    principles: [6, 2, 10],
    conflicts: 'Faren for opptrapping.',
    history: ['2026-12-09: skrevet av eier']
  },
  {
    topic: 'Privat og offentlig i helse og skole',
    stance:
      'Pragmatisk. Universell tilgang, kvalitet og samfunnsøkonomisk effektivitet er viktigere enn hvem som leverer tjenesten. Private kan bidra med innovasjon og alternativer, men økonomisk status skal ikke avgjøre tilgangen til grunnleggende helse- og utdanningstjenester.',
    status: 'vedtatt',
    reason:
      'Offentlig eierskap garanterer ikke kvalitet, og privat eierskap garanterer ikke effektivitet. Begge er organisatoriske virkemidler, ikke ideologiske mål.',
    principles: [8, 11, 1],
    conflicts: 'Todeling når de som kan betale, går foran.',
    history: ['2026-12-09: skrevet av eier']
  },
  {
    topic: 'Skolen',
    stance:
      'Den standardiserte skolemodellen erstattes gradvis av individuelt tilpasset læring. Karakterer viker for dokumentert kompetanse, mestring og kvalitativ tilbakemelding, obligatoriske lekser er ikke standard, alternative skoler og pedagogiske modeller oppmuntres, og alle elever har tilgang til AI-baserte læringsassistenter. Skolen er fortsatt en viktig sosial og fysisk arena.',
    status: 'vedtatt',
    reason:
      'Skolen er organisert rundt historiske begrensninger i hvordan undervisning kan gjennomføres. Teknologi gjør det mulig å tilpasse progresjon, nivå og form til den enkelte.',
    principles: [9, 8, 11],
    conflicts: 'Sammenlignbarhet ved opptak, og forskjeller mellom elever.',
    history: ['2026-12-09: skrevet av eier']
  },
  {
    topic: 'Bolig og tomteverdi',
    stance:
      'Boligbeskatningen flyttes gradvis fra bygninger og forbedringer til verdien av tomten. Det blir mindre lønnsomt å la boliger og byggegrunn stå ubrukt der etterspørselen er stor, og enklere å bygge, etablere alternative boformer og utvikle byene. Sekundærboliger forbys ikke, men skattesystemet gir ingen kunstige fordeler til boligspekulasjon.',
    status: 'vedtatt',
    reason:
      'Mye av verdiøkningen på eiendom kommer av knapphet, befolkningsvekst, kollektivtransport og offentlige investeringer, ikke av eierens egen verdiskaping.',
    principles: [5, 1],
    conflicts: 'Boligeiere med lav inntekt og høy tomteverdi.',
    history: ['2026-12-09: skrevet av eier']
  },
  {
    topic: 'Vindkraft på land',
    stance:
      'Ja der samlet energiutbytte, naturpåvirkning og samfunnsnytte forsvarer inngrepet. Lokalsamfunn får en reell andel av verdiskapingen, og urfolks rettigheter og naturens langsiktige verdi respekteres. Vindkraft vurderes sammen med kjernekraft, sol, vann, lagring og andre teknologier.',
    status: 'vedtatt',
    reason:
      'Ingen energikilde er uten konsekvenser. Politikken optimaliserer energisystemet som helhet, ikke en ideologisk tilhørighet til én teknologi.',
    principles: [9, 7, 2],
    conflicts: 'Naturinngrep og lokal motstand.',
    history: ['2026-12-09: skrevet av eier']
  },
  {
    topic: 'Oljefondet',
    stance:
      'Oljefondet forblir et langsiktig fond for kommende generasjoner. Norge utforsker samtidig hvordan deler av nasjonalformuen kan bygge ny, varig verdiskaping i forskning, teknologi, energi og samfunnsinfrastruktur, organisert adskilt fra ordinær offentlig drift og med strenge krav til langsiktighet, uavhengighet og evaluering.',
    status: 'vedtatt',
    reason:
      'Fremtidige generasjoner arver ikke bare penger, men også infrastruktur, kunnskap, institusjoner og miljø. Å la være å investere i fremtiden kan være like uansvarlig som å bruke opp kapitalen.',
    principles: [2, 11],
    conflicts: 'Handlingsregelen og faren for politisk styrte investeringer.',
    history: ['2026-12-09: skrevet av eier']
  },
  {
    topic: 'Kjønn og juridisk kjønn',
    stance:
      'Den enkelte har rett til å definere sin egen kjønnsidentitet. Staten registrerer kjønn bare når det finnes et konkret og legitimt behov. På sikt undersøkes det om juridisk kjønn kan fjernes som generell administrativ kategori. Biologiske og medisinske opplysninger brukes der de er relevante, uten å definere juridisk eller sosial identitet.',
    status: 'vedtatt',
    reason:
      'Selvbestemmelse og kunnskapsbasert praksis er ikke motsetninger. Staten trenger ikke kategorisere mennesker mer enn konkrete samfunnsfunksjoner krever.',
    principles: [3, 8],
    conflicts: 'Statistikk, idrett og kjønnsdelte tilbud.',
    history: ['2026-12-09: skrevet av eier']
  },
  {
    topic: 'Distrikt, landbruk og rovdyr',
    stance:
      'Bosettingsmønstre, arbeidsplasser og produksjonsformer opprettholdes ikke bare fordi de er tradisjonelle. Distriktspolitikken sikrer livskvalitet, digital infrastruktur, mobilitet og grunnleggende tjenester også utenfor byene. Landbruket prioriterer matsikkerhet, dyrevelferd, bærekraft og teknologi, og nye proteinkilder og produksjonsmetoder utforskes aktivt. Rovdyr forvaltes på økologisk kunnskap.',
    status: 'vedtatt',
    reason:
      'Målet er levende lokalsamfunn og et robust matsystem, ikke å bevare dagens landbruksmodell, kommunestruktur eller næringssammensetning for alltid.',
    principles: [8, 1, 10],
    conflicts: 'Tradisjon, kulturlandskap og beredskap.',
    history: ['2026-12-09: skrevet av eier']
  },
  {
    topic: 'Forsvar og verneplikt',
    stance:
      'Forsvarsbudsjettet settes ut fra faktiske sikkerhetsbehov, ikke en vilkårlig prosent av BNP. Satsingen går til teknologisk kompetanse, cybersikkerhet, vern av kritisk infrastruktur, energisikkerhet, matberedskap og moderne forsvarsteknologi. Militær verneplikt utvikles gradvis til en bredere samfunnsberedskapsordning med mer frivillighet; tvang krever særskilt begrunnelse.',
    status: 'vedtatt',
    reason:
      'Fremtidens trusler ligner ikke nødvendigvis fortidens. Et land kan ha et stort militærbudsjett og likevel være sårbart for digitale angrep, pandemier, forsyningssvikt og teknologisk avhengighet.',
    principles: [10, 8, 3],
    conflicts: 'NATOs prosentmål og behovet for mannskap.',
    history: ['2026-12-09: skrevet av eier']
  },
  {
    topic: 'Datasentre og strøm',
    stance:
      'Ja til datasentre, men ikke på fellesskapets regning. De betaler for nett og ny kraft, kobles til etter en nasjonal plan, kobles fra først når strømmen er knapp, og gir spillvarme og en lokal andel tilbake. Ingen generell stans. Husholdninger og kritiske tjenester går foran når strømmen er knapp.',
    status: 'utledet',
    reason:
      'Kraft og nettkapasitet er knappe fellesgoder. Den som tar mye av dem, bærer kostnaden og gir noe tilbake. Frykt for KI er ikke et argument mot teknologien, men knapp strøm er et reelt hensyn.',
    principles: [9, 5, 7, 2, 10],
    conflicts:
      'Strømpris for husholdninger, klimamål og at det meste av verdiskapingen går til utenlandske eiere. Mot ønsket om KI-kompetanse og investeringer i landet.',
    history: [
      '2026-12-11: foreslått som utledet etter målingen om nye datasentre (Norfakta for Klassekampen, 9. desember) og Stortingets datasenterforlik'
    ]
  },
  {
    topic: 'Vernede vassdrag',
    stance:
      'Nei til en generell åpning av vernede vassdrag. Hvert vassdrag kan vurderes på nytt med dagens kunnskap, men et inngrep som ikke kan gjøres om, krever en stor og dokumentert gevinst.',
    status: 'utledet',
    reason:
      'Det som ikke kan reverseres, veier tyngst, og bevisbyrden ligger hos den som vil bygge. Et gammelt vern er likevel ikke hellig fordi det er gammelt: kunnskap trumfer tradisjon også her.',
    principles: [2, 8, 9, 5],
    conflicts:
      'Behovet for ny kraft, teknologisk åpenhet og lokalsamfunn som vil ha utbygging.',
    history: [
      '2026-12-11: foreslått som utledet etter forslaget om å åpne vernede vassdrag for vannkraft'
    ]
  },
  {
    topic: 'Aldersgrense for sosiale medier',
    stance:
      'Regulér designet før brukerne. Avhengighetsskapende design forbys for alle plattformer barn bruker. En aldersgrense kan prøves som tidsbegrenset forsøk, men bare hvis verifiseringen kun sier «over eller under», en analog vei finnes, og en fast evaluering kan avvikle den.',
    status: 'utledet',
    reason:
      'Barn har krav på vern, men en grense legger ansvaret på barna og familiene i stedet for på dem som bygde produktet. Erfaringen så langt gir lite grunnlag for å vite at en grense virker (Australia, innført desember 2025, omtales som lite vellykket), og et samfunn som kan lære, prøver tiltak det også kan fjerne.',
    principles: [1, 6, 8, 10, 11],
    conflicts:
      'Barns vern mot barns eget rom på nett, det vedtatte kravet om en analog vei, og at 13–15-åringer stenges ute fra plattformer der den offentlige samtalen finnes.',
    history: [
      '2026-12-18: foreslått som utledet etter regjeringens lovforslag om 16 år (omtalt 17. desember)'
    ]
  },
  {
    topic: 'KI-kompetanse og tillit',
    stance:
      'Målet er velbegrunnet tillit, ikke mer tillit. Voksne får tilgang til og opplæring i KI uavhengig av utdanning og inntekt, og systemene kan etterprøves av andre enn eierne. Uro for manipulasjon og maktkonsentrasjon er et argument for innsyn og kontroll, ikke for å bremse teknologien.',
    status: 'utledet',
    reason:
      'Teknologi som bare noen få mestrer eller kan kontrollere, flytter makt til dem. Lav tillit uten innsikt er frykt, og frykt er en dårlig rådgiver. Lav tillit fordi man ikke kan sjekke, er en opplysning vi bør ta på alvor.',
    principles: [6, 8, 9, 10, 11],
    conflicts:
      'Hvem som betaler for opplæring og tilgang, og hvor mye staten skal styre hva folk lærer om KI.',
    history: [
      '2026-12-18: foreslått som utledet etter undersøkelsen fra Institutt for samfunnsforskning om KI-bruk og tillit (25. juni 2026). Utfyller «Utdanning i et AI-samfunn», som gjelder grunnskolen'
    ]
  },
  {
    topic: 'Legemiddelberedskap',
    stance:
      'Beredskap ut fra risiko, ikke selvforsyning for alt. Ja til lagre av de legemidlene som mangler verst, til felles innkjøp og lagring med andre land, og til egen produksjon der den faktisk gjør forsyningen tryggere. Nei til å bygge alt hjemme av frykt for å bli avhengig.',
    status: 'utledet',
    reason:
      'Å være nesten helt avhengig av import er makt andre har over oss, og makt skal kunne utfordres. Full selvforsyning ville likevel være et svar på frykt, ikke på kunnskap om hva som faktisk mangler. En åpen risikovurdering som revideres hvert år, lar oss rette feil.',
    principles: [6, 8, 10, 11],
    conflicts:
      'Kostnad og lagerhold mot sikkerhet, og at beredskap lett brukes til å støtte nasjonal industri.',
    history: [
      '2026-12-18: foreslått som utledet etter Stortingets vedtak 28. mai 2026 om en oppdatert plan for legemiddelberedskap, og etter spørsmål fra besøkende'
    ]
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
