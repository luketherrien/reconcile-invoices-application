import { render, screen, fireEvent } from '@testing-library/react';
import TransactionTable from '../../components/transaction-table';
import { Transaction } from '../../../source/types';

describe('Transaction Table', () => {
  const mockTransactions: Transaction[] = [
    {
      customer: 'Alice Johnson',
      orderId: 'ORD001',
      date: '2023-01-01',
      item: 'Widget A',
      price: 50.0,
      txnType: 'payment',
      txnAmount: 50.0,
    },
    {
      customer: 'Bob Smith',
      orderId: 'ORD002',
      date: '2023-01-02',
      item: 'Widget B',
      price: 75.0,
      txnType: 'refund',
      txnAmount: 75.0,
    },
    {
      customer: 'Carol White',
      orderId: 'ORD003',
      date: '2023-01-03',
      item: 'Widget C',
      price: 100.0,
      txnType: 'payment',
      txnAmount: 100.0,
    },
  ];

  const mockOnPageChange = jest.fn();
  const mockOnRowsPerPageChange = jest.fn();
  const mockOnAddTransaction = jest.fn();
  const mockOnEditTransaction = jest.fn();
  const mockOnDeleteTransaction = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('Renders Table Headers', () => {
    render(
      <TransactionTable
        transactions={mockTransactions}
        page={0}
        rowsPerPage={10}
        onPageChange={mockOnPageChange}
        onRowsPerPageChange={mockOnRowsPerPageChange}
        onAddTransaction={mockOnAddTransaction}
        onEditTransaction={mockOnEditTransaction}
        onDeleteTransaction={mockOnDeleteTransaction}
      />
    );

    expect(screen.getByText('Customer')).toBeInTheDocument();
    expect(screen.getByText('Order ID')).toBeInTheDocument();
    expect(screen.getByText('Item')).toBeInTheDocument();
    expect(screen.getByText('Price')).toBeInTheDocument();
    expect(screen.getByText('Type')).toBeInTheDocument();
    expect(screen.getByText('Amount')).toBeInTheDocument();
    expect(screen.getByText('Date')).toBeInTheDocument();
  });

  it('Renders Transaction Rows', () => {
    render(
      <TransactionTable
        transactions={mockTransactions}
        page={0}
        rowsPerPage={10}
        onPageChange={mockOnPageChange}
        onRowsPerPageChange={mockOnRowsPerPageChange}
        onAddTransaction={mockOnAddTransaction}
        onEditTransaction={mockOnEditTransaction}
        onDeleteTransaction={mockOnDeleteTransaction}
      />
    );

    expect(screen.getByText('Alice Johnson')).toBeInTheDocument();
    expect(screen.getByText('Bob Smith')).toBeInTheDocument();
    expect(screen.getByText('Carol White')).toBeInTheDocument();
  });

  it('Displays Pagination Controls', () => {
    render(
      <TransactionTable
        transactions={mockTransactions}
        page={0}
        rowsPerPage={10}
        onPageChange={mockOnPageChange}
        onRowsPerPageChange={mockOnRowsPerPageChange}
        onAddTransaction={mockOnAddTransaction}
        onEditTransaction={mockOnEditTransaction}
        onDeleteTransaction={mockOnDeleteTransaction}
      />
    );

    expect(screen.getByText('Rows per page:')).toBeInTheDocument();
    expect(screen.getByText('1–3 of 3')).toBeInTheDocument();
  });

  it('Paginates Transactions Correctly', () => {
    render(
      <TransactionTable
        transactions={mockTransactions}
        page={0}
        rowsPerPage={5}
        onPageChange={mockOnPageChange}
        onRowsPerPageChange={mockOnRowsPerPageChange}
        onAddTransaction={mockOnAddTransaction}
        onEditTransaction={mockOnEditTransaction}
        onDeleteTransaction={mockOnDeleteTransaction}
      />
    );

    expect(screen.getByText('Alice Johnson')).toBeInTheDocument();
    expect(screen.getByText('Bob Smith')).toBeInTheDocument();
    expect(screen.getByText('Carol White')).toBeInTheDocument();
  });

  it('Shows Second Page Of Transactions', () => {
    const manyTransactions: Transaction[] = Array.from({ length: 12 }, (_, i) => ({
      customer: `Customer ${i + 1}`,
      orderId: `ORD${String(i + 1).padStart(3, '0')}`,
      date: '2023-01-01',
      item: `Widget ${i + 1}`,
      price: 50.0,
      txnType: 'payment',
      txnAmount: 50.0,
    }));

    render(
      <TransactionTable
        transactions={manyTransactions}
        page={1}
        rowsPerPage={5}
        onPageChange={mockOnPageChange}
        onRowsPerPageChange={mockOnRowsPerPageChange}
        onAddTransaction={mockOnAddTransaction}
        onEditTransaction={mockOnEditTransaction}
        onDeleteTransaction={mockOnDeleteTransaction}
      />
    );

    expect(screen.queryByText('Customer 1')).not.toBeInTheDocument();
    expect(screen.getByText('Customer 6')).toBeInTheDocument();
    expect(screen.getByText('Customer 10')).toBeInTheDocument();
  });

  it('Calls OnPageChange When Next Page Clicked', () => {
    const manyTransactions: Transaction[] = Array.from({ length: 8 }, (_, i) => ({
      customer: `Customer ${i + 1}`,
      orderId: `ORD${String(i + 1).padStart(3, '0')}`,
      date: '2023-01-01',
      item: `Widget ${i + 1}`,
      price: 50.0,
      txnType: 'payment',
      txnAmount: 50.0,
    }));

    render(
      <TransactionTable
        transactions={manyTransactions}
        page={0}
        rowsPerPage={5}
        onPageChange={mockOnPageChange}
        onRowsPerPageChange={mockOnRowsPerPageChange}
        onAddTransaction={mockOnAddTransaction}
        onEditTransaction={mockOnEditTransaction}
        onDeleteTransaction={mockOnDeleteTransaction}
      />
    );

    const nextButton = screen.getByLabelText('Go to next page');
    fireEvent.click(nextButton);

    expect(mockOnPageChange).toHaveBeenCalledWith(expect.anything(), 1);
  });

  it('Calls OnRowsPerPageChange When Rows Per Page Changed', () => {
    render(
      <TransactionTable
        transactions={mockTransactions}
        page={0}
        rowsPerPage={10}
        onPageChange={mockOnPageChange}
        onRowsPerPageChange={mockOnRowsPerPageChange}
        onAddTransaction={mockOnAddTransaction}
        onEditTransaction={mockOnEditTransaction}
        onDeleteTransaction={mockOnDeleteTransaction}
      />
    );

    const select = screen.getByRole('combobox');
    fireEvent.mouseDown(select);

    const option25 = screen.getByRole('option', { name: '25' });
    fireEvent.click(option25);

    expect(mockOnRowsPerPageChange).toHaveBeenCalled();
  });

  it('Renders Empty Table With No Transactions', () => {
    render(
      <TransactionTable
        transactions={[]}
        page={0}
        rowsPerPage={10}
        onPageChange={mockOnPageChange}
        onRowsPerPageChange={mockOnRowsPerPageChange}
        onAddTransaction={mockOnAddTransaction}
        onEditTransaction={mockOnEditTransaction}
        onDeleteTransaction={mockOnDeleteTransaction}
      />
    );

    expect(screen.getByText('Customer')).toBeInTheDocument();
    expect(screen.getByText('0–0 of 0')).toBeInTheDocument();
  });

  it('Displays Correct Row Count', () => {
    render(
      <TransactionTable
        transactions={mockTransactions}
        page={0}
        rowsPerPage={10}
        onPageChange={mockOnPageChange}
        onRowsPerPageChange={mockOnRowsPerPageChange}
        onAddTransaction={mockOnAddTransaction}
        onEditTransaction={mockOnEditTransaction}
        onDeleteTransaction={mockOnDeleteTransaction}
      />
    );

    expect(screen.getByText('1–3 of 3')).toBeInTheDocument();
  });
});
