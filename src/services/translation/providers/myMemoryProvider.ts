import {
  TranslationError,
  type TranslationProvider,
  type TranslationResult,
} from '../types'

type MyMemoryResponse = {
  responseData?: {
    translatedText?: string
  }
  responseStatus?: number
  responseDetails?: string
}

type MyMemoryProviderOptions = {
  contactEmail?: string
}

const ENDPOINT = 'https://api.mymemory.translated.net/get'

const isQuotaError = (details: string): boolean => {
  const normalized = details.toLowerCase()
  return normalized.includes('you used all available free translations')
}

export class MyMemoryProvider implements TranslationProvider {
  public readonly id = 'mymemory' as const
  private readonly contactEmail: string

  public constructor(options?: MyMemoryProviderOptions) {
    this.contactEmail = options?.contactEmail?.trim() ?? ''
  }

  public async translate(english: string): Promise<TranslationResult> {
    const params = new URLSearchParams({
      q: english,
      langpair: 'en|es',
    })

    if (this.contactEmail) {
      params.set('de', this.contactEmail)
    }

    let payload: MyMemoryResponse
    try {
      const response = await fetch(`${ENDPOINT}?${params.toString()}`)
      payload = (await response.json()) as MyMemoryResponse
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Translation request failed'
      throw new TranslationError('network', message)
    }

    const details = payload.responseDetails ?? ''
    if (isQuotaError(details)) {
      throw new TranslationError(
        'quota_exceeded',
        'Daily free translation quota reached. Try again tomorrow.',
      )
    }

    if (payload.responseStatus && payload.responseStatus !== 200) {
      throw new TranslationError(
        'unknown',
        details || 'Translation service returned an error',
      )
    }

    const spanish = payload.responseData?.translatedText?.trim()
    if (!spanish) {
      throw new TranslationError(
        'invalid_response',
        'No translated text was returned by the provider',
      )
    }

    return {
      english,
      spanish,
      provider: this.id,
    }
  }
}
