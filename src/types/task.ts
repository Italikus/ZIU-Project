export type Priority = 'low' | 'medium' | 'high';
export type Status = 'pending' | 'in_progress' | 'completed';

export const CATEGORIES = ['Work', 'Personal', 'Shopping', 'Health'] as const;
export type Category = (typeof CATEGORIES)[number];

export interface Task {
  id: string;
  title: string;
  description?: string;
  /** ISO date string `yyyy-mm-dd`. */
  dueDate: string;
  priority: Priority;
  category: string;
  status: Status;
  /** Completion percentage 0–100. */
  progress: number;
  reminder?: string;
  createdAt: string;
}

/** Fields the create/edit form controls. */
export interface TaskDraft {
  title: string;
  description?: string;
  dueDate: string;
  priority: Priority;
  category: string;
  reminder?: string;
}

/** Any mutable field can be patched (status, progress, etc.). */
export type UpdateTaskPatch = Partial<Omit<Task, 'id' | 'createdAt'>>;
