export type TranslationProviderId = 'mymemory'

export type TranslationResult = {
  english: string
  spanish: string
  provider: TranslationProviderId
}

export type TranslationErrorCode =
  | 'network'
  | 'quota_exceeded'
  | 'invalid_response'
  | 'unknown'

export class TranslationError extends Error {
  public readonly code: TranslationErrorCode

  public constructor(code: TranslationErrorCode, message: string) {
    super(message)
    this.name = 'TranslationError'
    this.code = code
  }
}

export interface TranslationProvider {
  readonly id: TranslationProviderId
  translate(english: string): Promise<TranslationResult>
}
