import type { Flashcard as FlashcardModel } from '../types/flashcard'

type FlashcardProps = {
  card: FlashcardModel
  onFlip: (id: string) => void
}

export const Flashcard = ({ card, onFlip }: FlashcardProps) => {
  return (
    <button
      type="button"
      className={`flashcard ${card.isFlipped ? 'is-flipped' : ''}`}
      onClick={() => onFlip(card.id)}
      aria-label={`Flashcard ${card.english}. Tap to flip.`}
    >
      <span className="sr-only">
        {card.isFlipped ? 'Showing Spanish translation.' : 'Showing English phrase.'}
      </span>
      <span className="flashcard-inner">
        <span className="flashcard-face flashcard-front">
          <span className="face-label">English</span>
          <span className="face-text">{card.english}</span>
        </span>
        <span className="flashcard-face flashcard-back">
          <span className="face-label">Spanish</span>
          <span className="face-text">{card.spanish}</span>
        </span>
      </span>
    </button>
  )
}
