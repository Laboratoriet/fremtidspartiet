/**
 * Text for the start page below the chat. Every item carries the question
 * that is handed to Veiviseren when the visitor picks it.
 */

export type Idea = {
  title: string
  /** Paragraphs that expand on the title */
  text: string[]
  /** Label on the link that hands the question to Veiviseren */
  ask: string
  question: string
  /** Colour field shown beside the text; the variables live in globals.css */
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
    question: 'Hvem får overskuddet når maskinene gjør jobben?',
    field: 'violet'
  },
  {
    title: 'Trenger vi egentlig én støvsuger hver?',
    text: [
      'Noen ting er det kjekt å eie. Andre bruker man så sjelden at hovedfunksjonen blir å ta opp plass på roterommet.',
      'Vi ønsker oss et delesamfunn: utstyrssentraler der du låner verktøy slik du låner bøker på biblioteket, og små utstyrssentraler i borettslag og nabolag. Så slipper du å kjøpe en ny drill for å henge opp den ene hylla.'
    ],
    ask: 'Spør Veiviseren om delesamfunnet',
    question: 'Hvordan kunne et delesamfunn fungere i Norge?',
    field: 'teal'
  },
  {
    title: 'Sola vil fortsatt skinne når olja blir borte',
    text: [
      'Oljen tar slutt, før eller siden. Det må kommende generasjoner håndtere.',
      'Vi kan gjøre det enklere for dem ved å satse hardt på sol, vind, vann og jordvarme nå, og fase ut olje og gass mens vi fortsatt har råd til å velge tempoet selv.'
    ],
    ask: 'Spør Veiviseren om livet etter olja',
    question: 'Hva skal Norge leve av etter oljen?',
    field: 'dusk'
  },
  {
    title: 'Statsråder som kan faget sitt',
    text: [
      'Forskning foran synsing. Folk med kunnskap lager løsningene, og vi stemmer over dem.',
      'I 2019 kalte vi det et demokratisk teknokrati. Spørsmålet står fortsatt: hvor mye skal ekspertene bestemme, og hvor mye skal vi?'
    ],
    ask: 'Spør Veiviseren om ekspertstyre',
    question: 'Er ekspertstyre forenlig med demokrati?',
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

/** Draft wording (2026-12-08), built from Isak's early notes. Not yet approved by him. */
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
