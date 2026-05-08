import { describe, expect, it } from 'vitest'
import { TranslationError, type TranslationProvider } from './types'
import { TranslationService } from './translationService'

class FakeProvider implements TranslationProvider {
  public readonly id = 'mymemory' as const

  public async translate(english: string) {
    if (english === 'fail') {
      throw new TranslationError('network', 'offline')
    }

    return {
      english,
      spanish: `${english}-es`,
      provider: this.id,
    }
  }
}

describe('TranslationService', () => {
  it('collects successes and failures from a batch', async () => {
    const service = new TranslationService(new FakeProvider())
    const result = await service.translateBatch(['hello', 'fail'])

    expect(result.successes.get('hello')).toBe('hello-es')
    expect(result.failures).toHaveLength(1)
    expect(result.failures[0].code).toBe('network')
  })
})
