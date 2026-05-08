import { useState } from 'react'
import type { Flashcard as FlashcardModel } from '../types/flashcard'
import { Flashcard } from './Flashcard'

type FlashcardDeckProps = {
  cards: FlashcardModel[]
  onFlip: (id: string) => void
  onShuffle: () => void
  onReset: () => void
  onRevealAll: () => void
  onClearDeck: () => void
}

export const FlashcardDeck = ({
  cards,
  onFlip,
  onShuffle,
  onReset,
  onRevealAll,
  onClearDeck,
}: FlashcardDeckProps) => {
  const [index, setIndex] = useState(0)

  if (!cards.length) {
    return (
      <section className="deck-empty">
        <p>Your flashcards will appear here after translation.</p>
      </section>
    )
  }

  const currentIndex = Math.min(index, cards.length - 1)
  const current = cards[currentIndex]

  return (
    <section className="deck">
      <header className="deck-header">
        <h2>Flashcards</h2>
        <p>
          Card {currentIndex + 1} of {cards.length}
        </p>
      </header>
      <Flashcard card={current} onFlip={onFlip} />
      <div className="deck-nav">
        <button
          type="button"
          className="secondary-btn"
          onClick={() => setIndex(currentIndex > 0 ? currentIndex - 1 : 0)}
          disabled={currentIndex === 0}
        >
          Prev
        </button>
        <button
          type="button"
          className="secondary-btn"
          onClick={() =>
            setIndex(currentIndex < cards.length - 1 ? currentIndex + 1 : currentIndex)
          }
          disabled={currentIndex === cards.length - 1}
        >
          Next
        </button>
      </div>
      <div className="deck-actions">
        <button type="button" className="secondary-btn" onClick={onShuffle}>
          Shuffle
        </button>
        <button type="button" className="secondary-btn" onClick={onRevealAll}>
          Show all answers
        </button>
        <button type="button" className="secondary-btn" onClick={onReset}>
          Reset cards
        </button>
        <button type="button" className="secondary-btn danger" onClick={onClearDeck}>
          Clear deck
        </button>
      </div>
    </section>
  )
}
