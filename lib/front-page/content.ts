/**
 * Text for the start page below the chat. Picking an item starts a chat with
 * Veiviseren: ideas send a prompt with some context, questions send themselves.
 */

export type Idea = {
  title: string
  /** Paragraphs that expand on the title */
  text: string[]
  /** Label on the button that starts the chat */
  ask: string
  /** First message of that chat: the context in a sentence or two, then what we want to know */
  prompt: string
  /** Colour field shown beside the text: the silk image public/images/felt-<field>.webp, over the gradient variable in globals.css */
  field: 'violet' | 'teal' | 'dusk' | 'blue'
}

export const ideas: Idea[] = [
  {
    title: 'Maskinene kom. Hvem får overskuddet?',
    text: [
      'I 2019 spurte vi hva som skjer når maskinene tar jobbene. Den gangen var det et tankeeksperiment. Nå skriver, tegner og programmerer de.',
      'Spørsmålene er de samme. Skal vi finne på jobber? Skal maskineierne sitte igjen med all profitten? Eller skal overskuddet deles, for eksempel som borgerlønn?'
    ],
    ask: 'Spør Veiviseren om borgerlønn',
    prompt:
      'Fremtidspartiet spurte allerede i 2019 hva som skjer når maskinene tar jobbene. Nå skriver, tegner og programmerer de. Hvem bør få overskuddet når maskinene gjør jobben? Gå gjennom alternativene (finne på nye jobber, la eierne beholde profitten, eller dele den ut som borgerlønn) og si hva som taler for og mot hvert av dem i Norge.',
    field: 'violet'
  },
  {
    title: 'Trenger vi egentlig én støvsuger hver?',
    text: [
      'Noen ting er det kjekt å eie. Andre bruker man så sjelden at hovedfunksjonen blir å ta opp plass på roterommet.',
      'Vi ønsker oss et delesamfunn: utstyrssentraler der du låner verktøy slik du låner bøker på biblioteket, og mindre utgaver i borettslag og nabolag. Så slipper du å kjøpe en ny drill for å henge opp den ene hylla.'
    ],
    ask: 'Spør Veiviseren om delesamfunnet',
    prompt:
      'Fremtidspartiet ønsker seg et delesamfunn med utstyrssentraler der man låner verktøy slik man låner bøker på biblioteket, også i borettslag og nabolag. Hvordan kunne det fungert i praksis i Norge? Hva finnes allerede, hva ville det kostet, og hva er de største hindrene?',
    field: 'teal'
  },
  {
    title: 'Sola vil fortsatt skinne når olja blir borte',
    text: [
      'Olja tar slutt, før eller siden. Det blir problemet til dem som kommer etter oss.',
      'Vi kan gjøre det enklere for dem ved å satse hardt på sol, vind, vann og jordvarme nå, og fase ut olje og gass mens vi fortsatt har råd til å velge tempoet selv.'
    ],
    ask: 'Spør Veiviseren om livet etter olja',
    prompt:
      'Fremtidspartiet mener Norge bør satse hardt på sol, vind, vann og jordvarme nå, og fase ut olje og gass mens vi fortsatt kan velge tempoet selv. Hva skal Norge leve av etter olja? Vis hvordan en realistisk overgang kan se ut, og hva den krever av oss.',
    field: 'dusk'
  },
  {
    title: 'Statsråder som kan faget sitt',
    text: [
      'Forskning foran synsing. Folk med kunnskap lager løsningene, og vi stemmer over dem.',
      'I 2019 kalte vi det et demokratisk teknokrati. Spørsmålet står fortsatt: hvor mye skal ekspertene bestemme, og hvor mye skal vi?'
    ],
    ask: 'Spør Veiviseren om ekspertstyre',
    prompt:
      'Fremtidspartiet kalte det i 2019 et demokratisk teknokrati: folk med fagkunnskap utvikler løsningene, og borgerne stemmer over dem. Er det forenlig med demokrati? Hva er de beste argumentene for og mot, og hvor har noe lignende vært prøvd?',
    field: 'blue'
  }
]

/**
 * The pool for «Spørsmål vi ikke blir ferdige med». The start page shows a
 * new handful on every load (`pickSome` in app/page.tsx), so add freely.
 * Keep them short, concrete and answerable from more than one side.
 */
export const openQuestions: string[] = [
  'Kan en stat ha en psykolog?',
  'Hvorfor brukertester vi tannbørster, men ikke lover?',
  'Hva om vi byttet ut penger med timer, og alle fikk like mange?',
  'Hvem tar ansvar når en algoritme avgjør saken din?',
  'Vi eier staten. Oppfører vi oss som eiere?',
  'Hva skal vi fylle livet med når vi ikke lenger må jobbe?',
  'Er dette et ekte parti?',
  'Hvorfor har vi valg hvert fjerde år når vi har meninger hver dag?',
  'Hva om lover hadde utløpsdato?',
  'Hvem eier overskuddet når maskinene gjør jobben?',
  'Bør cannabis selges på et statlig utsalg?',
  'Hva om vi målte lykke like nøye som BNP?',
  'Hvem snakker for dem som ikke er født ennå?',
  'Hva om du fikk velge hva skattepengene dine gikk til?',
  'Kan lobbyisme forbys?',
  'Hva ville du gjort med én dag mindre jobb i uka?',
  'Hvorfor er det lettere å bestille pizza enn å si meningen sin til kommunen?',
  'Bør 16-åringer få stemme?',
  'Hva om stortingsrepresentanter ble trukket ut, som meddommere?',
  'Hva bør skolen slutte å lære bort?',
  'Kan et land ha for mye penger?',
  'Bør en statsråd kunne faget sitt?',
  'Er vi reddere for terror enn vi har grunn til?',
  'Hva om alle måtte lese loven før den ble vedtatt?'
]

/** A random handful, in random order */
export function pickSome<T>(items: T[], count: number): T[] {
  const pool = [...items]
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[pool[i], pool[j]] = [pool[j], pool[i]]
  }
  return pool.slice(0, count)
}

/**
 * «Hvis vi stilte til valg»: ten issues voters rank highest, each with what
 * the project would promise. A draft from 2026-12-09; the list is also in
 * lib/prompts/veiviseren.ts, so change both.
 */
export const promises: string[] = [
  'Skatt: mer på formue og arv, mindre på arbeid.',
  'Helse: psykolog like lett å få time hos som fastlege.',
  'Forsvar: beredskap som også gjelder strøm, mat og nett.',
  'Klima: ingen nye oljefelt, og en plan for dem som jobber på de gamle.',
  'Økonomi: borgerlønn som gulv under alle.',
  'Innvandring: rett til å jobbe fra første måned.',
  'Kriminalitet: ungdomsarbeidere før fengselsceller.',
  'Skole: undervisning som tilpasser seg eleven.',
  'Eldreomsorg: teknologi som gir pleierne mer tid til folk.',
  'Bolig: hjem å bo i, ikke å spekulere i.'
]
