import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import WelcomeMessage from './WelcomeMessage'

describe('WelcomeMessage', () => {
  it('shows the welcome title', () => {
    render(<WelcomeMessage onStart={() => {}} />)
    expect(
      screen.getByRole('heading', { name: /welcome to myenglishjourney/i }),
    ).toBeInTheDocument()
  })

  it('calls onStart when the button is clicked', async () => {
    const onStart = vi.fn()
    render(<WelcomeMessage onStart={onStart} />)
    await userEvent.click(screen.getByRole('button', { name: /start learning/i }))
    expect(onStart).toHaveBeenCalledTimes(1)
  })
})
