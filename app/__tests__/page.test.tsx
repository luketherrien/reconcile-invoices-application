import { render, screen } from '@testing-library/react'
import Home from '@/app/page'

describe('Home', () => {
  it('Renders Hello World Message', () => {
    render(<Home />)
    const heading = screen.getByText('Hello, World!')
    expect(heading).toBeInTheDocument()
  })
})
