import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import LinearProgress from '@mui/material/LinearProgress';

export function TaskProgress({ value }: { value: number }) {
  const clamped = Math.max(0, Math.min(100, value));
  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.75 }}>
        <Typography variant="body2" sx={{ color: 'text.secondary', fontWeight: 600 }}>
          Progress
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          {clamped}%
        </Typography>
      </Box>
      <LinearProgress
        variant="determinate"
        value={clamped}
        aria-label={`Progress: ${clamped} percent`}
      />
    </Box>
  );
}
