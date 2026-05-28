import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import type { Status } from '../../types/task';
import { statusColor, statusLabel } from './taskVisuals';

export function StatusBadge({ status }: { status: Status }) {
  const color = statusColor[status];
  return (
    <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.75 }}>
      <Box
        aria-hidden
        sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: color, flexShrink: 0 }}
      />
      <Typography component="span" variant="body2" sx={{ color, fontWeight: 600 }}>
        {statusLabel[status]}
      </Typography>
    </Box>
  );
}
