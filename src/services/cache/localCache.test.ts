import { beforeEach, describe, expect, it, vi } from 'vitest'
import {
  getCachedTranslations,
  setCachedTranslation,
} from './localCache'

describe('local cache', () => {
  const storageKey = 'cache-test'

  beforeEach(() => {
    localStorage.clear()
  })

  it('returns hits when cache entry is fresh', () => {
    setCachedTranslation('hello', 'hola', 'mymemory', storageKey)
    const { hits, misses } = getCachedTranslations(['hello'], storageKey, 1000 * 60)
    expect(hits.get('hello')).toBe('hola')
    expect(misses).toEqual([])
  })

  it('expires stale entries using ttl', () => {
    vi.useFakeTimers()
    const now = new Date('2026-01-01T00:00:00.000Z')
    vi.setSystemTime(now)
    setCachedTranslation('good night', 'buenas noches', 'mymemory', storageKey)
    vi.setSystemTime(new Date(now.getTime() + 1000 * 60 * 61))

    const { hits, misses } = getCachedTranslations(['good night'], storageKey, 1000 * 60)
    expect(hits.size).toBe(0)
    expect(misses).toEqual(['good night'])
    vi.useRealTimers()
  })
})
