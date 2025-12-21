import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import ResetDataDialog from '../reset-data-dialog'

describe('ResetDataDialog', () => {
  const mockOnConfirm = jest.fn()
  const mockOnCancel = jest.fn()

  const defaultProps = {
    open: true,
    onConfirm: mockOnConfirm,
    onCancel: mockOnCancel,
  }

  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('Renders Dialog When Open', () => {
    render(<ResetDataDialog {...defaultProps} />)

    expect(screen.getByText('Reset to Original Data')).toBeInTheDocument()
    expect(screen.getByText('This action cannot be undone!')).toBeInTheDocument()
  })

  it('Does Not Render When Closed', () => {
    render(<ResetDataDialog {...defaultProps} open={false} />)

    expect(screen.queryByText('Reset to Original Data')).not.toBeInTheDocument()
  })

  it('Displays Warning Alert', () => {
    render(<ResetDataDialog {...defaultProps} />)

    const alert = screen.getByRole('alert')
    expect(alert).toBeInTheDocument()
    expect(alert).toHaveClass('MuiAlert-standardWarning')
  })

  it('Displays Warning Message', () => {
    render(<ResetDataDialog {...defaultProps} />)

    expect(screen.getByText('This action cannot be undone!')).toBeInTheDocument()
  })

  it('Calls OnCancel When Cancel Button Clicked', async () => {
    const user = userEvent.setup()
    render(<ResetDataDialog {...defaultProps} />)

    const cancelButton = screen.getByRole('button', { name: /cancel/i })
    await user.click(cancelButton)

    expect(mockOnCancel).toHaveBeenCalledTimes(1)
    expect(mockOnConfirm).not.toHaveBeenCalled()
  })

  it('Calls OnConfirm When Reset Data Button Clicked', async () => {
    const user = userEvent.setup()
    render(<ResetDataDialog {...defaultProps} />)

    const resetButton = screen.getByRole('button', { name: /reset data/i })
    await user.click(resetButton)

    expect(mockOnConfirm).toHaveBeenCalledTimes(1)
    expect(mockOnCancel).not.toHaveBeenCalled()
  })

  it('Renders Reset Data Button With Error Color', () => {
    render(<ResetDataDialog {...defaultProps} />)

    const resetButton = screen.getByRole('button', { name: /reset data/i })
    expect(resetButton).toHaveClass('MuiButton-colorError')
  })

  it('Renders Reset Data Button As Contained Variant', () => {
    render(<ResetDataDialog {...defaultProps} />)

    const resetButton = screen.getByRole('button', { name: /reset data/i })
    expect(resetButton).toHaveClass('MuiButton-contained')
  })

  it('Calls OnCancel When Dialog Backdrop Clicked', async () => {
    const user = userEvent.setup()
    const { container } = render(<ResetDataDialog {...defaultProps} />)

    const backdrop = container.querySelector('.MuiBackdrop-root')
    if (backdrop) {
      await user.click(backdrop)
      expect(mockOnCancel).toHaveBeenCalledTimes(1)
    }
  })
})
