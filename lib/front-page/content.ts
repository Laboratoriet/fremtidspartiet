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
      'Vi ønsker oss et delesamfunn: utstyrssentraler der du låner verktøy slik du låner bøker på biblioteket, og små utstyrssentraler i borettslag og nabolag. Så slipper du å kjøpe en ny drill for å henge opp den ene hylla.'
    ],
    ask: 'Spør Veiviseren om delesamfunnet',
    prompt:
      'Fremtidspartiet ønsker seg et delesamfunn med utstyrssentraler der man låner verktøy slik man låner bøker på biblioteket, også i borettslag og nabolag. Hvordan kunne det fungert i praksis i Norge? Hva finnes allerede, hva ville det kostet, og hva er de største hindrene?',
    field: 'teal'
  },
  {
    title: 'Sola vil fortsatt skinne når olja blir borte',
    text: [
      'Oljen tar slutt, før eller siden. Det må kommende generasjoner håndtere.',
      'Vi kan gjøre det enklere for dem ved å satse hardt på sol, vind, vann og jordvarme nå, og fase ut olje og gass mens vi fortsatt har råd til å velge tempoet selv.'
    ],
    ask: 'Spør Veiviseren om livet etter olja',
    prompt:
      'Fremtidspartiet mener Norge bør satse hardt på sol, vind, vann og jordvarme nå, og fase ut olje og gass mens vi fortsatt kan velge tempoet selv. Hva skal Norge leve av etter oljen? Vis hvordan en realistisk overgang kan se ut, og hva den krever av oss.',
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

export const openQuestions: string[] = [
  'Kan en stat ha en psykolog?',
  'Hvorfor brukertester vi tannbørster, men ikke lover?',
  'Hva om vi byttet penger med timer, og alle fikk like mye?',
  'Hvem tar ansvar når en algoritme avgjør saken din?',
  'Vi eier staten. Oppfører vi oss som eiere?',
  'Hva skal vi fylle livet med når vi ikke lenger må jobbe?'
]

/** Draft wording (2026-12-08), built from the founder's early notes. Not yet approved. */
export const emptyPromises: string[] = [
  'Forby lobbyisme i politikken.',
  'Statsråder som kan faget sitt.',
  'Borgerlønn.',
  'Høyere skatt for de rikeste og de største selskapene.',
  'Lavere skatt for dem som starter noe nytt.',
  'Forskning foran synsing.',
  'Utdanning tilpasset hver enkelt.',
  'Et støtteapparat som følger opp barn, ikke bare saker.',
  'Lykke som mål, ved siden av vekst.',
  'Vekst gjennom kunnskap, ikke råvarer.'
]
