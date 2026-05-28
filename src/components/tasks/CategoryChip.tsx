import Chip from '@mui/material/Chip';
import { tokens } from '../../theme';

export function CategoryChip({ category }: { category: string }) {
  return (
    <Chip
      size="small"
      label={category}
      sx={{ bgcolor: tokens.chip, color: 'text.primary', fontWeight: 600 }}
    />
  );
}
