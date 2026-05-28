import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import InboxRoundedIcon from '@mui/icons-material/InboxRounded';

export function EmptyState({ message }: { message?: string }) {
  return (
    <Box sx={{ textAlign: 'center', py: 6, px: 2, color: 'text.secondary' }}>
      <InboxRoundedIcon sx={{ fontSize: 48, opacity: 0.6 }} />
      <Typography sx={{ mt: 1.5 }}>{message ?? 'No tasks here yet.'}</Typography>
    </Box>
  );
}
