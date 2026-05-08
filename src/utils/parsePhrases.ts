export type ParseResult = {
  phrases: string[]
  duplicates: string[]
  emptyCount: number
}

const normalizePhrase = (value: string): string => value.trim().toLowerCase()

export const parseCommaSeparatedPhrases = (input: string): ParseResult => {
  const chunks = input.split(',')
  const phrases: string[] = []
  const duplicates: string[] = []
  const seen = new Set<string>()
  let emptyCount = 0

  for (const chunk of chunks) {
    const phrase = chunk.trim()
    if (!phrase) {
      emptyCount += 1
      continue
    }

    const normalized = normalizePhrase(phrase)
    if (seen.has(normalized)) {
      duplicates.push(phrase)
      continue
    }

    seen.add(normalized)
    phrases.push(phrase)
  }

  return { phrases, duplicates, emptyCount }
}

export const normalizeForLookup = (value: string): string => normalizePhrase(value)
