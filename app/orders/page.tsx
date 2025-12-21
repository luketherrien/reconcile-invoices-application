'use client';

import { useEffect, useState, useMemo } from 'react';
import { Box, Container, Alert, SxProps, Theme } from '@mui/material';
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
import OrderTableFilters from '../components/order-table-filters';
import OrderTable from '../components/order-table';
import NavigationBar from '../components/navigation-bar';
import LoadingSpinner from '../components/loading-spinner';
import { DEFAULT_ROWS_PER_PAGE } from '../constants/pagination';

const errorContainerStyles: SxProps<Theme> = {
  mt: 4,
};

const contentContainerStyles: SxProps<Theme> = {
  mt: 3,
  mb: 3,
};

export default function OrdersPage() {
  const [matches, setMatches] = useState<OrderMatch[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reviewState, setReviewState] = useState<ReviewStateEntry[]>([]);
  const [selectedMethod, setSelectedMethod] = useState<'all' | Method>('all');
  const [minConfidence, setMinConfidence] = useState<number>(0);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(DEFAULT_ROWS_PER_PAGE);

  useEffect(() => {
    async function loadDataAndMatch() {
      try {
        const ordersResponse = await fetch('/data/orders.json');
        const transactionsResponse = await fetch('/data/transactions.json');

        const orders: Order[] = await ordersResponse.json();
        const transactions: Transaction[] = await transactionsResponse.json();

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

        const allMatches: OrderMatch[] = orders.map((order) => {
          const exactMatch = exactMatches.find((m) => m.order.orderId === order.orderId);
          const fuzzyMatch = fuzzyMatches.find((m) => m.order.orderId === order.orderId);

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

          return {
            order,
            groups,
            status: Status.PendingReview,
          };
        });

        setMatches(allMatches);
        setLoading(false);
      } catch (error) {
        console.error('Error loading orders:', error);
        setError('Failed to load order data. Please refresh the page.');
        setLoading(false);
      }
    }

    loadDataAndMatch();
  }, [reviewState]);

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
    console.log('Approved:', match, transaction);
  };

  const handleReject = (match: OrderMatch, transaction: Transaction) => {
    const transactionId = `${transaction.orderId}:${transaction.customer}:${transaction.txnType}`;
    const newEntry: ReviewStateEntry = {
      orderId: match.order.orderId,
      transactionId,
      status: Status.Rejected,
      createdAt: new Date(),
    };

    setReviewState([...reviewState, newEntry]);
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
        <OrderTableFilters
          selectedMethod={selectedMethod}
          minConfidence={minConfidence}
          onMethodChange={setSelectedMethod}
          onConfidenceChange={setMinConfidence}
        />

        <OrderTable
          matches={filteredMatches}
          page={page}
          rowsPerPage={rowsPerPage}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
          onApprove={handleApprove}
          onReject={handleReject}
        />
      </Container>
    </Box>
  );
}
