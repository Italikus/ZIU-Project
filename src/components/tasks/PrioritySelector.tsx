import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import { alpha } from '@mui/material/styles';
import type { Priority } from '../../types/task';
import { priorityColor, priorityLabel } from './taskVisuals';

const ORDER: Priority[] = ['low', 'medium', 'high'];

interface PrioritySelectorProps {
  value: Priority;
  onChange: (priority: Priority) => void;
}

export function PrioritySelector({ value, onChange }: PrioritySelectorProps) {
  return (
    <ToggleButtonGroup
      exclusive
      fullWidth
      value={value}
      onChange={(_, next: Priority | null) => {
        if (next) onChange(next);
      }}
      aria-label="Priority"
    >
      {ORDER.map((priority) => (
        <ToggleButton
          key={priority}
          value={priority}
          sx={{
            textTransform: 'none',
            fontWeight: 600,
            '&.Mui-selected': {
              color: priorityColor[priority],
              bgcolor: alpha(priorityColor[priority], 0.18),
              '&:hover': { bgcolor: alpha(priorityColor[priority], 0.26) },
            },
          }}
        >
          {priorityLabel[priority]}
        </ToggleButton>
      ))}
    </ToggleButtonGroup>
  );
}
