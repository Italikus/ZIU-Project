import type { Task } from '../types/task';
import type { FilterTab } from '../store/uiStore';
import { isToday, isUpcoming, isOverdue } from './date';

export interface TaskStats {
  total: number;
  completed: number;
  inProgress: number;
  pending: number;
  overdue: number;
  dueToday: number;
}

export function computeStats(tasks: Task[]): TaskStats {
  return tasks.reduce<TaskStats>(
    (acc, task) => {
      acc.total += 1;
      if (task.status === 'completed') acc.completed += 1;
      else if (task.status === 'in_progress') acc.inProgress += 1;
      else acc.pending += 1;
      if (isOverdue(task.dueDate, task.status)) acc.overdue += 1;
      if (isToday(task.dueDate) && task.status !== 'completed') acc.dueToday += 1;
      return acc;
    },
    { total: 0, completed: 0, inProgress: 0, pending: 0, overdue: 0, dueToday: 0 },
  );
}

export function filterTasks(tasks: Task[], filter: FilterTab, search: string): Task[] {
  const query = search.trim().toLowerCase();
  return tasks.filter((task) => {
    if (
      query &&
      !task.title.toLowerCase().includes(query) &&
      !task.description?.toLowerCase().includes(query)
    ) {
      return false;
    }
    switch (filter) {
      case 'today':
        return isToday(task.dueDate);
      case 'upcoming':
        return isUpcoming(task.dueDate);
      case 'done':
        return task.status === 'completed';
      default:
        return true;
    }
  });
}
