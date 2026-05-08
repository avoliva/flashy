import { describe, expect, it } from 'vitest'
import { parseCommaSeparatedPhrases } from './parsePhrases'

describe('parseCommaSeparatedPhrases', () => {
  it('deduplicates values and trims whitespace', () => {
    const result = parseCommaSeparatedPhrases(' hello, world ,Hello,  ')
    expect(result.phrases).toEqual(['hello', 'world'])
    expect(result.duplicates).toEqual(['Hello'])
    expect(result.emptyCount).toBe(1)
  })
})
