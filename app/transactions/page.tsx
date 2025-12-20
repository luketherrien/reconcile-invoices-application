'use client';

import { useEffect, useState } from 'react';
import { Box, Container, Alert, SxProps, Theme } from '@mui/material';
import { Transaction } from '../../source/types';
import NavigationBar from '../components/navigation-bar';
import TransactionTable from '../components/transaction-table';
import LoadingSpinner from '../components/loading-spinner';
import { DEFAULT_ROWS_PER_PAGE } from '../constants/pagination';

const errorContainerStyles: SxProps<Theme> = {
  mt: 4,
};

const contentContainerStyles: SxProps<Theme> = {
  mt: 3,
  mb: 3,
};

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

  if (loading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return (
      <Box>
        <NavigationBar />
        <Container sx={errorContainerStyles}>
          <Alert severity="error">{error}</Alert>
        </Container>
      </Box>
    );
  }

  return (
    <Box>
      <NavigationBar />

      <Container sx={contentContainerStyles}>
        <TransactionTable
          transactions={transactions}
          page={page}
          rowsPerPage={rowsPerPage}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      </Container>
    </Box>
  );
}
