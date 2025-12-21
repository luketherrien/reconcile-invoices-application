import { render, screen, fireEvent } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import TransactionDialog from '../transaction-dialog'
import { Transaction } from '../../../source/types'

describe('TransactionDialog', () => {
  const mockOnSave = jest.fn()
  const mockOnCancel = jest.fn()

  const existingTransaction: Transaction = {
    customer: 'John Doe',
    orderId: 'ORD001',
    date: '2023-01-15',
    item: 'Widget A',
    price: 100.0,
    txnType: 'payment',
    txnAmount: 100.0,
  }

  const defaultAddProps = {
    open: true,
    onSave: mockOnSave,
    onCancel: mockOnCancel,
  }

  const defaultEditProps = {
    open: true,
    transaction: existingTransaction,
    onSave: mockOnSave,
    onCancel: mockOnCancel,
  }

  beforeEach(() => {
    jest.clearAllMocks()
  })

  describe('Rendering', () => {
    it('Renders Dialog When Open', () => {
      render(<TransactionDialog {...defaultAddProps} />)

      expect(screen.getByText('Add New Transaction')).toBeInTheDocument()
    })

    it('Does Not Render When Closed', () => {
      render(<TransactionDialog {...defaultAddProps} open={false} />)

      expect(screen.queryByText('Add New Transaction')).not.toBeInTheDocument()
    })

    it('Shows Add Mode Title When No Transaction Provided', () => {
      render(<TransactionDialog {...defaultAddProps} />)

      expect(screen.getByText('Add New Transaction')).toBeInTheDocument()
    })

    it('Shows Edit Mode Title When Transaction Provided', () => {
      render(<TransactionDialog {...defaultEditProps} />)

      expect(screen.getByText('Edit Transaction')).toBeInTheDocument()
    })

    it('Renders All Form Fields', () => {
      render(<TransactionDialog {...defaultAddProps} />)

      expect(screen.getByLabelText(/customer/i)).toBeInTheDocument()
      expect(screen.getByLabelText(/order id/i)).toBeInTheDocument()
      expect(screen.getByLabelText(/date/i)).toBeInTheDocument()
      expect(screen.getByLabelText(/^item$/i)).toBeInTheDocument()
      expect(screen.getByLabelText(/^price$/i)).toBeInTheDocument()
      expect(screen.getByLabelText(/transaction type/i)).toBeInTheDocument()
      expect(screen.getByLabelText(/transaction amount/i)).toBeInTheDocument()
    })

    it('Renders Cancel And Save Buttons', () => {
      render(<TransactionDialog {...defaultAddProps} />)

      expect(screen.getByRole('button', { name: /cancel/i })).toBeInTheDocument()
      expect(screen.getByRole('button', { name: /save/i })).toBeInTheDocument()
    })
  })

  describe('Add Mode', () => {
    it('Initializes With Empty Fields', () => {
      render(<TransactionDialog {...defaultAddProps} />)

      expect(screen.getByLabelText(/customer/i)).toHaveValue('')
      expect(screen.getByLabelText(/order id/i)).toHaveValue('')
      expect(screen.getByLabelText(/date/i)).toHaveValue('')
      expect(screen.getByLabelText(/^item$/i)).toHaveValue('')
      expect(screen.getByLabelText(/^price$/i)).toHaveValue(null)
      expect(screen.getByLabelText(/transaction type/i)).toHaveValue('')
      expect(screen.getByLabelText(/transaction amount/i)).toHaveValue(null)
    })

    it('Saves New Transaction With All Fields', async () => {
      const user = userEvent.setup()
      render(<TransactionDialog {...defaultAddProps} />)

      await user.type(screen.getByLabelText(/customer/i), 'Jane Smith')
      await user.type(screen.getByLabelText(/order id/i), 'ORD003')
      await user.type(screen.getByLabelText(/date/i), '2023-02-20')
      await user.type(screen.getByLabelText(/^item$/i), 'Widget B')
      await user.type(screen.getByLabelText(/^price$/i), '150.50')
      await user.type(screen.getByLabelText(/transaction type/i), 'payment')
      await user.type(screen.getByLabelText(/transaction amount/i), '150.50')

      await user.click(screen.getByRole('button', { name: /save/i }))

      expect(mockOnSave).toHaveBeenCalledWith(
        {
          customer: 'Jane Smith',
          orderId: 'ORD003',
          date: '2023-02-20',
          item: 'Widget B',
          price: 150.5,
          txnType: 'payment',
          txnAmount: 150.5,
        },
        undefined
      )
      expect(mockOnCancel).toHaveBeenCalled()
    })

    it('Saves New Transaction With Optional Fields Empty', async () => {
      const user = userEvent.setup()
      render(<TransactionDialog {...defaultAddProps} />)

      await user.type(screen.getByLabelText(/customer/i), 'Jane Smith')
      await user.type(screen.getByLabelText(/order id/i), 'ORD003')
      await user.type(screen.getByLabelText(/date/i), '2023-02-20')
      await user.type(screen.getByLabelText(/transaction type/i), 'refund')
      await user.type(screen.getByLabelText(/transaction amount/i), '75.00')

      await user.click(screen.getByRole('button', { name: /save/i }))

      expect(mockOnSave).toHaveBeenCalledWith(
        {
          customer: 'Jane Smith',
          orderId: 'ORD003',
          date: '2023-02-20',
          item: undefined,
          price: undefined,
          txnType: 'refund',
          txnAmount: 75,
        },
        undefined
      )
      expect(mockOnCancel).toHaveBeenCalled()
    })
  })

  describe('Edit Mode', () => {
    it('Initializes With Existing Transaction Data', () => {
      render(<TransactionDialog {...defaultEditProps} />)

      expect(screen.getByLabelText(/customer/i)).toHaveValue('John Doe')
      expect(screen.getByLabelText(/order id/i)).toHaveValue('ORD001')
      expect(screen.getByLabelText(/date/i)).toHaveValue('2023-01-15')
      expect(screen.getByLabelText(/^item$/i)).toHaveValue('Widget A')
      expect(screen.getByLabelText(/^price$/i)).toHaveValue(100)
      expect(screen.getByLabelText(/transaction type/i)).toHaveValue('payment')
      expect(screen.getByLabelText(/transaction amount/i)).toHaveValue(100)
    })

    it('Saves Updated Transaction With Valid Data', async () => {
      const user = userEvent.setup()
      render(<TransactionDialog {...defaultEditProps} />)

      await user.clear(screen.getByLabelText(/customer/i))
      await user.type(screen.getByLabelText(/customer/i), 'John Smith')
      await user.clear(screen.getByLabelText(/transaction amount/i))
      await user.type(screen.getByLabelText(/transaction amount/i), '200')

      await user.click(screen.getByRole('button', { name: /save/i }))

      expect(mockOnSave).toHaveBeenCalledWith(
        {
          customer: 'John Smith',
          orderId: 'ORD001',
          date: '2023-01-15',
          item: 'Widget A',
          price: 100,
          txnType: 'payment',
          txnAmount: 200,
        },
        existingTransaction
      )
      expect(mockOnCancel).toHaveBeenCalled()
    })

    it('Updates Fields When Switching To Different Transaction', () => {
      const firstTransaction: Transaction = {
        customer: 'First Customer',
        orderId: 'ORD001',
        date: '2023-01-15',
        item: 'Item One',
        price: 100.0,
        txnType: 'payment',
        txnAmount: 100.0,
      }

      const secondTransaction: Transaction = {
        customer: 'Second Customer',
        orderId: 'ORD002',
        date: '2023-02-20',
        item: 'Item Two',
        price: 200.0,
        txnType: 'refund',
        txnAmount: 200.0,
      }

      const { rerender } = render(
        <TransactionDialog
          key={`${firstTransaction.orderId}-${firstTransaction.txnType}`}
          open={true}
          transaction={firstTransaction}
          onSave={mockOnSave}
          onCancel={mockOnCancel}
        />
      )

      expect(screen.getByLabelText(/customer/i)).toHaveValue('First Customer')
      expect(screen.getByLabelText(/order id/i)).toHaveValue('ORD001')
      expect(screen.getByLabelText(/^item$/i)).toHaveValue('Item One')
      expect(screen.getByLabelText(/^price$/i)).toHaveValue(100)
      expect(screen.getByLabelText(/transaction type/i)).toHaveValue('payment')
      expect(screen.getByLabelText(/transaction amount/i)).toHaveValue(100)

      rerender(
        <TransactionDialog
          key={`${secondTransaction.orderId}-${secondTransaction.txnType}`}
          open={true}
          transaction={secondTransaction}
          onSave={mockOnSave}
          onCancel={mockOnCancel}
        />
      )

      expect(screen.getByLabelText(/customer/i)).toHaveValue('Second Customer')
      expect(screen.getByLabelText(/order id/i)).toHaveValue('ORD002')
      expect(screen.getByLabelText(/^item$/i)).toHaveValue('Item Two')
      expect(screen.getByLabelText(/^price$/i)).toHaveValue(200)
      expect(screen.getByLabelText(/transaction type/i)).toHaveValue('refund')
      expect(screen.getByLabelText(/transaction amount/i)).toHaveValue(200)
    })
  })

  describe('Validation', () => {
    it('Shows Error When Customer Is Empty', async () => {
      const user = userEvent.setup()
      render(<TransactionDialog {...defaultAddProps} />)

      await user.click(screen.getByRole('button', { name: /save/i }))

      expect(screen.getByText('Customer is required')).toBeInTheDocument()
      expect(mockOnSave).not.toHaveBeenCalled()
    })

    it('Shows Error When Order ID Is Empty', async () => {
      const user = userEvent.setup()
      render(<TransactionDialog {...defaultAddProps} />)

      await user.click(screen.getByRole('button', { name: /save/i }))

      expect(screen.getByText('Order ID is required')).toBeInTheDocument()
      expect(mockOnSave).not.toHaveBeenCalled()
    })

    it('Shows Error When Date Is Empty', async () => {
      const user = userEvent.setup()
      render(<TransactionDialog {...defaultAddProps} />)

      await user.click(screen.getByRole('button', { name: /save/i }))

      expect(screen.getByText('Date is required')).toBeInTheDocument()
      expect(mockOnSave).not.toHaveBeenCalled()
    })

    it('Shows Error When Price Is Negative', async () => {
      const user = userEvent.setup()
      render(<TransactionDialog {...defaultAddProps} />)

      await user.type(screen.getByLabelText(/customer/i), 'Jane Smith')
      await user.type(screen.getByLabelText(/order id/i), 'ORD003')
      await user.type(screen.getByLabelText(/date/i), '2023-02-20')
      await user.type(screen.getByLabelText(/^price$/i), '-50')
      await user.type(screen.getByLabelText(/transaction type/i), 'payment')
      await user.type(screen.getByLabelText(/transaction amount/i), '150')

      await user.click(screen.getByRole('button', { name: /save/i }))

      expect(screen.getByText('Price must be a positive number')).toBeInTheDocument()
      expect(mockOnSave).not.toHaveBeenCalled()
    })

    it('Shows Error When Transaction Type Is Empty', async () => {
      const user = userEvent.setup()
      render(<TransactionDialog {...defaultAddProps} />)

      await user.click(screen.getByRole('button', { name: /save/i }))

      expect(screen.getByText('Transaction Type is required')).toBeInTheDocument()
      expect(mockOnSave).not.toHaveBeenCalled()
    })

    it('Shows Error When Transaction Amount Is Empty', async () => {
      const user = userEvent.setup()
      render(<TransactionDialog {...defaultAddProps} />)

      await user.click(screen.getByRole('button', { name: /save/i }))

      expect(screen.getByText('Transaction Amount is required')).toBeInTheDocument()
      expect(mockOnSave).not.toHaveBeenCalled()
    })

    it('Shows Error When Transaction Amount Is Zero', async () => {
      const user = userEvent.setup()
      render(<TransactionDialog {...defaultAddProps} />)

      await user.type(screen.getByLabelText(/customer/i), 'Jane Smith')
      await user.type(screen.getByLabelText(/order id/i), 'ORD003')
      await user.type(screen.getByLabelText(/date/i), '2023-02-20')
      await user.type(screen.getByLabelText(/transaction type/i), 'payment')
      await user.type(screen.getByLabelText(/transaction amount/i), '0')

      await user.click(screen.getByRole('button', { name: /save/i }))

      expect(screen.getByText('Transaction Amount must be a positive number')).toBeInTheDocument()
      expect(mockOnSave).not.toHaveBeenCalled()
    })

    it('Shows Error When Transaction Amount Is Negative', async () => {
      const user = userEvent.setup()
      render(<TransactionDialog {...defaultAddProps} />)

      await user.type(screen.getByLabelText(/customer/i), 'Jane Smith')
      await user.type(screen.getByLabelText(/order id/i), 'ORD003')
      await user.type(screen.getByLabelText(/date/i), '2023-02-20')
      await user.type(screen.getByLabelText(/transaction type/i), 'payment')
      await user.type(screen.getByLabelText(/transaction amount/i), '-75')

      await user.click(screen.getByRole('button', { name: /save/i }))

      expect(screen.getByText('Transaction Amount must be a positive number')).toBeInTheDocument()
      expect(mockOnSave).not.toHaveBeenCalled()
    })

    it('Allows Empty Item Field', async () => {
      const user = userEvent.setup()
      render(<TransactionDialog {...defaultAddProps} />)

      await user.type(screen.getByLabelText(/customer/i), 'Jane Smith')
      await user.type(screen.getByLabelText(/order id/i), 'ORD003')
      await user.type(screen.getByLabelText(/date/i), '2023-02-20')
      await user.type(screen.getByLabelText(/transaction type/i), 'payment')
      await user.type(screen.getByLabelText(/transaction amount/i), '150')

      await user.click(screen.getByRole('button', { name: /save/i }))

      expect(mockOnSave).toHaveBeenCalled()
    })

    it('Allows Empty Price Field', async () => {
      const user = userEvent.setup()
      render(<TransactionDialog {...defaultAddProps} />)

      await user.type(screen.getByLabelText(/customer/i), 'Jane Smith')
      await user.type(screen.getByLabelText(/order id/i), 'ORD003')
      await user.type(screen.getByLabelText(/date/i), '2023-02-20')
      await user.type(screen.getByLabelText(/transaction type/i), 'payment')
      await user.type(screen.getByLabelText(/transaction amount/i), '150')

      await user.click(screen.getByRole('button', { name: /save/i }))

      expect(mockOnSave).toHaveBeenCalled()
    })

    it('Trims Whitespace From Fields', async () => {
      const user = userEvent.setup()
      render(<TransactionDialog {...defaultAddProps} />)

      await user.type(screen.getByLabelText(/customer/i), '  Jane Smith  ')
      await user.type(screen.getByLabelText(/order id/i), '  ORD003  ')
      await user.type(screen.getByLabelText(/date/i), '2023-02-20')
      await user.type(screen.getByLabelText(/^item$/i), '  Widget B  ')
      await user.type(screen.getByLabelText(/transaction type/i), '  payment  ')
      await user.type(screen.getByLabelText(/transaction amount/i), '150')

      await user.click(screen.getByRole('button', { name: /save/i }))

      expect(mockOnSave).toHaveBeenCalledWith(
        {
          customer: 'Jane Smith',
          orderId: 'ORD003',
          date: '2023-02-20',
          item: 'Widget B',
          price: undefined,
          txnType: 'payment',
          txnAmount: 150,
        },
        undefined
      )
    })
  })

  describe('User Interactions', () => {
    it('Calls OnCancel When Cancel Button Clicked', async () => {
      const user = userEvent.setup()
      render(<TransactionDialog {...defaultAddProps} />)

      await user.click(screen.getByRole('button', { name: /cancel/i }))

      expect(mockOnCancel).toHaveBeenCalledTimes(1)
      expect(mockOnSave).not.toHaveBeenCalled()
    })

    it('Updates Customer Field On Change', async () => {
      const user = userEvent.setup()
      render(<TransactionDialog {...defaultAddProps} />)

      const customerField = screen.getByLabelText(/customer/i)
      await user.type(customerField, 'Test Customer')

      expect(customerField).toHaveValue('Test Customer')
    })

    it('Updates Order ID Field On Change', async () => {
      const user = userEvent.setup()
      render(<TransactionDialog {...defaultAddProps} />)

      const orderIdField = screen.getByLabelText(/order id/i)
      await user.type(orderIdField, 'ORD999')

      expect(orderIdField).toHaveValue('ORD999')
    })

    it('Updates Date Field On Change', async () => {
      const user = userEvent.setup()
      render(<TransactionDialog {...defaultAddProps} />)

      const dateField = screen.getByLabelText(/date/i)
      await user.type(dateField, '2023-03-15')

      expect(dateField).toHaveValue('2023-03-15')
    })

    it('Updates Item Field On Change', async () => {
      const user = userEvent.setup()
      render(<TransactionDialog {...defaultAddProps} />)

      const itemField = screen.getByLabelText(/^item$/i)
      await user.type(itemField, 'Test Item')

      expect(itemField).toHaveValue('Test Item')
    })

    it('Updates Price Field On Change', async () => {
      const user = userEvent.setup()
      render(<TransactionDialog {...defaultAddProps} />)

      const priceField = screen.getByLabelText(/^price$/i)
      await user.type(priceField, '99.99')

      expect(priceField).toHaveValue(99.99)
    })

    it('Updates Transaction Type Field On Change', async () => {
      const user = userEvent.setup()
      render(<TransactionDialog {...defaultAddProps} />)

      const txnTypeField = screen.getByLabelText(/transaction type/i)
      await user.type(txnTypeField, 'refund')

      expect(txnTypeField).toHaveValue('refund')
    })

    it('Updates Transaction Amount Field On Change', async () => {
      const user = userEvent.setup()
      render(<TransactionDialog {...defaultAddProps} />)

      const txnAmountField = screen.getByLabelText(/transaction amount/i)
      await user.type(txnAmountField, '250.75')

      expect(txnAmountField).toHaveValue(250.75)
    })
  })
})
