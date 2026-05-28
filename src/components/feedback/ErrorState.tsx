import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import ErrorOutlineRoundedIcon from '@mui/icons-material/ErrorOutlineRounded';
import RefreshRoundedIcon from '@mui/icons-material/RefreshRounded';

interface ErrorStateProps {
  message?: string;
  onRetry?: () => void;
  retrying?: boolean;
}

export function ErrorState({ message, onRetry, retrying }: ErrorStateProps) {
  return (
    <Box role="alert" sx={{ textAlign: 'center', py: 6, px: 2 }}>
      <ErrorOutlineRoundedIcon color="error" sx={{ fontSize: 48 }} />
      <Typography sx={{ mt: 1.5, fontWeight: 600 }}>
        {message ?? 'Something went wrong.'}
      </Typography>
      {onRetry && (
        <Button
          variant="contained"
          startIcon={<RefreshRoundedIcon />}
          onClick={onRetry}
          loading={retrying}
          sx={{ mt: 2 }}
        >
          Try again
        </Button>
      )}
    </Box>
  );
}
