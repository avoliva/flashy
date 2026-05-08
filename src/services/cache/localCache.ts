import { normalizeForLookup } from '../../utils/parsePhrases'

type CacheEntry = {
  english: string
  spanish: string
  provider: string
  updatedAt: number
}

type CachePayload = {
  version: number
  entries: Record<string, CacheEntry>
}

const CACHE_VERSION = 1

const emptyPayload = (): CachePayload => ({
  version: CACHE_VERSION,
  entries: {},
})

const loadPayload = (storageKey: string): CachePayload => {
  const raw = localStorage.getItem(storageKey)
  if (!raw) {
    return emptyPayload()
  }

  try {
    const parsed = JSON.parse(raw) as CachePayload
    if (parsed.version !== CACHE_VERSION) {
      return emptyPayload()
    }
    return parsed
  } catch {
    return emptyPayload()
  }
}

const savePayload = (storageKey: string, payload: CachePayload): void => {
  localStorage.setItem(storageKey, JSON.stringify(payload))
}

export type CachedLookupResult = {
  hits: Map<string, string>
  misses: string[]
}

export const getCachedTranslations = (
  phrases: string[],
  storageKey: string,
  ttlMs: number,
): CachedLookupResult => {
  const payload = loadPayload(storageKey)
  const now = Date.now()
  const hits = new Map<string, string>()
  const misses: string[] = []
  let changed = false

  for (const phrase of phrases) {
    const key = normalizeForLookup(phrase)
    const entry = payload.entries[key]
    if (!entry) {
      misses.push(phrase)
      continue
    }

    const isFresh = now - entry.updatedAt <= ttlMs
    if (!isFresh) {
      delete payload.entries[key]
      misses.push(phrase)
      changed = true
      continue
    }

    hits.set(phrase, entry.spanish)
  }

  if (changed) {
    savePayload(storageKey, payload)
  }

  return { hits, misses }
}

export const setCachedTranslation = (
  english: string,
  spanish: string,
  provider: string,
  storageKey: string,
): void => {
  const payload = loadPayload(storageKey)
  const key = normalizeForLookup(english)
  payload.entries[key] = {
    english,
    spanish,
    provider,
    updatedAt: Date.now(),
  }
  savePayload(storageKey, payload)
}

export const clearTranslationCache = (storageKey: string): void => {
  localStorage.removeItem(storageKey)
}
