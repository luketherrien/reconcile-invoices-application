import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  TablePagination,
  SxProps,
  Theme,
  Fab,
  Tooltip,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import { Transaction } from '../../source/types';
import TransactionTableRow from './transaction-table-row';
import { ROWS_PER_PAGE_OPTIONS } from '../constants/pagination';

const fabStyles: SxProps<Theme> = {
  position: 'fixed',
  bottom: 16,
  right: 16,
};

interface TransactionTableProps {
  transactions: Transaction[];
  page: number;
  rowsPerPage: number;
  onPageChange: (event: unknown, newPage: number) => void;
  onRowsPerPageChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  onAddTransaction: () => void;
  onEditTransaction: (transaction: Transaction) => void;
  onDeleteTransaction: (transaction: Transaction) => void;
}

const headerRowStyles: SxProps<Theme> = {
  bgcolor: 'grey.100',
};

export default function TransactionTable({
  transactions,
  page,
  rowsPerPage,
  onPageChange,
  onRowsPerPageChange,
  onAddTransaction,
  onEditTransaction,
  onDeleteTransaction,
}: TransactionTableProps) {
  const paginatedTransactions = transactions.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  return (
    <>
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow sx={headerRowStyles}>
              <TableCell>Order ID</TableCell>
              <TableCell>Customer</TableCell>
              <TableCell>Item</TableCell>
              <TableCell>Price</TableCell>
              <TableCell>Type</TableCell>
              <TableCell>Amount</TableCell>
              <TableCell>Date</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {paginatedTransactions.map((transaction, index) => (
              <TransactionTableRow
                key={index}
                transaction={transaction}
                onEdit={onEditTransaction}
                onDelete={onDeleteTransaction}
              />
            ))}
          </TableBody>
        </Table>
        <TablePagination
          rowsPerPageOptions={ROWS_PER_PAGE_OPTIONS}
          component="div"
          count={transactions.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={onPageChange}
          onRowsPerPageChange={onRowsPerPageChange}
        />
      </TableContainer>
      <Tooltip title="Add new transaction" placement="left">
        <Fab color="primary" aria-label="add transaction" sx={fabStyles} onClick={onAddTransaction}>
          <AddIcon />
        </Fab>
      </Tooltip>
    </>
  );
}
