import { tokens } from '../../theme';
import type { Priority, Status } from '../../types/task';

export const priorityColor: Record<Priority, string> = {
  low: tokens.green,
  medium: tokens.orange,
  high: '#ff8a80', // lighter than error red so it stays AA (4.5:1) as text on dark surfaces
};

export const priorityLabel: Record<Priority, string> = {
  low: 'Low',
  medium: 'Medium',
  high: 'High',
};

export const statusColor: Record<Status, string> = {
  pending: tokens.textSecondary,
  in_progress: tokens.blue,
  completed: tokens.green,
};

export const statusLabel: Record<Status, string> = {
  pending: 'Pending',
  in_progress: 'In Progress',
  completed: 'Completed',
};
