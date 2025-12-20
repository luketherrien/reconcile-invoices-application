import { Chip } from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import { Method } from '../../source/types';

export default function MethodChip({ method }: { method: Method }) {
  const icon = method === Method.Exact ? <CheckCircleIcon /> : <AutoAwesomeIcon />;
  const color = method === Method.Exact ? 'primary' : 'secondary';

  return (
    <Chip
      icon={icon}
      label={method}
      color={color}
      size="small"
    />
  );
}
