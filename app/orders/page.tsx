'use client';

import { useEffect, useState, useMemo } from 'react';
import { Box, LinearProgress } from '@mui/material';
import {
  Order,
  Transaction,
  OrderMatch,
  MethodMatch,
  ReviewStateEntry,
  Method,
  Status,
} from '../../source/types';
import { ExactMatcher } from '../../source/services/exact-matcher';
import { FuzzyMatcher } from '../../source/services/fuzzy-matcher';
import { LLMMatcher } from '../../source/services/llm-matcher';
import { localStorageService } from '../../source/services/local-storage-service';
import OrderTableFilters from '../components/order-table-filters';
import OrderTable from '../components/order-table';
import PageLayout from '../components/page-layout';
import OrderDialog from '../components/order-dialog';
import { DEFAULT_ROWS_PER_PAGE } from '../constants/pagination';

export default function OrdersPage() {
  const [matches, setMatches] = useState<OrderMatch[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reviewState, setReviewState] = useState<ReviewStateEntry[]>([]);
  const [selectedMethod, setSelectedMethod] = useState<'all' | Method>('all');
  const [minConfidence, setMinConfidence] = useState<number>(0);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(DEFAULT_ROWS_PER_PAGE);

  const [orderDialogOpen, setOrderDialogOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [rematchTrigger, setRematchTrigger] = useState(0);
  const [llmLoading, setLlmLoading] = useState(false);

  useEffect(() => {
    async function loadData() {
      try {
        const loadedOrders = await localStorageService.loadOrders();
        const loadedTransactions = await localStorageService.loadTransactions();
        const loadedReviewState = localStorageService.loadReviewState();

        setOrders(loadedOrders);
        setTransactions(loadedTransactions);
        setReviewState(loadedReviewState);
        setLoading(false);
      } catch (error) {
        console.error('Error loading orders:', error);
        setError('Failed to load order data. Please refresh the page.');
        setLoading(false);
      }
    }

    loadData();
  }, []);

  useEffect(() => {
    if (orders.length === 0 || transactions.length === 0) {
      return;
    }

    async function runMatching() {
      try {
        const exactMatcher = new ExactMatcher();
        const fuzzyMatcher = new FuzzyMatcher();

        const exactMatches = await exactMatcher.matchOrders(
          orders,
          transactions,
          { reviewStateEntries: reviewState }
        );

        const fuzzyMatches = await fuzzyMatcher.matchOrders(
          orders,
          transactions,
          { reviewStateEntries: reviewState }
        );

        const buildMatches = (llmMatches: typeof exactMatches = []) => {
          return orders.map((order) => {
            const exactMatch = exactMatches.find((m) => m.order.orderId === order.orderId);
            const fuzzyMatch = fuzzyMatches.find((m) => m.order.orderId === order.orderId);
            const llmMatch = llmMatches.find((m) => m.order.orderId === order.orderId);

          const groups: MethodMatch[] = [];

          if (exactMatch && exactMatch.transactions.length > 0) {
            groups.push({
              method: Method.Exact,
              confidence: exactMatch.confidence,
              transactions: exactMatch.transactions,
            });
          }

          if (fuzzyMatch && fuzzyMatch.transactions.length > 0) {
            groups.push({
              method: Method.Fuzzy,
              confidence: fuzzyMatch.confidence,
              transactions: fuzzyMatch.transactions,
            });
          }

          if (llmMatch && llmMatch.transactions.length > 0) {
            groups.push({
              method: Method.LLM,
              confidence: llmMatch.confidence,
              transactions: llmMatch.transactions,
            });
          }

          let overallStatus = Status.PendingReview;

          const allTransactions = groups.flatMap((group) => group.transactions);
          if (allTransactions.length > 0) {
            const transactionStatuses = allTransactions.map((transaction) => {
              const transactionId = `${transaction.orderId}:${transaction.customer}:${transaction.txnType}`;
              const reviewEntry = reviewState.find(
                (entry) => entry.orderId === order.orderId && entry.transactionId === transactionId
              );
              return reviewEntry?.status || Status.PendingReview;
            });

            const allApproved = transactionStatuses.every((status) => status === Status.Approved);
            const allRejected = transactionStatuses.every((status) => status === Status.Rejected);

            if (allApproved) {
              overallStatus = Status.Approved;
            } else if (allRejected) {
              overallStatus = Status.Rejected;
            }
          }

            return {
              order,
              groups,
              status: overallStatus,
            };
          });
        };

        setMatches(buildMatches());

        const llmMatcher = new LLMMatcher();
        setLlmLoading(true);
        llmMatcher.matchOrders(
          orders,
          transactions,
          { reviewStateEntries: reviewState }
        ).then((llmMatches) => {
          setMatches(buildMatches(llmMatches));
        }).catch((llmError) => {
          console.warn('LLM matching failed (this is expected if API not configured):', llmError);
        }).finally(() => {
          setLlmLoading(false);
        });
      } catch (error) {
        console.error('Error running matching:', error);
      }
    }

    runMatching();
  }, [orders, transactions, reviewState, rematchTrigger]);

  useEffect(() => {
    const handleTransactionsUpdate = () => {
      setRematchTrigger((prev) => prev + 1);
    };

    window.addEventListener('transactions-updated', handleTransactionsUpdate);
    return () => {
      window.removeEventListener('transactions-updated', handleTransactionsUpdate);
    };
  }, []);

  const filteredMatches = useMemo(() => {
    return matches
      .map((match) => {
        const filteredGroups = match.groups.filter((group) => {
          const methodFilter =
            selectedMethod === 'all' || group.method === selectedMethod;
          const confidenceFilter = group.confidence >= minConfidence / 100;
          return methodFilter && confidenceFilter;
        });

        return {
          ...match,
          groups: filteredGroups,
        };
      })
      .filter((match, index) => {
        const originalMatch = matches[index];
        const hadMatchesOriginally = originalMatch.groups.length > 0;

        if (!hadMatchesOriginally) return true;

        return match.groups.length > 0;
      });
  }, [matches, selectedMethod, minConfidence]);

  const handleChangePage = (_event: unknown, newPage: number) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handleApprove = (match: OrderMatch, transaction: Transaction) => {
    const transactionId = `${transaction.orderId}:${transaction.customer}:${transaction.txnType}`;

    const filteredReviewState = reviewState.filter(
      (entry) => !(entry.orderId === match.order.orderId && entry.transactionId === transactionId)
    );

    const newEntry: ReviewStateEntry = {
      orderId: match.order.orderId,
      transactionId,
      status: Status.Approved,
      createdAt: new Date(),
    };

    const updatedReviewState = [...filteredReviewState, newEntry];
    setReviewState(updatedReviewState);
    localStorageService.saveReviewState(updatedReviewState);
  };

  const handleReject = (match: OrderMatch, transaction: Transaction) => {
    const transactionId = `${transaction.orderId}:${transaction.customer}:${transaction.txnType}`;

    const filteredReviewState = reviewState.filter(
      (entry) => !(entry.orderId === match.order.orderId && entry.transactionId === transactionId)
    );

    const reviewEntry: ReviewStateEntry = {
      orderId: match.order.orderId,
      transactionId,
      status: Status.Rejected,
      createdAt: new Date(),
    };

    const updatedReviewState = [...filteredReviewState, reviewEntry];
    setReviewState(updatedReviewState);
    localStorageService.saveReviewState(updatedReviewState);
  };

  const handleSaveOrder = (order: Order, oldOrder?: Order) => {
    if (oldOrder) {
      const updatedOrders = orders.map((existingOrder) =>
        existingOrder.orderId === oldOrder.orderId ? order : existingOrder
      );
      setOrders(updatedOrders);
      localStorageService.saveOrders(updatedOrders);

      if (oldOrder.orderId !== order.orderId) {
        const updatedReviewState = reviewState.map((entry) =>
          entry.orderId === oldOrder.orderId
            ? { ...entry, orderId: order.orderId }
            : entry
        );
        setReviewState(updatedReviewState);
        localStorageService.saveReviewState(updatedReviewState);
      }
    } else {
      const updatedOrders = [...orders, order];
      setOrders(updatedOrders);
      localStorageService.saveOrders(updatedOrders);
    }
  };

  const handleDeleteOrder = (order: Order) => {
    const updatedOrders = orders.filter((existingOrder) => existingOrder.orderId !== order.orderId);
    setOrders(updatedOrders);
    localStorageService.saveOrders(updatedOrders);

    const updatedReviewState = reviewState.filter((entry) => entry.orderId !== order.orderId);
    setReviewState(updatedReviewState);
    localStorageService.saveReviewState(updatedReviewState);
  };

  return (
    <>
      {llmLoading && (
        <Box sx={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 9999 }}>
          <LinearProgress />
        </Box>
      )}
      <PageLayout loading={loading} error={error}>
        <OrderTableFilters
          selectedMethod={selectedMethod}
          minConfidence={minConfidence}
          onMethodChange={setSelectedMethod}
          onConfidenceChange={setMinConfidence}
        />

        <OrderTable
          matches={filteredMatches}
          reviewStateEntries={reviewState}
          page={page}
          rowsPerPage={rowsPerPage}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
          onApprove={handleApprove}
          onReject={handleReject}
          onAddOrder={() => {
            setSelectedOrder(null);
            setOrderDialogOpen(true);
          }}
          onEditOrder={(order) => {
            setSelectedOrder(order);
            setOrderDialogOpen(true);
          }}
          onDeleteOrder={handleDeleteOrder}
        />
      </PageLayout>

      <OrderDialog
        key={selectedOrder?.orderId || 'new'}
        open={orderDialogOpen}
        order={selectedOrder}
        existingOrderIds={orders.map((o) => o.orderId)}
        onSave={handleSaveOrder}
        onCancel={() => {
          setOrderDialogOpen(false);
          setSelectedOrder(null);
        }}
      />
    </>
  );
}
