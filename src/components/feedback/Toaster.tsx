import Snackbar from '@mui/material/Snackbar';
import Alert from '@mui/material/Alert';
import { useToasts } from '../../store/uiStore';
import type { ToastSeverity } from '../../store/uiStore';

// Darker-than-default backgrounds so white text stays AA (4.5:1) on filled alerts.
const toastBg: Record<ToastSeverity, string> = {
  success: '#2e7d32',
  error: '#c62828',
  info: '#1565c0',
};

export function Toaster() {
  const { toasts, dismissToast } = useToasts();
  const current = toasts[0];

  if (!current) return null;

  return (
    <Snackbar
      key={current.id}
      open
      autoHideDuration={4000}
      onClose={(_, reason) => {
        if (reason !== 'clickaway') dismissToast(current.id);
      }}
      anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      sx={{ bottom: { xs: 88, md: 24 } }}
    >
      <Alert
        severity={current.severity}
        variant="filled"
        onClose={() => dismissToast(current.id)}
        sx={{
          width: '100%',
          bgcolor: toastBg[current.severity],
          color: '#fff',
          '& .MuiAlert-icon, & .MuiAlert-action': { color: '#fff' },
        }}
      >
        {current.message}
      </Alert>
    </Snackbar>
  );
}
