export const appConfig = {
  cacheTtlMs: 1000 * 60 * 60 * 24 * 30,
  cacheStorageKey: 'flashy.translation-cache.v1',
  translationProvider: 'mymemory' as const,
  myMemoryContactEmail: import.meta.env.VITE_MYMEMORY_CONTACT_EMAIL ?? '',
}
