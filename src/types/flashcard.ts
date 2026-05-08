export type FlashcardSource = 'cache' | 'api'

export type Flashcard = {
  id: string
  english: string
  spanish: string
  isFlipped: boolean
  source: FlashcardSource
}
