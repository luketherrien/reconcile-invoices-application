'use client';

import { useEffect, useState } from 'react';
import { Transaction } from '../../source/types';
import TransactionTable from '../components/transaction-table';
import PageLayout from '../components/page-layout';
import { DEFAULT_ROWS_PER_PAGE } from '../constants/pagination';

export default function TransactionsPage() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(DEFAULT_ROWS_PER_PAGE);

  useEffect(() => {
    async function loadTransactions() {
      try {
        const response = await fetch('/data/transactions.json');
        const data: Transaction[] = await response.json();
        setTransactions(data);
        setLoading(false);
      } catch (error) {
        console.error('Error loading transactions:', error);
        setError('Failed to load transaction data. Please refresh the page.');
        setLoading(false);
      }
    }

    loadTransactions();
  }, []);

  const handleChangePage = (_event: unknown, newPage: number) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  return (
    <PageLayout loading={loading} error={error}>
      <TransactionTable
        transactions={transactions}
        page={page}
        rowsPerPage={rowsPerPage}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
      />
    </PageLayout>
  );
}
