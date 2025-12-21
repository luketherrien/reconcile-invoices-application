import { render, screen, fireEvent } from '@testing-library/react';
import TransactionTableRow from '../../components/transaction-table-row';
import { Transaction } from '../../../source/types';

describe('Transaction Table Row', () => {
  const mockTransaction: Transaction = {
    customer: 'Test Customer',
    orderId: 'TEST123',
    date: '2023-01-01',
    item: 'Test Item',
    price: 100.0,
    txnType: 'payment',
    txnAmount: 100.0,
  };

  const mockOnApprove = jest.fn();
  const mockOnReject = jest.fn();
  const mockOnEdit = jest.fn();
  const mockOnDelete = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('Renders Transaction Data', () => {
    render(
      <table>
        <tbody>
          <TransactionTableRow transaction={mockTransaction} />
        </tbody>
      </table>
    );

    expect(screen.getByText('Test Customer')).toBeInTheDocument();
    expect(screen.getByText('TEST123')).toBeInTheDocument();
    expect(screen.getByText('Test Item')).toBeInTheDocument();
    const priceElements = screen.getAllByText('$100.00');
    expect(priceElements.length).toBe(2); // Both price and txnAmount
    expect(screen.getByText('payment')).toBeInTheDocument();
    expect(screen.getByText('2023-01-01')).toBeInTheDocument();
  });

  it('Displays N/A For Missing Item', () => {
    const transactionWithoutItem: Transaction = {
      ...mockTransaction,
      item: undefined,
    };

    render(
      <table>
        <tbody>
          <TransactionTableRow transaction={transactionWithoutItem} />
        </tbody>
      </table>
    );

    const cells = screen.getAllByText('N/A');
    expect(cells.length).toBeGreaterThan(0);
  });

  it('Displays N/A For Missing Price', () => {
    const transactionWithoutPrice: Transaction = {
      ...mockTransaction,
      price: undefined,
    };

    render(
      <table>
        <tbody>
          <TransactionTableRow transaction={transactionWithoutPrice} />
        </tbody>
      </table>
    );

    expect(screen.getByText('$N/A')).toBeInTheDocument();
  });

  it('Does Not Display Actions Without Handlers', () => {
    render(
      <table>
        <tbody>
          <TransactionTableRow transaction={mockTransaction} />
        </tbody>
      </table>
    );

    expect(screen.queryByLabelText('Approve match')).not.toBeInTheDocument();
    expect(screen.queryByLabelText('Reject match')).not.toBeInTheDocument();
  });

  it('Displays Actions When Handlers Provided', () => {
    render(
      <table>
        <tbody>
          <TransactionTableRow
            transaction={mockTransaction}
            onApprove={mockOnApprove}
            onReject={mockOnReject}
          />
        </tbody>
      </table>
    );

    expect(screen.getByLabelText('Approve match')).toBeInTheDocument();
    expect(screen.getByLabelText('Reject match')).toBeInTheDocument();
  });

  it('Calls OnApprove When Approve Button Clicked', () => {
    render(
      <table>
        <tbody>
          <TransactionTableRow
            transaction={mockTransaction}
            onApprove={mockOnApprove}
            onReject={mockOnReject}
          />
        </tbody>
      </table>
    );

    const approveButton = screen.getByLabelText('Approve match');
    fireEvent.click(approveButton);

    expect(mockOnApprove).toHaveBeenCalledTimes(1);
  });

  it('Calls OnReject When Reject Button Clicked', () => {
    render(
      <table>
        <tbody>
          <TransactionTableRow
            transaction={mockTransaction}
            onApprove={mockOnApprove}
            onReject={mockOnReject}
          />
        </tbody>
      </table>
    );

    const rejectButton = screen.getByLabelText('Reject match');
    fireEvent.click(rejectButton);

    expect(mockOnReject).toHaveBeenCalledTimes(1);
  });

  it('Displays Action Icons', () => {
    const { container } = render(
      <table>
        <tbody>
          <TransactionTableRow
            transaction={mockTransaction}
            onApprove={mockOnApprove}
            onReject={mockOnReject}
          />
        </tbody>
      </table>
    );

    const icons = container.querySelectorAll('svg');
    expect(icons.length).toBe(2);
  });

  it('Displays Edit And Delete Actions When Handlers Provided', () => {
    render(
      <table>
        <tbody>
          <TransactionTableRow
            transaction={mockTransaction}
            onEdit={mockOnEdit}
            onDelete={mockOnDelete}
          />
        </tbody>
      </table>
    );

    expect(screen.getByLabelText('Edit transaction')).toBeInTheDocument();
    expect(screen.getByLabelText('Delete transaction')).toBeInTheDocument();
  });

  it('Calls OnEdit When Edit Button Clicked', () => {
    render(
      <table>
        <tbody>
          <TransactionTableRow
            transaction={mockTransaction}
            onEdit={mockOnEdit}
            onDelete={mockOnDelete}
          />
        </tbody>
      </table>
    );

    const editButton = screen.getByLabelText('Edit transaction');
    fireEvent.click(editButton);

    expect(mockOnEdit).toHaveBeenCalledTimes(1);
    expect(mockOnEdit).toHaveBeenCalledWith(mockTransaction);
  });

  it('Calls OnDelete When Delete Button Clicked', () => {
    render(
      <table>
        <tbody>
          <TransactionTableRow
            transaction={mockTransaction}
            onEdit={mockOnEdit}
            onDelete={mockOnDelete}
          />
        </tbody>
      </table>
    );

    const deleteButton = screen.getByLabelText('Delete transaction');
    fireEvent.click(deleteButton);

    expect(mockOnDelete).toHaveBeenCalledTimes(1);
    expect(mockOnDelete).toHaveBeenCalledWith(mockTransaction);
  });

  it('Displays All Action Icons When All Handlers Provided', () => {
    const { container } = render(
      <table>
        <tbody>
          <TransactionTableRow
            transaction={mockTransaction}
            onApprove={mockOnApprove}
            onReject={mockOnReject}
            onEdit={mockOnEdit}
            onDelete={mockOnDelete}
          />
        </tbody>
      </table>
    );

    const icons = container.querySelectorAll('svg');
    expect(icons.length).toBe(4);
  });
});
