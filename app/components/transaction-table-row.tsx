import { TableRow, TableCell, IconButton, Box, SxProps, Theme } from '@mui/material';
import ThumbUpOutlinedIcon from '@mui/icons-material/ThumbUpOutlined';
import ThumbDownOutlinedIcon from '@mui/icons-material/ThumbDownOutlined';
import { Transaction } from '../../source/types';

interface TransactionTableRowProps {
  transaction: Transaction;
  onApprove?: () => void;
  onReject?: () => void;
}

const actionButtonsStyles: SxProps<Theme> = {
  display: 'flex',
  gap: 1,
};

export default function TransactionTableRow({
  transaction,
  onApprove,
  onReject,
}: TransactionTableRowProps) {
  const hasActions = onApprove && onReject;

  return (
    <TableRow>
      <TableCell>{transaction.orderId}</TableCell>
      <TableCell>{transaction.customer}</TableCell>
      <TableCell>{transaction.item || 'N/A'}</TableCell>
      <TableCell>${transaction.price?.toFixed(2) || 'N/A'}</TableCell>
      <TableCell>{transaction.txnType}</TableCell>
      <TableCell>${transaction.txnAmount.toFixed(2)}</TableCell>
      <TableCell>{transaction.date}</TableCell>
      {hasActions && (
        <TableCell>
          <Box sx={actionButtonsStyles}>
            <IconButton
              color="success"
              size="small"
              onClick={onApprove}
              aria-label="Approve match"
            >
              <ThumbUpOutlinedIcon />
            </IconButton>
            <IconButton
              color="error"
              size="small"
              onClick={onReject}
              aria-label="Reject match"
            >
              <ThumbDownOutlinedIcon />
            </IconButton>
          </Box>
        </TableCell>
      )}
    </TableRow>
  );
}
