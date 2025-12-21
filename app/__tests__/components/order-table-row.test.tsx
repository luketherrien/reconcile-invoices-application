import { render, screen, fireEvent } from '@testing-library/react';
import OrderTableRow from '../../components/order-table-row';
import { OrderMatch, Method, Status } from '../../../source/types';

describe('Order Table Row', () => {
  const mockOnApprove = jest.fn();
  const mockOnReject = jest.fn();
  const mockOnEdit = jest.fn();
  const mockOnDelete = jest.fn();

  const mockOrderMatch: OrderMatch = {
    order: {
      customer: 'Test Customer',
      orderId: 'TEST123',
      date: '2023-01-01',
      item: 'Test Item',
      price: 100.0,
    },
    groups: [
      {
        method: Method.Exact,
        confidence: 1.0,
        transactions: [
          {
            customer: 'Test Customer',
            orderId: 'TEST123',
            date: '2023-01-01',
            item: 'Test Item',
            price: 100.0,
            txnType: 'payment',
            txnAmount: 100.0,
          },
        ],
      },
    ],
    status: Status.PendingReview,
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('Displays Order Information', () => {
    render(
      <table>
        <tbody>
          <OrderTableRow
            orderMatch={mockOrderMatch}
            reviewStateEntries={[]}
            onApprove={mockOnApprove}
            onReject={mockOnReject}
            onEdit={mockOnEdit}
            onDelete={mockOnDelete}
          />
        </tbody>
      </table>
    );

    expect(screen.getByText('TEST123')).toBeInTheDocument();
    expect(screen.getByText('Test Customer')).toBeInTheDocument();
    expect(screen.getByText('Test Item')).toBeInTheDocument();
    expect(screen.getByText('$100.00')).toBeInTheDocument();
  });

  it('Shows Expand Button', () => {
    render(
      <table>
        <tbody>
          <OrderTableRow
            orderMatch={mockOrderMatch}
            reviewStateEntries={[]}
            onApprove={mockOnApprove}
            onReject={mockOnReject}
            onEdit={mockOnEdit}
            onDelete={mockOnDelete}
          />
        </tbody>
      </table>
    );

    const expandButton = screen.getByLabelText('Expand row');
    expect(expandButton).toBeInTheDocument();
  });

  it('Expands Row When Expand Button Clicked', () => {
    render(
      <table>
        <tbody>
          <OrderTableRow
            orderMatch={mockOrderMatch}
            reviewStateEntries={[]}
            onApprove={mockOnApprove}
            onReject={mockOnReject}
            onEdit={mockOnEdit}
            onDelete={mockOnDelete}
          />
        </tbody>
      </table>
    );

    const expandButton = screen.getByLabelText('Expand row');
    fireEvent.click(expandButton);

    expect(screen.getByLabelText('Collapse row')).toBeInTheDocument();
  });

  it('Displays Method Chips', () => {
    render(
      <table>
        <tbody>
          <OrderTableRow
            orderMatch={mockOrderMatch}
            reviewStateEntries={[]}
            onApprove={mockOnApprove}
            onReject={mockOnReject}
            onEdit={mockOnEdit}
            onDelete={mockOnDelete}
          />
        </tbody>
      </table>
    );

    expect(screen.getByText('Exact')).toBeInTheDocument();
  });

  it('Displays Confidence Chips', () => {
    render(
      <table>
        <tbody>
          <OrderTableRow
            orderMatch={mockOrderMatch}
            reviewStateEntries={[]}
            onApprove={mockOnApprove}
            onReject={mockOnReject}
            onEdit={mockOnEdit}
            onDelete={mockOnDelete}
          />
        </tbody>
      </table>
    );

    expect(screen.getByText('100%')).toBeInTheDocument();
  });

  it('Shows No Matches For Order Without Matches', () => {
    const noMatchOrder: OrderMatch = {
      ...mockOrderMatch,
      groups: [],
    };

    render(
      <table>
        <tbody>
          <OrderTableRow
            orderMatch={noMatchOrder}
            reviewStateEntries={[]}
            onApprove={mockOnApprove}
            onReject={mockOnReject}
            onEdit={mockOnEdit}
            onDelete={mockOnDelete}
          />
        </tbody>
      </table>
    );

    expect(screen.getByText('No matches')).toBeInTheDocument();
  });

  it('Calls OnApprove When Approve Button Clicked', () => {
    render(
      <table>
        <tbody>
          <OrderTableRow
            orderMatch={mockOrderMatch}
            reviewStateEntries={[]}
            onApprove={mockOnApprove}
            onReject={mockOnReject}
            onEdit={mockOnEdit}
            onDelete={mockOnDelete}
          />
        </tbody>
      </table>
    );

    const expandButton = screen.getByLabelText('Expand row');
    fireEvent.click(expandButton);

    const approveButton = screen.getByLabelText('Approve match');
    fireEvent.click(approveButton);

    expect(mockOnApprove).toHaveBeenCalledWith(
      mockOrderMatch,
      mockOrderMatch.groups[0].transactions[0]
    );
  });

  it('Calls OnReject When Reject Button Clicked', () => {
    render(
      <table>
        <tbody>
          <OrderTableRow
            orderMatch={mockOrderMatch}
            reviewStateEntries={[]}
            onApprove={mockOnApprove}
            onReject={mockOnReject}
            onEdit={mockOnEdit}
            onDelete={mockOnDelete}
          />
        </tbody>
      </table>
    );

    const expandButton = screen.getByLabelText('Expand row');
    fireEvent.click(expandButton);

    const rejectButton = screen.getByLabelText('Reject match');
    fireEvent.click(rejectButton);

    expect(mockOnReject).toHaveBeenCalledWith(
      mockOrderMatch,
      mockOrderMatch.groups[0].transactions[0]
    );
  });
});
