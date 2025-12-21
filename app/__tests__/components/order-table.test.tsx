import { render, screen, fireEvent } from '@testing-library/react';
import OrderTable from '../../components/order-table';
import { OrderMatch, Method, Status } from '../../../source/types';

describe('Order Table', () => {
  const mockMatches: OrderMatch[] = [
    {
      order: {
        customer: 'Alice Johnson',
        orderId: 'ORD001',
        date: '2023-01-01',
        item: 'Widget A',
        price: 50.0,
      },
      groups: [
        {
          method: Method.Exact,
          confidence: 1.0,
          transactions: [
            {
              customer: 'Alice Johnson',
              orderId: 'ORD001',
              date: '2023-01-01',
              item: 'Widget A',
              price: 50.0,
              txnType: 'payment',
              txnAmount: 50.0,
            },
          ],
        },
      ],
      status: Status.PendingReview,
    },
    {
      order: {
        customer: 'Bob Smith',
        orderId: 'ORD002',
        date: '2023-01-02',
        item: 'Widget B',
        price: 75.0,
      },
      groups: [
        {
          method: Method.Fuzzy,
          confidence: 0.8,
          transactions: [
            {
              customer: 'Bob Smith',
              orderId: 'ORD002',
              date: '2023-01-02',
              item: 'Widget B',
              price: 75.0,
              txnType: 'payment',
              txnAmount: 75.0,
            },
          ],
        },
      ],
      status: Status.PendingReview,
    },
    {
      order: {
        customer: 'Carol White',
        orderId: 'ORD003',
        date: '2023-01-03',
        item: 'Widget C',
        price: 100.0,
      },
      groups: [
        {
          method: Method.Exact,
          confidence: 1.0,
          transactions: [
            {
              customer: 'Carol White',
              orderId: 'ORD003',
              date: '2023-01-03',
              item: 'Widget C',
              price: 100.0,
              txnType: 'payment',
              txnAmount: 100.0,
            },
          ],
        },
      ],
      status: Status.PendingReview,
    },
  ];

  const mockOnPageChange = jest.fn();
  const mockOnRowsPerPageChange = jest.fn();
  const mockOnApprove = jest.fn();
  const mockOnReject = jest.fn();
  const mockOnAddOrder = jest.fn();
  const mockOnEditOrder = jest.fn();
  const mockOnDeleteOrder = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('Renders Table Headers', () => {
    render(
      <OrderTable
        matches={mockMatches}
        reviewStateEntries={[]}
        page={0}
        rowsPerPage={10}
        onPageChange={mockOnPageChange}
        onRowsPerPageChange={mockOnRowsPerPageChange}
        onApprove={mockOnApprove}
        onReject={mockOnReject}
        onAddOrder={mockOnAddOrder}
        onEditOrder={mockOnEditOrder}
        onDeleteOrder={mockOnDeleteOrder}
      />
    );

    expect(screen.getByText('Order ID')).toBeInTheDocument();
    expect(screen.getByText('Customer')).toBeInTheDocument();
    expect(screen.getByText('Item')).toBeInTheDocument();
    expect(screen.getByText('Price')).toBeInTheDocument();
    expect(screen.getByText('Date')).toBeInTheDocument();
    expect(screen.getByText('Methods')).toBeInTheDocument();
    expect(screen.getByText('Confidence')).toBeInTheDocument();
  });

  it('Renders Order Rows', () => {
    render(
      <OrderTable
        matches={mockMatches}
        reviewStateEntries={[]}
        page={0}
        rowsPerPage={10}
        onPageChange={mockOnPageChange}
        onRowsPerPageChange={mockOnRowsPerPageChange}
        onApprove={mockOnApprove}
        onReject={mockOnReject}
        onAddOrder={mockOnAddOrder}
        onEditOrder={mockOnEditOrder}
        onDeleteOrder={mockOnDeleteOrder}
      />
    );

    expect(screen.getByText('ORD001')).toBeInTheDocument();
    expect(screen.getByText('ORD002')).toBeInTheDocument();
    expect(screen.getByText('ORD003')).toBeInTheDocument();
  });

  it('Displays Pagination Controls', () => {
    render(
      <OrderTable
        matches={mockMatches}
        reviewStateEntries={[]}
        page={0}
        rowsPerPage={10}
        onPageChange={mockOnPageChange}
        onRowsPerPageChange={mockOnRowsPerPageChange}
        onApprove={mockOnApprove}
        onReject={mockOnReject}
        onAddOrder={mockOnAddOrder}
        onEditOrder={mockOnEditOrder}
        onDeleteOrder={mockOnDeleteOrder}
      />
    );

    expect(screen.getByText('Rows per page:')).toBeInTheDocument();
    expect(screen.getByText('1–3 of 3')).toBeInTheDocument();
  });

  it('Paginates Orders Correctly', () => {
    render(
      <OrderTable
        matches={mockMatches}
        reviewStateEntries={[]}
        page={0}
        rowsPerPage={5}
        onPageChange={mockOnPageChange}
        onRowsPerPageChange={mockOnRowsPerPageChange}
        onApprove={mockOnApprove}
        onReject={mockOnReject}
        onAddOrder={mockOnAddOrder}
        onEditOrder={mockOnEditOrder}
        onDeleteOrder={mockOnDeleteOrder}
      />
    );

    expect(screen.getByText('ORD001')).toBeInTheDocument();
    expect(screen.getByText('ORD002')).toBeInTheDocument();
    expect(screen.getByText('ORD003')).toBeInTheDocument();
  });

  it('Shows Second Page Of Orders', () => {
    const manyMatches: OrderMatch[] = Array.from({ length: 12 }, (_, i) => ({
      order: {
        customer: `Customer ${i + 1}`,
        orderId: `ORD${String(i + 1).padStart(3, '0')}`,
        date: '2023-01-01',
        item: `Widget ${i + 1}`,
        price: 50.0,
      },
      groups: [
        {
          method: Method.Exact,
          confidence: 1.0,
          transactions: [
            {
              customer: `Customer ${i + 1}`,
              orderId: `ORD${String(i + 1).padStart(3, '0')}`,
              date: '2023-01-01',
              item: `Widget ${i + 1}`,
              price: 50.0,
              txnType: 'payment',
              txnAmount: 50.0,
            },
          ],
        },
      ],
      status: Status.PendingReview,
    }));

    render(
      <OrderTable
        matches={manyMatches}
        reviewStateEntries={[]}
        page={1}
        rowsPerPage={5}
        onPageChange={mockOnPageChange}
        onRowsPerPageChange={mockOnRowsPerPageChange}
        onApprove={mockOnApprove}
        onReject={mockOnReject}
        onAddOrder={mockOnAddOrder}
        onEditOrder={mockOnEditOrder}
        onDeleteOrder={mockOnDeleteOrder}
      />
    );

    expect(screen.queryByText('ORD001')).not.toBeInTheDocument();
    expect(screen.getByText('ORD006')).toBeInTheDocument();
    expect(screen.getByText('ORD010')).toBeInTheDocument();
  });

  it('Calls OnPageChange When Next Page Clicked', () => {
    const manyMatches: OrderMatch[] = Array.from({ length: 8 }, (_, i) => ({
      order: {
        customer: `Customer ${i + 1}`,
        orderId: `ORD${String(i + 1).padStart(3, '0')}`,
        date: '2023-01-01',
        item: `Widget ${i + 1}`,
        price: 50.0,
      },
      groups: [
        {
          method: Method.Exact,
          confidence: 1.0,
          transactions: [
            {
              customer: `Customer ${i + 1}`,
              orderId: `ORD${String(i + 1).padStart(3, '0')}`,
              date: '2023-01-01',
              item: `Widget ${i + 1}`,
              price: 50.0,
              txnType: 'payment',
              txnAmount: 50.0,
            },
          ],
        },
      ],
      status: Status.PendingReview,
    }));

    render(
      <OrderTable
        matches={manyMatches}
        reviewStateEntries={[]}
        page={0}
        rowsPerPage={5}
        onPageChange={mockOnPageChange}
        onRowsPerPageChange={mockOnRowsPerPageChange}
        onApprove={mockOnApprove}
        onReject={mockOnReject}
        onAddOrder={mockOnAddOrder}
        onEditOrder={mockOnEditOrder}
        onDeleteOrder={mockOnDeleteOrder}
      />
    );

    const nextButton = screen.getByLabelText('Go to next page');
    fireEvent.click(nextButton);

    expect(mockOnPageChange).toHaveBeenCalledWith(expect.anything(), 1);
  });

  it('Calls OnRowsPerPageChange When Rows Per Page Changed', () => {
    render(
      <OrderTable
        matches={mockMatches}
        reviewStateEntries={[]}
        page={0}
        rowsPerPage={10}
        onPageChange={mockOnPageChange}
        onRowsPerPageChange={mockOnRowsPerPageChange}
        onApprove={mockOnApprove}
        onReject={mockOnReject}
        onAddOrder={mockOnAddOrder}
        onEditOrder={mockOnEditOrder}
        onDeleteOrder={mockOnDeleteOrder}
      />
    );

    const select = screen.getByRole('combobox');
    fireEvent.mouseDown(select);

    const option25 = screen.getByRole('option', { name: '25' });
    fireEvent.click(option25);

    expect(mockOnRowsPerPageChange).toHaveBeenCalled();
  });

  it('Renders Empty State With No Orders', () => {
    render(
      <OrderTable
        matches={[]}
        reviewStateEntries={[]}
        page={0}
        rowsPerPage={10}
        onPageChange={mockOnPageChange}
        onRowsPerPageChange={mockOnRowsPerPageChange}
        onApprove={mockOnApprove}
        onReject={mockOnReject}
        onAddOrder={mockOnAddOrder}
        onEditOrder={mockOnEditOrder}
        onDeleteOrder={mockOnDeleteOrder}
      />
    );

    expect(screen.getByText('No orders match the current filters')).toBeInTheDocument();
    expect(screen.getByText('Try adjusting your filter settings')).toBeInTheDocument();
  });

  it('Empty State Does Not Show Table', () => {
    render(
      <OrderTable
        matches={[]}
        reviewStateEntries={[]}
        page={0}
        rowsPerPage={10}
        onPageChange={mockOnPageChange}
        onRowsPerPageChange={mockOnRowsPerPageChange}
        onApprove={mockOnApprove}
        onReject={mockOnReject}
        onAddOrder={mockOnAddOrder}
        onEditOrder={mockOnEditOrder}
        onDeleteOrder={mockOnDeleteOrder}
      />
    );

    expect(screen.queryByText('Order ID')).not.toBeInTheDocument();
    expect(screen.queryByText('Customer')).not.toBeInTheDocument();
  });

  it('Displays Correct Row Count', () => {
    render(
      <OrderTable
        matches={mockMatches}
        reviewStateEntries={[]}
        page={0}
        rowsPerPage={10}
        onPageChange={mockOnPageChange}
        onRowsPerPageChange={mockOnRowsPerPageChange}
        onApprove={mockOnApprove}
        onReject={mockOnReject}
        onAddOrder={mockOnAddOrder}
        onEditOrder={mockOnEditOrder}
        onDeleteOrder={mockOnDeleteOrder}
      />
    );

    expect(screen.getByText('1–3 of 3')).toBeInTheDocument();
  });

  it('Passes OnApprove To Order Rows', () => {
    render(
      <OrderTable
        matches={mockMatches}
        reviewStateEntries={[]}
        page={0}
        rowsPerPage={10}
        onPageChange={mockOnPageChange}
        onRowsPerPageChange={mockOnRowsPerPageChange}
        onApprove={mockOnApprove}
        onReject={mockOnReject}
        onAddOrder={mockOnAddOrder}
        onEditOrder={mockOnEditOrder}
        onDeleteOrder={mockOnDeleteOrder}
      />
    );

    // Expand first row to show transaction actions
    const expandButton = screen.getAllByLabelText('Expand row')[0];
    fireEvent.click(expandButton);

    // Find and click approve button
    const approveButtons = screen.getAllByLabelText('Approve match');
    fireEvent.click(approveButtons[0]);

    expect(mockOnApprove).toHaveBeenCalledTimes(1);
  });

  it('Passes OnReject To Order Rows', () => {
    render(
      <OrderTable
        matches={mockMatches}
        reviewStateEntries={[]}
        page={0}
        rowsPerPage={10}
        onPageChange={mockOnPageChange}
        onRowsPerPageChange={mockOnRowsPerPageChange}
        onApprove={mockOnApprove}
        onReject={mockOnReject}
        onAddOrder={mockOnAddOrder}
        onEditOrder={mockOnEditOrder}
        onDeleteOrder={mockOnDeleteOrder}
      />
    );

    // Expand first row to show transaction actions
    const expandButton = screen.getAllByLabelText('Expand row')[0];
    fireEvent.click(expandButton);

    // Find and click reject button
    const rejectButtons = screen.getAllByLabelText('Reject match');
    fireEvent.click(rejectButtons[0]);

    expect(mockOnReject).toHaveBeenCalledTimes(1);
  });
});
