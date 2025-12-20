import { Chip } from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';
import ErrorIcon from '@mui/icons-material/Error';

const HIGH_CONFIDENCE_THRESHOLD = 0.8;
const MEDIUM_CONFIDENCE_THRESHOLD = 0.5;

export default function ConfidenceChip({ confidence }: { confidence: number }) {
  const percentage = Math.round(confidence * 100);

  const icon =
    confidence > HIGH_CONFIDENCE_THRESHOLD ? (
      <CheckCircleIcon />
    ) : confidence > MEDIUM_CONFIDENCE_THRESHOLD ? (
      <WarningAmberIcon />
    ) : (
      <ErrorIcon />
    );

  const color =
    confidence > HIGH_CONFIDENCE_THRESHOLD
      ? 'success'
      : confidence > MEDIUM_CONFIDENCE_THRESHOLD
        ? 'warning'
        : 'error';

  return (
    <Chip
      icon={icon}
      label={`${percentage}%`}
      color={color}
      size="small"
    />
  );
}
