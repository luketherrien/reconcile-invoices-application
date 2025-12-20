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
} from '@mui/material';
import { Transaction } from '../../source/types';
import TransactionTableRow from './transaction-table-row';
import { ROWS_PER_PAGE_OPTIONS } from '../constants/pagination';

interface TransactionTableProps {
  transactions: Transaction[];
  page: number;
  rowsPerPage: number;
  onPageChange: (event: unknown, newPage: number) => void;
  onRowsPerPageChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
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
}: TransactionTableProps) {
  const paginatedTransactions = transactions.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  return (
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
          </TableRow>
        </TableHead>
        <TableBody>
          {paginatedTransactions.map((transaction, index) => (
            <TransactionTableRow key={index} transaction={transaction} />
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
  );
}
