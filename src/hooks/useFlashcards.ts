import { useMemo, useState } from 'react'
import { appConfig } from '../config/appConfig'
import {
  clearTranslationCache,
  getCachedTranslations,
  setCachedTranslation,
} from '../services/cache/localCache'
import { MyMemoryProvider } from '../services/translation/providers/myMemoryProvider'
import {
  getFailureMessage,
  TranslationService,
} from '../services/translation/translationService'
import type { Flashcard } from '../types/flashcard'
import { parseCommaSeparatedPhrases } from '../utils/parsePhrases'

const buildCardId = (english: string, index: number): string =>
  `${english.toLowerCase().replaceAll(/\s+/g, '-')}-${index}`

const shuffle = (cards: Flashcard[]): Flashcard[] => {
  const copy = [...cards]
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    const swap = copy[i]
    copy[i] = copy[j]
    copy[j] = swap
  }
  return copy
}

export const useFlashcards = () => {
  const [cards, setCards] = useState<Flashcard[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const [statusMessage, setStatusMessage] = useState('')
  const [duplicates, setDuplicates] = useState<string[]>([])
  const [cacheHits, setCacheHits] = useState(0)

  const translationService = useMemo(() => {
    const provider = new MyMemoryProvider({
      contactEmail: appConfig.myMemoryContactEmail,
    })
    return new TranslationService(provider)
  }, [])

  const generateDeck = async (input: string) => {
    const parseResult = parseCommaSeparatedPhrases(input)
    setDuplicates(parseResult.duplicates)
    setErrorMessage('')
    setStatusMessage('')
    setCacheHits(0)

    if (!parseResult.phrases.length) {
      setCards([])
      setErrorMessage('Enter at least one phrase separated by commas.')
      return
    }

    const { hits, misses } = getCachedTranslations(
      parseResult.phrases,
      appConfig.cacheStorageKey,
      appConfig.cacheTtlMs,
    )
    setCacheHits(hits.size)
    setIsLoading(true)

    const translatedValues = new Map<string, string>(hits)
    let failureText = ''

    if (misses.length) {
      const batch = await translationService.translateBatch(misses)
      for (const [english, spanish] of batch.successes) {
        translatedValues.set(english, spanish)
        setCachedTranslation(
          english,
          spanish,
          appConfig.translationProvider,
          appConfig.cacheStorageKey,
        )
      }

      if (batch.failures.length) {
        failureText = getFailureMessage(batch.failures[0].code)
      }
    }

    const nextCards: Flashcard[] = parseResult.phrases
      .filter((phrase) => translatedValues.has(phrase))
      .map((english, index) => ({
        id: buildCardId(english, index),
        english,
        spanish: translatedValues.get(english) ?? '',
        isFlipped: false,
        source: hits.has(english) ? 'cache' : 'api',
      }))

    setCards(nextCards)
    setIsLoading(false)

    if (failureText) {
      setErrorMessage(failureText)
    }

    const generated = nextCards.length
    setStatusMessage(
      `Generated ${generated} flashcard${generated === 1 ? '' : 's'}${
        hits.size ? ` (${hits.size} from cache)` : ''
      }.`,
    )
  }

  const toggleCard = (id: string) => {
    setCards((previous) =>
      previous.map((card) =>
        card.id === id ? { ...card, isFlipped: !card.isFlipped } : card,
      ),
    )
  }

  const revealAll = () => {
    setCards((previous) => previous.map((card) => ({ ...card, isFlipped: true })))
  }

  const resetFlips = () => {
    setCards((previous) => previous.map((card) => ({ ...card, isFlipped: false })))
  }

  const shuffleDeck = () => {
    setCards((previous) => shuffle(previous))
  }

  const clearDeck = () => {
    setCards([])
    setStatusMessage('')
    setErrorMessage('')
    setDuplicates([])
    setCacheHits(0)
  }

  const clearCache = () => {
    clearTranslationCache(appConfig.cacheStorageKey)
    setStatusMessage('Local cache cleared.')
    setCacheHits(0)
  }

  return {
    cards,
    isLoading,
    errorMessage,
    statusMessage,
    duplicates,
    cacheHits,
    generateDeck,
    toggleCard,
    revealAll,
    resetFlips,
    shuffleDeck,
    clearDeck,
    clearCache,
  }
}
