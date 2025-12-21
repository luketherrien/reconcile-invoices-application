import { TableRow, TableCell, IconButton, Box, SxProps, Theme, Tooltip } from '@mui/material';
import ThumbUpOutlinedIcon from '@mui/icons-material/ThumbUpOutlined';
import ThumbDownOutlinedIcon from '@mui/icons-material/ThumbDownOutlined';
import ThumbUpIcon from '@mui/icons-material/ThumbUp';
import ThumbDownIcon from '@mui/icons-material/ThumbDown';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import { Transaction, Status } from '../../source/types';

interface TransactionTableRowProps {
  transaction: Transaction;
  reviewStatus?: Status;
  onApprove?: () => void;
  onReject?: () => void;
  onEdit?: (transaction: Transaction) => void;
  onDelete?: (transaction: Transaction) => void;
}

const actionButtonsStyles: SxProps<Theme> = {
  display: 'flex',
  gap: 1,
};

export default function TransactionTableRow({
  transaction,
  reviewStatus,
  onApprove,
  onReject,
  onEdit,
  onDelete,
}: TransactionTableRowProps) {
  const hasApproveRejectActions = onApprove && onReject;
  const hasEditDeleteActions = onEdit && onDelete;
  const hasAnyActions = hasApproveRejectActions || hasEditDeleteActions;

  const isApproved = reviewStatus === Status.Approved;
  const isRejected = reviewStatus === Status.Rejected;

  return (
    <TableRow>
      <TableCell>{transaction.orderId}</TableCell>
      <TableCell>{transaction.customer}</TableCell>
      <TableCell>{transaction.item || 'N/A'}</TableCell>
      <TableCell>${transaction.price?.toFixed(2) || 'N/A'}</TableCell>
      <TableCell>{transaction.txnType}</TableCell>
      <TableCell>${transaction.txnAmount.toFixed(2)}</TableCell>
      <TableCell>{transaction.date}</TableCell>
      {hasAnyActions && (
        <TableCell>
          <Box sx={actionButtonsStyles}>
            {hasApproveRejectActions && (
              <>
                <IconButton
                  color="success"
                  size="small"
                  onClick={onApprove}
                  aria-label="Approve match"
                >
                  {isApproved ? <ThumbUpIcon /> : <ThumbUpOutlinedIcon />}
                </IconButton>
                <IconButton
                  color="error"
                  size="small"
                  onClick={onReject}
                  aria-label="Reject match"
                >
                  {isRejected ? <ThumbDownIcon /> : <ThumbDownOutlinedIcon />}
                </IconButton>
              </>
            )}
            {hasEditDeleteActions && (
              <>
                <Tooltip title="Edit transaction">
                  <IconButton
                    color="primary"
                    size="small"
                    onClick={() => onEdit(transaction)}
                    aria-label="Edit transaction"
                  >
                    <EditOutlinedIcon />
                  </IconButton>
                </Tooltip>
                <Tooltip title="Delete transaction">
                  <IconButton
                    color="error"
                    size="small"
                    onClick={() => onDelete(transaction)}
                    aria-label="Delete transaction"
                  >
                    <DeleteOutlineIcon />
                  </IconButton>
                </Tooltip>
              </>
            )}
          </Box>
        </TableCell>
      )}
    </TableRow>
  );
}
