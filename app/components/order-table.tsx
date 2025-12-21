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
  Fab,
  Tooltip,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import { OrderMatch, Transaction, Order, ReviewStateEntry } from '../../source/types';
import OrderTableRow from './order-table-row';
import { ROWS_PER_PAGE_OPTIONS } from '../constants/pagination';

const fabStyles: SxProps<Theme> = {
  position: 'fixed',
  bottom: 16,
  right: 16,
};

interface OrderTableProps {
  matches: OrderMatch[];
  reviewStateEntries: ReviewStateEntry[];
  page: number;
  rowsPerPage: number;
  onPageChange: (event: unknown, newPage: number) => void;
  onRowsPerPageChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  onApprove: (match: OrderMatch, transaction: Transaction) => void;
  onReject: (match: OrderMatch, transaction: Transaction) => void;
  onAddOrder: () => void;
  onEditOrder: (order: Order) => void;
  onDeleteOrder: (order: Order) => void;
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
  reviewStateEntries,
  page,
  rowsPerPage,
  onPageChange,
  onRowsPerPageChange,
  onApprove,
  onReject,
  onAddOrder,
  onEditOrder,
  onDeleteOrder,
}: OrderTableProps) {
  const paginatedMatches = matches.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  if (matches.length === 0) {
    return (
      <>
        <Paper sx={emptyStatePaperStyles}>
          <Typography variant="h6" color="text.secondary">
            No orders match the current filters
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={emptyStateSubtitleStyles}>
            Try adjusting your filter settings
          </Typography>
        </Paper>
        <Tooltip title="Add new order" placement="left">
          <Fab color="primary" aria-label="add order" sx={fabStyles} onClick={onAddOrder}>
            <AddIcon />
          </Fab>
        </Tooltip>
      </>
    );
  }

  return (
    <>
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
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {paginatedMatches.map((match) => (
              <OrderTableRow
                key={match.order.orderId}
                orderMatch={match}
                reviewStateEntries={reviewStateEntries}
                onApprove={onApprove}
                onReject={onReject}
                onEdit={onEditOrder}
                onDelete={onDeleteOrder}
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
      <Tooltip title="Add new order" placement="left">
        <Fab color="primary" aria-label="add order" sx={fabStyles} onClick={onAddOrder}>
          <AddIcon />
        </Fab>
      </Tooltip>
    </>
  );
}
