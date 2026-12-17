import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import HomePage from './HomePage'

describe('HomePage', () => {
  it('renders the layout and the welcome message', () => {
    render(<HomePage />)
    expect(screen.getByRole('banner')).toHaveTextContent('MyEnglishJourney')
    expect(screen.getByRole('main')).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: /welcome to myenglishjourney/i }),
    ).toBeInTheDocument()
  })
})
