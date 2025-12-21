import { render, screen, fireEvent } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import OrderDialog from '../order-dialog'
import { Order } from '../../../source/types'

describe('OrderDialog', () => {
  const mockOnSave = jest.fn()
  const mockOnCancel = jest.fn()

  const existingOrder: Order = {
    customer: 'John Doe',
    orderId: 'ORD001',
    date: '2023-01-15',
    item: 'Widget A',
    price: 100.0,
  }

  const defaultAddProps = {
    open: true,
    existingOrderIds: ['ORD001', 'ORD002'],
    onSave: mockOnSave,
    onCancel: mockOnCancel,
  }

  const defaultEditProps = {
    open: true,
    order: existingOrder,
    existingOrderIds: ['ORD001', 'ORD002'],
    onSave: mockOnSave,
    onCancel: mockOnCancel,
  }

  beforeEach(() => {
    jest.clearAllMocks()
  })

  describe('Rendering', () => {
    it('Renders Dialog When Open', () => {
      render(<OrderDialog {...defaultAddProps} />)

      expect(screen.getByText('Add New Order')).toBeInTheDocument()
    })

    it('Does Not Render When Closed', () => {
      render(<OrderDialog {...defaultAddProps} open={false} />)

      expect(screen.queryByText('Add New Order')).not.toBeInTheDocument()
    })

    it('Shows Add Mode Title When No Order Provided', () => {
      render(<OrderDialog {...defaultAddProps} />)

      expect(screen.getByText('Add New Order')).toBeInTheDocument()
    })

    it('Shows Edit Mode Title When Order Provided', () => {
      render(<OrderDialog {...defaultEditProps} />)

      expect(screen.getByText('Edit Order')).toBeInTheDocument()
    })

    it('Renders All Form Fields', () => {
      render(<OrderDialog {...defaultAddProps} />)

      expect(screen.getByLabelText(/customer/i)).toBeInTheDocument()
      expect(screen.getByLabelText(/order id/i)).toBeInTheDocument()
      expect(screen.getByLabelText(/date/i)).toBeInTheDocument()
      expect(screen.getByLabelText(/item/i)).toBeInTheDocument()
      expect(screen.getByLabelText(/price/i)).toBeInTheDocument()
    })

    it('Renders Cancel And Save Buttons', () => {
      render(<OrderDialog {...defaultAddProps} />)

      expect(screen.getByRole('button', { name: /cancel/i })).toBeInTheDocument()
      expect(screen.getByRole('button', { name: /save/i })).toBeInTheDocument()
    })
  })

  describe('Add Mode', () => {
    it('Initializes With Empty Fields', () => {
      render(<OrderDialog {...defaultAddProps} />)

      expect(screen.getByLabelText(/customer/i)).toHaveValue('')
      expect(screen.getByLabelText(/order id/i)).toHaveValue('')
      expect(screen.getByLabelText(/date/i)).toHaveValue('')
      expect(screen.getByLabelText(/item/i)).toHaveValue('')
      expect(screen.getByLabelText(/price/i)).toHaveValue(null)
    })

    it('Saves New Order With Valid Data', async () => {
      const user = userEvent.setup()
      render(<OrderDialog {...defaultAddProps} />)

      await user.type(screen.getByLabelText(/customer/i), 'Jane Smith')
      await user.type(screen.getByLabelText(/order id/i), 'ORD003')
      await user.type(screen.getByLabelText(/date/i), '2023-02-20')
      await user.type(screen.getByLabelText(/item/i), 'Widget B')
      await user.type(screen.getByLabelText(/price/i), '150.50')

      await user.click(screen.getByRole('button', { name: /save/i }))

      expect(mockOnSave).toHaveBeenCalledWith(
        {
          customer: 'Jane Smith',
          orderId: 'ORD003',
          date: '2023-02-20',
          item: 'Widget B',
          price: 150.5,
        },
        undefined
      )
      expect(mockOnCancel).toHaveBeenCalled()
    })
  })

  describe('Edit Mode', () => {
    it('Initializes With Existing Order Data', () => {
      render(<OrderDialog {...defaultEditProps} />)

      expect(screen.getByLabelText(/customer/i)).toHaveValue('John Doe')
      expect(screen.getByLabelText(/order id/i)).toHaveValue('ORD001')
      expect(screen.getByLabelText(/date/i)).toHaveValue('2023-01-15')
      expect(screen.getByLabelText(/item/i)).toHaveValue('Widget A')
      expect(screen.getByLabelText(/price/i)).toHaveValue(100)
    })

    it('Saves Updated Order With Valid Data', async () => {
      const user = userEvent.setup()
      render(<OrderDialog {...defaultEditProps} />)

      await user.clear(screen.getByLabelText(/customer/i))
      await user.type(screen.getByLabelText(/customer/i), 'John Smith')
      await user.clear(screen.getByLabelText(/price/i))
      await user.type(screen.getByLabelText(/price/i), '200')

      await user.click(screen.getByRole('button', { name: /save/i }))

      expect(mockOnSave).toHaveBeenCalledWith(
        {
          customer: 'John Smith',
          orderId: 'ORD001',
          date: '2023-01-15',
          item: 'Widget A',
          price: 200,
        },
        existingOrder
      )
      expect(mockOnCancel).toHaveBeenCalled()
    })

    it('Updates Fields When Switching To Different Order', () => {
      const firstOrder: Order = {
        customer: 'First Customer',
        orderId: 'ORD001',
        date: '2023-01-15',
        item: 'Item One',
        price: 100.0,
      }

      const secondOrder: Order = {
        customer: 'Second Customer',
        orderId: 'ORD002',
        date: '2023-02-20',
        item: 'Item Two',
        price: 200.0,
      }

      const { rerender } = render(
        <OrderDialog
          key={firstOrder.orderId}
          open={true}
          order={firstOrder}
          existingOrderIds={['ORD001', 'ORD002']}
          onSave={mockOnSave}
          onCancel={mockOnCancel}
        />
      )

      expect(screen.getByLabelText(/customer/i)).toHaveValue('First Customer')
      expect(screen.getByLabelText(/order id/i)).toHaveValue('ORD001')
      expect(screen.getByLabelText(/item/i)).toHaveValue('Item One')
      expect(screen.getByLabelText(/price/i)).toHaveValue(100)

      rerender(
        <OrderDialog
          key={secondOrder.orderId}
          open={true}
          order={secondOrder}
          existingOrderIds={['ORD001', 'ORD002']}
          onSave={mockOnSave}
          onCancel={mockOnCancel}
        />
      )

      expect(screen.getByLabelText(/customer/i)).toHaveValue('Second Customer')
      expect(screen.getByLabelText(/order id/i)).toHaveValue('ORD002')
      expect(screen.getByLabelText(/item/i)).toHaveValue('Item Two')
      expect(screen.getByLabelText(/price/i)).toHaveValue(200)
    })
  })

  describe('Validation', () => {
    it('Shows Error When Customer Is Empty', async () => {
      const user = userEvent.setup()
      render(<OrderDialog {...defaultAddProps} />)

      await user.click(screen.getByRole('button', { name: /save/i }))

      expect(screen.getByText('Customer is required')).toBeInTheDocument()
      expect(mockOnSave).not.toHaveBeenCalled()
    })

    it('Shows Error When Order ID Is Empty', async () => {
      const user = userEvent.setup()
      render(<OrderDialog {...defaultAddProps} />)

      await user.click(screen.getByRole('button', { name: /save/i }))

      expect(screen.getByText('Order ID is required')).toBeInTheDocument()
      expect(mockOnSave).not.toHaveBeenCalled()
    })

    it('Shows Error When Order ID Already Exists', async () => {
      const user = userEvent.setup()
      render(<OrderDialog {...defaultAddProps} />)

      await user.type(screen.getByLabelText(/customer/i), 'Jane Smith')
      await user.type(screen.getByLabelText(/order id/i), 'ORD001')
      await user.type(screen.getByLabelText(/date/i), '2023-02-20')
      await user.type(screen.getByLabelText(/item/i), 'Widget B')
      await user.type(screen.getByLabelText(/price/i), '150')

      await user.click(screen.getByRole('button', { name: /save/i }))

      expect(screen.getByText('Order ID already exists')).toBeInTheDocument()
      expect(mockOnSave).not.toHaveBeenCalled()
    })

    it('Allows Existing Order ID In Edit Mode', async () => {
      const user = userEvent.setup()
      render(<OrderDialog {...defaultEditProps} />)

      await user.click(screen.getByRole('button', { name: /save/i }))

      expect(screen.queryByText('Order ID already exists')).not.toBeInTheDocument()
      expect(mockOnSave).toHaveBeenCalled()
    })

    it('Shows Error When Date Is Empty', async () => {
      const user = userEvent.setup()
      render(<OrderDialog {...defaultAddProps} />)

      await user.click(screen.getByRole('button', { name: /save/i }))

      expect(screen.getByText('Date is required')).toBeInTheDocument()
      expect(mockOnSave).not.toHaveBeenCalled()
    })

    it('Shows Error When Item Is Empty', async () => {
      const user = userEvent.setup()
      render(<OrderDialog {...defaultAddProps} />)

      await user.click(screen.getByRole('button', { name: /save/i }))

      expect(screen.getByText('Item is required')).toBeInTheDocument()
      expect(mockOnSave).not.toHaveBeenCalled()
    })

    it('Shows Error When Price Is Empty', async () => {
      const user = userEvent.setup()
      render(<OrderDialog {...defaultAddProps} />)

      await user.click(screen.getByRole('button', { name: /save/i }))

      expect(screen.getByText('Price is required')).toBeInTheDocument()
      expect(mockOnSave).not.toHaveBeenCalled()
    })

    it('Shows Error When Price Is Zero', async () => {
      const user = userEvent.setup()
      render(<OrderDialog {...defaultAddProps} />)

      await user.type(screen.getByLabelText(/customer/i), 'Jane Smith')
      await user.type(screen.getByLabelText(/order id/i), 'ORD003')
      await user.type(screen.getByLabelText(/date/i), '2023-02-20')
      await user.type(screen.getByLabelText(/item/i), 'Widget B')
      await user.type(screen.getByLabelText(/price/i), '0')

      await user.click(screen.getByRole('button', { name: /save/i }))

      expect(screen.getByText('Price must be a positive number')).toBeInTheDocument()
      expect(mockOnSave).not.toHaveBeenCalled()
    })

    it('Shows Error When Price Is Negative', async () => {
      const user = userEvent.setup()
      render(<OrderDialog {...defaultAddProps} />)

      await user.type(screen.getByLabelText(/customer/i), 'Jane Smith')
      await user.type(screen.getByLabelText(/order id/i), 'ORD003')
      await user.type(screen.getByLabelText(/date/i), '2023-02-20')
      await user.type(screen.getByLabelText(/item/i), 'Widget B')
      await user.type(screen.getByLabelText(/price/i), '-50')

      await user.click(screen.getByRole('button', { name: /save/i }))

      expect(screen.getByText('Price must be a positive number')).toBeInTheDocument()
      expect(mockOnSave).not.toHaveBeenCalled()
    })

    it('Trims Whitespace From Fields', async () => {
      const user = userEvent.setup()
      render(<OrderDialog {...defaultAddProps} />)

      await user.type(screen.getByLabelText(/customer/i), '  Jane Smith  ')
      await user.type(screen.getByLabelText(/order id/i), '  ORD003  ')
      await user.type(screen.getByLabelText(/date/i), '2023-02-20')
      await user.type(screen.getByLabelText(/item/i), '  Widget B  ')
      await user.type(screen.getByLabelText(/price/i), '150')

      await user.click(screen.getByRole('button', { name: /save/i }))

      expect(mockOnSave).toHaveBeenCalledWith(
        {
          customer: 'Jane Smith',
          orderId: 'ORD003',
          date: '2023-02-20',
          item: 'Widget B',
          price: 150,
        },
        undefined
      )
    })
  })

  describe('User Interactions', () => {
    it('Calls OnCancel When Cancel Button Clicked', async () => {
      const user = userEvent.setup()
      render(<OrderDialog {...defaultAddProps} />)

      await user.click(screen.getByRole('button', { name: /cancel/i }))

      expect(mockOnCancel).toHaveBeenCalledTimes(1)
      expect(mockOnSave).not.toHaveBeenCalled()
    })

    it('Updates Customer Field On Change', async () => {
      const user = userEvent.setup()
      render(<OrderDialog {...defaultAddProps} />)

      const customerField = screen.getByLabelText(/customer/i)
      await user.type(customerField, 'Test Customer')

      expect(customerField).toHaveValue('Test Customer')
    })

    it('Updates Order ID Field On Change', async () => {
      const user = userEvent.setup()
      render(<OrderDialog {...defaultAddProps} />)

      const orderIdField = screen.getByLabelText(/order id/i)
      await user.type(orderIdField, 'ORD999')

      expect(orderIdField).toHaveValue('ORD999')
    })

    it('Updates Date Field On Change', async () => {
      const user = userEvent.setup()
      render(<OrderDialog {...defaultAddProps} />)

      const dateField = screen.getByLabelText(/date/i)
      await user.type(dateField, '2023-03-15')

      expect(dateField).toHaveValue('2023-03-15')
    })

    it('Updates Item Field On Change', async () => {
      const user = userEvent.setup()
      render(<OrderDialog {...defaultAddProps} />)

      const itemField = screen.getByLabelText(/item/i)
      await user.type(itemField, 'Test Item')

      expect(itemField).toHaveValue('Test Item')
    })

    it('Updates Price Field On Change', async () => {
      const user = userEvent.setup()
      render(<OrderDialog {...defaultAddProps} />)

      const priceField = screen.getByLabelText(/price/i)
      await user.type(priceField, '99.99')

      expect(priceField).toHaveValue(99.99)
    })
  })
})
