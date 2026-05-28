import Card from '@mui/material/Card';
import Typography from '@mui/material/Typography';
import { tokens } from '../../theme';

interface StatCardProps {
  label: string;
  value: number;
  /** Accent color for the number (defaults to primary text). */
  color?: string;
}

export function StatCard({ label, value, color }: StatCardProps) {
  return (
    <Card sx={{ bgcolor: tokens.surfaceAlt, border: 'none', p: 2 }}>
      <Typography
        component="p"
        sx={{ color: color ?? 'text.primary', fontWeight: 700, fontSize: '1.75rem', lineHeight: 1.1 }}
      >
        {value}
      </Typography>
      <Typography variant="body2" sx={{ color: 'text.secondary', mt: 0.5 }}>
        {label}
      </Typography>
    </Card>
  );
}
