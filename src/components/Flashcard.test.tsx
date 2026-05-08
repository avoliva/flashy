import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { Flashcard } from './Flashcard'

describe('Flashcard', () => {
  it('triggers flip callback when tapped', async () => {
    const onFlip = vi.fn()
    const user = userEvent.setup()

    render(
      <Flashcard
        card={{
          id: 'hello-1',
          english: 'hello',
          spanish: 'hola',
          isFlipped: false,
          source: 'api',
        }}
        onFlip={onFlip}
      />,
    )

    await user.click(screen.getByRole('button', { name: /tap to flip/i }))
    expect(onFlip).toHaveBeenCalledWith('hello-1')
  })
})
