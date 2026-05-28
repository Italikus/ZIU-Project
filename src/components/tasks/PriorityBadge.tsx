import Chip from '@mui/material/Chip';
import { alpha } from '@mui/material/styles';
import type { Priority } from '../../types/task';
import { priorityColor, priorityLabel } from './taskVisuals';

export function PriorityBadge({ priority }: { priority: Priority }) {
  const color = priorityColor[priority];
  return (
    <Chip
      size="small"
      label={priorityLabel[priority]}
      sx={{ color, bgcolor: alpha(color, 0.16), fontWeight: 700 }}
    />
  );
}
