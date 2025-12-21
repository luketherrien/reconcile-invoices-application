'use client';

import { useEffect, useState } from 'react';
import { Transaction } from '../../source/types';
import { localStorageService } from '../../source/services/local-storage-service';
import TransactionTable from '../components/transaction-table';
import PageLayout from '../components/page-layout';
import TransactionDialog from '../components/transaction-dialog';
import { DEFAULT_ROWS_PER_PAGE } from '../constants/pagination';

export default function TransactionsPage() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(DEFAULT_ROWS_PER_PAGE);

  const [transactionDialogOpen, setTransactionDialogOpen] = useState(false);
  const [selectedTransaction, setSelectedTransaction] = useState<Transaction | null>(null);

  useEffect(() => {
    async function loadTransactions() {
      try {
        const data = await localStorageService.loadTransactions();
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

  const handleSaveTransaction = (transaction: Transaction, oldTransaction?: Transaction) => {
    let updatedTransactions: Transaction[];

    if (oldTransaction) {
      updatedTransactions = transactions.map((existingTransaction) =>
        existingTransaction === oldTransaction ? transaction : existingTransaction
      );
    } else {
      updatedTransactions = [...transactions, transaction];
    }

    setTransactions(updatedTransactions);
    localStorageService.saveTransactions(updatedTransactions);
    window.dispatchEvent(new CustomEvent('transactions-updated'));
  };

  const handleDeleteTransaction = (transaction: Transaction) => {
    const updatedTransactions = transactions.filter((existingTransaction) => existingTransaction !== transaction);
    setTransactions(updatedTransactions);
    localStorageService.saveTransactions(updatedTransactions);
    window.dispatchEvent(new CustomEvent('transactions-updated'));
  };

  return (
    <>
      <PageLayout loading={loading} error={error}>
        <TransactionTable
          transactions={transactions}
          page={page}
          rowsPerPage={rowsPerPage}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
          onAddTransaction={() => {
            setSelectedTransaction(null);
            setTransactionDialogOpen(true);
          }}
          onEditTransaction={(transaction) => {
            setSelectedTransaction(transaction);
            setTransactionDialogOpen(true);
          }}
          onDeleteTransaction={handleDeleteTransaction}
        />
      </PageLayout>

      <TransactionDialog
        key={selectedTransaction ? `${selectedTransaction.orderId}-${selectedTransaction.txnType}` : 'new'}
        open={transactionDialogOpen}
        transaction={selectedTransaction}
        onSave={handleSaveTransaction}
        onCancel={() => {
          setTransactionDialogOpen(false);
          setSelectedTransaction(null);
        }}
      />
    </>
  );
}
