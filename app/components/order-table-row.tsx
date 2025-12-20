import { useState } from 'react';
import {
  TableRow,
  TableCell,
  IconButton,
  Collapse,
  Box,
  Typography,
  Stack,
  Table,
  TableHead,
  TableBody,
  SxProps,
  Theme,
} from '@mui/material';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import { OrderMatch, Transaction } from '../../source/types';
import MethodChip from './method-chip';
import ConfidenceChip from './confidence-chip';
import TransactionTableRow from './transaction-table-row';

interface OrderTableRowProps {
  orderMatch: OrderMatch;
  onApprove: (orderMatch: OrderMatch, transaction: Transaction) => void;
  onReject: (orderMatch: OrderMatch, transaction: Transaction) => void;
}

const chipContainerStyles: SxProps<Theme> = {
  display: 'flex',
  gap: 0.5,
  flexWrap: 'wrap',
};

const collapseContainerStyles: SxProps<Theme> = {
  margin: 2,
};

const methodConfidenceStyles: SxProps<Theme> = {
  display: 'flex',
  gap: 1,
  mb: 1,
};

const collapseCellStyles: SxProps<Theme> = {
  paddingBottom: 0,
  paddingTop: 0,
};

export default function OrderTableRow({
  orderMatch,
  onApprove,
  onReject,
}: OrderTableRowProps) {
  const [open, setOpen] = useState(false);

  const confidences = Array.from(
    new Set(orderMatch.groups.map((group) => group.confidence))
  ).sort((first, second) => second - first);

  return (
    <>
      <TableRow>
        <TableCell>
          <IconButton
            size="small"
            onClick={() => setOpen(!open)}
            aria-label={open ? 'Collapse row' : 'Expand row'}
          >
            {open ? <KeyboardArrowUpIcon /> : <KeyboardArrowDownIcon />}
          </IconButton>
        </TableCell>
        <TableCell>{orderMatch.order.orderId}</TableCell>
        <TableCell>{orderMatch.order.customer}</TableCell>
        <TableCell>{orderMatch.order.item}</TableCell>
        <TableCell>${orderMatch.order.price.toFixed(2)}</TableCell>
        <TableCell>{orderMatch.order.date}</TableCell>
        <TableCell>
          {orderMatch.groups.length > 0 ? (
            <Box sx={chipContainerStyles}>
              {orderMatch.groups.map((group, idx) => (
                <MethodChip key={idx} method={group.method} />
              ))}
            </Box>
          ) : (
            'No matches'
          )}
        </TableCell>
        <TableCell>
          {orderMatch.groups.length > 0 && (
            <Box sx={chipContainerStyles}>
              {confidences.map((confidence, idx) => (
                <ConfidenceChip key={idx} confidence={confidence} />
              ))}
            </Box>
          )}
        </TableCell>
      </TableRow>
      <TableRow>
        <TableCell sx={collapseCellStyles} colSpan={8}>
          <Collapse in={open} timeout="auto" unmountOnExit>
            <Box sx={collapseContainerStyles}>
              {orderMatch.groups.length === 0 ? (
                <Typography variant="body2" color="text.secondary">
                  No matching transactions found
                </Typography>
              ) : (
                <Stack spacing={3}>
                  {orderMatch.groups.map((group, groupIndex) => (
                    <Box key={groupIndex}>
                      <Box sx={methodConfidenceStyles}>
                        <MethodChip method={group.method} />
                        <ConfidenceChip confidence={group.confidence} />
                      </Box>
                      <Table size="small">
                        <TableHead>
                          <TableRow>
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
                          {group.transactions.map((transaction, txIndex) => (
                            <TransactionTableRow
                              key={txIndex}
                              transaction={transaction}
                              onApprove={() => onApprove(orderMatch, transaction)}
                              onReject={() => onReject(orderMatch, transaction)}
                            />
                          ))}
                        </TableBody>
                      </Table>
                    </Box>
                  ))}
                </Stack>
              )}
            </Box>
          </Collapse>
        </TableCell>
      </TableRow>
    </>
  );
}
