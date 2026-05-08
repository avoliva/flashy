import { TranslationError, type TranslationErrorCode, type TranslationProvider } from './types'

export type TranslationFailure = {
  english: string
  code: TranslationErrorCode
  message: string
}

export type BatchTranslationResult = {
  successes: Map<string, string>
  failures: TranslationFailure[]
}

export class TranslationService {
  private readonly provider: TranslationProvider

  public constructor(provider: TranslationProvider) {
    this.provider = provider
  }

  public async translateBatch(phrases: string[]): Promise<BatchTranslationResult> {
    const successes = new Map<string, string>()
    const failures: TranslationFailure[] = []

    await Promise.all(
      phrases.map(async (english) => {
        try {
          const result = await this.provider.translate(english)
          successes.set(english, result.spanish)
        } catch (error) {
          if (error instanceof TranslationError) {
            failures.push({
              english,
              code: error.code,
              message: error.message,
            })
            return
          }

          failures.push({
            english,
            code: 'unknown',
            message: 'Unexpected translation error',
          })
        }
      }),
    )

    return { successes, failures }
  }
}

export const getFailureMessage = (code: TranslationErrorCode): string => {
  switch (code) {
    case 'quota_exceeded':
      return 'Daily translation quota reached. Try again tomorrow or reduce lookups.'
    case 'network':
      return 'Network issue while translating. Check connection and retry.'
    case 'invalid_response':
      return 'Translation provider returned an invalid response.'
    case 'unknown':
      return 'Translation service error. Please try again.'
    default: {
      const exhaustiveCheck: never = code
      return exhaustiveCheck
    }
  }
}
