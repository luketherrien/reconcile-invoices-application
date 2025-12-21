import { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Stack,
  TextField,
} from '@mui/material';
import { Transaction } from '../../source/types';

const formStackStyles = {
  mt: 1,
};

interface TransactionDialogProps {
  open: boolean;
  transaction?: Transaction | null;
  onSave: (transaction: Transaction, oldTransaction?: Transaction) => void;
  onCancel: () => void;
}

export default function TransactionDialog({
  open,
  transaction,
  onSave,
  onCancel,
}: TransactionDialogProps) {
  const [customer, setCustomer] = useState(transaction?.customer || '');
  const [orderId, setOrderId] = useState(transaction?.orderId || '');
  const [date, setDate] = useState(transaction?.date || '');
  const [item, setItem] = useState(transaction?.item || '');
  const [price, setPrice] = useState(transaction?.price?.toString() || '');
  const [txnType, setTxnType] = useState(transaction?.txnType || '');
  const [txnAmount, setTxnAmount] = useState(transaction?.txnAmount.toString() || '');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const isEditMode = !!transaction;

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!customer.trim()) {
      newErrors.customer = 'Customer is required';
    }

    if (!orderId.trim()) {
      newErrors.orderId = 'Order ID is required';
    }

    if (!date.trim()) {
      newErrors.date = 'Date is required';
    } else if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      newErrors.date = 'Date must be in YYYY-MM-DD format';
    }

    if (price.trim()) {
      const priceNum = parseFloat(price);
      if (isNaN(priceNum) || priceNum <= 0) {
        newErrors.price = 'Price must be a positive number';
      }
    }

    if (!txnType.trim()) {
      newErrors.txnType = 'Transaction Type is required';
    }

    if (!txnAmount.trim()) {
      newErrors.txnAmount = 'Transaction Amount is required';
    } else {
      const amountNum = parseFloat(txnAmount);
      if (isNaN(amountNum) || amountNum <= 0) {
        newErrors.txnAmount = 'Transaction Amount must be a positive number';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = () => {
    if (!validate()) {
      return;
    }

    const transactionData: Transaction = {
      customer: customer.trim(),
      orderId: orderId.trim(),
      date: date.trim(),
      item: item.trim() || undefined,
      price: price.trim() ? parseFloat(price) : undefined,
      txnType: txnType.trim(),
      txnAmount: parseFloat(txnAmount),
    };

    onSave(transactionData, transaction ?? undefined);
    handleClose();
  };

  const handleClose = () => {
    onCancel();
  };

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth key={transaction ? `${transaction.orderId}-${transaction.txnType}` : 'new'}>
      <DialogTitle>
        {isEditMode ? 'Edit Transaction' : 'Add New Transaction'}
      </DialogTitle>
      <DialogContent>
        <Stack spacing={2} sx={formStackStyles}>
          <TextField
            label="Customer"
            value={customer}
            onChange={(event) => setCustomer(event.target.value)}
            error={!!errors.customer}
            helperText={errors.customer}
            fullWidth
            required
          />
          <TextField
            label="Order ID"
            value={orderId}
            onChange={(event) => setOrderId(event.target.value)}
            error={!!errors.orderId}
            helperText={errors.orderId}
            fullWidth
            required
          />
          <TextField
            label="Date"
            type="date"
            value={date}
            onChange={(event) => setDate(event.target.value)}
            error={!!errors.date}
            helperText={errors.date}
            fullWidth
            required
            slotProps={{ inputLabel: { shrink: true } }}
          />
          <TextField
            label="Item"
            value={item}
            onChange={(event) => setItem(event.target.value)}
            error={!!errors.item}
            helperText={errors.item}
            fullWidth
          />
          <TextField
            label="Price"
            type="number"
            value={price}
            onChange={(event) => setPrice(event.target.value)}
            error={!!errors.price}
            helperText={errors.price}
            fullWidth
            slotProps={{ htmlInput: { min: 0.01, step: 0.01 } }}
          />
          <TextField
            label="Transaction Type"
            value={txnType}
            onChange={(event) => setTxnType(event.target.value)}
            error={!!errors.txnType}
            helperText={errors.txnType}
            fullWidth
            required
          />
          <TextField
            label="Transaction Amount"
            type="number"
            value={txnAmount}
            onChange={(event) => setTxnAmount(event.target.value)}
            error={!!errors.txnAmount}
            helperText={errors.txnAmount}
            fullWidth
            required
            slotProps={{ htmlInput: { min: 0.01, step: 0.01 } }}
          />
        </Stack>
      </DialogContent>
      <DialogActions>
        <Button onClick={handleClose}>Cancel</Button>
        <Button onClick={handleSave} variant="contained" color="primary">
          Save
        </Button>
      </DialogActions>
    </Dialog>
  );
}
