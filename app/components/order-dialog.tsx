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
import { Order } from '../../source/types';

const formStackStyles = {
  mt: 1,
};

interface OrderDialogProps {
  open: boolean;
  order?: Order | null;
  existingOrderIds: string[];
  onSave: (order: Order, oldOrder?: Order) => void;
  onCancel: () => void;
}

export default function OrderDialog({
  open,
  order,
  existingOrderIds,
  onSave,
  onCancel,
}: OrderDialogProps) {
  const [customer, setCustomer] = useState(order?.customer || '');
  const [orderId, setOrderId] = useState(order?.orderId || '');
  const [date, setDate] = useState(order?.date || '');
  const [item, setItem] = useState(order?.item || '');
  const [price, setPrice] = useState(order?.price.toString() || '');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const isEditMode = !!order;

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!customer.trim()) {
      newErrors.customer = 'Customer is required';
    }

    if (!orderId.trim()) {
      newErrors.orderId = 'Order ID is required';
    } else if (orderId !== order?.orderId && existingOrderIds.includes(orderId)) {
      newErrors.orderId = 'Order ID already exists';
    }

    if (!date.trim()) {
      newErrors.date = 'Date is required';
    } else if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      newErrors.date = 'Date must be in YYYY-MM-DD format';
    }

    if (!item.trim()) {
      newErrors.item = 'Item is required';
    }

    if (!price.trim()) {
      newErrors.price = 'Price is required';
    } else {
      const priceNum = parseFloat(price);
      if (isNaN(priceNum) || priceNum <= 0) {
        newErrors.price = 'Price must be a positive number';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = () => {
    if (!validate()) {
      return;
    }

    const orderData: Order = {
      customer: customer.trim(),
      orderId: orderId.trim(),
      date: date.trim(),
      item: item.trim(),
      price: parseFloat(price),
    };

    onSave(orderData, order ?? undefined);
    onCancel();
  };

  const handleClose = () => {
    onCancel();
  };

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth key={order?.orderId || 'new'}>
      <DialogTitle>{isEditMode ? 'Edit Order' : 'Add New Order'}</DialogTitle>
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
            required
          />
          <TextField
            label="Price"
            type="number"
            value={price}
            onChange={(event) => setPrice(event.target.value)}
            error={!!errors.price}
            helperText={errors.price}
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
