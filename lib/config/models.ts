import { Model } from '@/lib/types/models'
import publicModelsData from '@/public/config/models.json'
import defaultModelsData from './default-models.json'

const defaultModels = defaultModelsData as { models: Model[] }
const publicModels = publicModelsData as { models: Model[] }

export function validateModel(model: any): model is Model {
  return (
    typeof model.id === 'string' &&
    typeof model.name === 'string' &&
    (model.description === undefined || typeof model.description === 'string') &&
    (model.icon === undefined || typeof model.icon === 'string') &&
    typeof model.provider === 'string' &&
    typeof model.providerId === 'string' &&
    typeof model.enabled === 'boolean' &&
    (model.toolCallType === 'native' || model.toolCallType === 'manual') &&
    (model.toolCallModel === undefined ||
      typeof model.toolCallModel === 'string') &&
    (model.mode === undefined ||
      ['kort', 'reflektert', 'analytisk'].includes(model.mode))
  )
}

// The three user-facing modes. Read straight from the file that is also served
// at /config/models.json, so the server never has to make a request to itself.
export async function getModels(): Promise<Model[]> {
  for (const source of [publicModels, defaultModels]) {
    if (Array.isArray(source.models) && source.models.every(validateModel)) {
      return source.models
    }
  }
  console.warn('No valid model list found, returning empty array')
  return []
}
