import { render } from '@testing-library/react'
import { FirebaseProvider } from '@/app/providers/firebase-provider'

jest.mock('@/firebase.config', () => ({
  initializeFirebase: jest.fn(),
}))

describe('FirebaseProvider', () => {
  it('Renders Without Crashing', () => {
    const { container } = render(<FirebaseProvider />)
    expect(container).toBeInTheDocument()
  })
})
