import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Alert,
} from '@mui/material';

const alertStyles = {
  mb: 2,
};

interface ResetDataDialogProps {
  open: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export default function ResetDataDialog({
  open,
  onConfirm,
  onCancel,
}: ResetDataDialogProps) {
  return (
    <Dialog open={open} onClose={onCancel} maxWidth="sm" fullWidth>
      <DialogTitle>Reset to Original Data</DialogTitle>
      <DialogContent>
        <Alert severity="warning" sx={alertStyles}>
          This action cannot be undone!
        </Alert>
      </DialogContent>
      <DialogActions>
        <Button onClick={onCancel}>Cancel</Button>
        <Button onClick={onConfirm} color="error" variant="contained">
          Reset Data
        </Button>
      </DialogActions>
    </Dialog>
  );
}
