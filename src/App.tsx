import { FlashcardDeck } from './components/FlashcardDeck'
import { PhraseInput } from './components/PhraseInput'
import { StatusBanner } from './components/StatusBanner'
import { useFlashcards } from './hooks/useFlashcards'
import './styles/mobile.css'

function App() {
  const {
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
  } = useFlashcards()

  return (
    <main className="app-shell">
      <header className="app-header">
        <h1>Flashy Spanish Cards</h1>
        <p>
          Enter English phrases, then tap each card to flip and reveal Spanish.
        </p>
      </header>

      <PhraseInput isLoading={isLoading} duplicates={duplicates} onSubmit={generateDeck} />

      {statusMessage ? <StatusBanner tone="info" message={statusMessage} /> : null}
      {errorMessage ? <StatusBanner tone="error" message={errorMessage} /> : null}

      <div className="utility-row">
        <p>Cache hits this run: {cacheHits}</p>
        <button type="button" className="secondary-btn" onClick={clearCache}>
          Clear cache
        </button>
      </div>

      <FlashcardDeck
        cards={cards}
        onFlip={toggleCard}
        onShuffle={shuffleDeck}
        onReset={resetFlips}
        onRevealAll={revealAll}
        onClearDeck={clearDeck}
      />
    </main>
  )
}

export default App
