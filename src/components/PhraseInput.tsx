import { useMemo, useState, type FormEvent } from 'react'
import { parseCommaSeparatedPhrases } from '../utils/parsePhrases'

type PhraseInputProps = {
  isLoading: boolean
  duplicates: string[]
  onSubmit: (input: string) => Promise<void>
}

export const PhraseInput = ({ isLoading, duplicates, onSubmit }: PhraseInputProps) => {
  const [input, setInput] = useState('')
  const [emptyCount, setEmptyCount] = useState(0)
  const [previewCount, setPreviewCount] = useState(0)

  const canSubmit = useMemo(() => input.trim().length > 0 && !isLoading, [input, isLoading])

  const onGenerate = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const parseResult = parseCommaSeparatedPhrases(input)
    setEmptyCount(parseResult.emptyCount)
    setPreviewCount(parseResult.phrases.length)
    await onSubmit(input)
  }

  return (
    <form className="phrase-input" onSubmit={onGenerate}>
      <label htmlFor="phraseInput" className="input-label">
        English words or phrases (comma separated)
      </label>
      <textarea
        id="phraseInput"
        className="input-textarea"
        value={input}
        onChange={(event) => setInput(event.target.value)}
        placeholder="hello, how are you, good morning"
        rows={4}
      />
      <div className="input-meta">
        <span>{previewCount} unique phrase(s) ready</span>
        {emptyCount > 0 ? <span>{emptyCount} empty entries ignored</span> : null}
      </div>
      {duplicates.length ? (
        <p className="warning-text">Duplicates skipped: {duplicates.join(', ')}</p>
      ) : null}
      <button type="submit" className="primary-btn" disabled={!canSubmit}>
        {isLoading ? 'Translating...' : 'Create flashcards'}
      </button>
    </form>
  )
}
