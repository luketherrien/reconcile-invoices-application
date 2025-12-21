import { Chip } from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import PsychologyIcon from '@mui/icons-material/Psychology';
import { Method } from '../../source/types';

export default function MethodChip({ method }: { method: Method }) {
  let icon = <CheckCircleIcon />;
  let color: 'primary' | 'secondary' | 'success' = 'primary';

  if (method === Method.Exact) {
    icon = <CheckCircleIcon />;
    color = 'primary';
  } else if (method === Method.Fuzzy) {
    icon = <AutoAwesomeIcon />;
    color = 'secondary';
  } else if (method === Method.LLM) {
    icon = <PsychologyIcon />;
    color = 'success';
  }

  return (
    <Chip
      icon={icon}
      label={method}
      color={color}
      size="small"
    />
  );
}
