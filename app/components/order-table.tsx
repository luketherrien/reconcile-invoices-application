import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  TablePagination,
  Typography,
  SxProps,
  Theme,
} from '@mui/material';
import { OrderMatch, Transaction } from '../../source/types';
import OrderTableRow from './order-table-row';
import { ROWS_PER_PAGE_OPTIONS } from '../constants/pagination';

interface OrderTableProps {
  matches: OrderMatch[];
  page: number;
  rowsPerPage: number;
  onPageChange: (event: unknown, newPage: number) => void;
  onRowsPerPageChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  onApprove: (match: OrderMatch, transaction: Transaction) => void;
  onReject: (match: OrderMatch, transaction: Transaction) => void;
}

const emptyStatePaperStyles: SxProps<Theme> = {
  p: 4,
  textAlign: 'center',
};

const emptyStateSubtitleStyles: SxProps<Theme> = {
  mt: 1,
};

const headerRowStyles: SxProps<Theme> = {
  bgcolor: 'grey.100',
};

export default function OrderTable({
  matches,
  page,
  rowsPerPage,
  onPageChange,
  onRowsPerPageChange,
  onApprove,
  onReject,
}: OrderTableProps) {
  const paginatedMatches = matches.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  if (matches.length === 0) {
    return (
      <Paper sx={emptyStatePaperStyles}>
        <Typography variant="h6" color="text.secondary">
          No orders match the current filters
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={emptyStateSubtitleStyles}>
          Try adjusting your filter settings
        </Typography>
      </Paper>
    );
  }

  return (
    <TableContainer component={Paper}>
      <Table>
        <TableHead>
          <TableRow sx={headerRowStyles}>
            <TableCell />
            <TableCell>Order ID</TableCell>
            <TableCell>Customer</TableCell>
            <TableCell>Item</TableCell>
            <TableCell>Price</TableCell>
            <TableCell>Date</TableCell>
            <TableCell>Methods</TableCell>
            <TableCell>Confidence</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {paginatedMatches.map((match) => (
            <OrderTableRow
              key={match.order.orderId}
              orderMatch={match}
              onApprove={onApprove}
              onReject={onReject}
            />
          ))}
        </TableBody>
      </Table>
      <TablePagination
        rowsPerPageOptions={ROWS_PER_PAGE_OPTIONS}
        component="div"
        count={matches.length}
        rowsPerPage={rowsPerPage}
        page={page}
        onPageChange={onPageChange}
        onRowsPerPageChange={onRowsPerPageChange}
      />
    </TableContainer>
  );
}
