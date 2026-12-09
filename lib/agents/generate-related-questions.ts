import { relatedSchema } from '@/lib/schema/related'
import { CoreMessage, generateObject } from 'ai'
import { getModel } from '../utils/registry'

const RELATED_QUESTIONS_MODEL = 'openai:gpt-4.1-mini'

const RELATED_QUESTIONS_PROMPT = `Du foreslår tre oppfølgingsspørsmål til en samtale med Veiviseren, AI-samtalepartneren til Fremtidspartiet – et spekulativt prosjekt om politikk, teknologi og fremtid (ikke et registrert parti, og ikke Fremskrittspartiet).

Regler:
- Skriv spørsmålene på samme språk som brukeren (norsk bokmål som standard).
- Korte, naturlige spørsmål slik en nysgjerrig bruker ville stilt dem – maks 12 ord hver.
- Bygg videre på det siste svaret: ett som går dypere, ett som tar et annet perspektiv, og, bare når det passer, ett som knytter temaet til en av Fremtidspartiets ideer (direkte demokrati, borgerlønn, delesamfunn, livet etter olja, ekspertstyre, utdanning, ruspolitikk). Ikke dra inn den samme ideen hver gang.
- Aldri spørsmål om hvem som står bak, medlemskap, kontakt eller hva man bør stemme: Veiviseren kan ikke svare på dem.
- Nevn aldri Fremskrittspartiet, FrP eller andre politiske partier med mindre brukeren selv har tatt dem opp.
- Ingen nummerering, ingen forklaringer – bare de tre spørsmålene.`

export async function generateRelatedQuestions(messages: CoreMessage[]) {
  // End with a user turn: current Claude models reject a conversation that
  // ends with an assistant message (treated as prefill), and the request is
  // clearer for every provider this way.
  const lastMessages: CoreMessage[] = [
    ...messages.map(message => ({ ...message })),
    {
      role: 'user',
      content: 'Foreslå tre oppfølgingsspørsmål til svaret ditt over.'
    }
  ]

  // A small fixed model: this is a short structured job, and the newest
  // Claude models reject the forced tool call generateObject relies on.
  const result = await generateObject({
    model: getModel(RELATED_QUESTIONS_MODEL),
    system: RELATED_QUESTIONS_PROMPT,
    messages: lastMessages,
    schema: relatedSchema
  })

  return result
}
