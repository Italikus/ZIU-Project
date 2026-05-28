import { apiFetch } from './client';
import type { Task, TaskDraft, UpdateTaskPatch } from '../types/task';

const BASE = '/api/tasks';

export const getTasks = () => apiFetch<Task[]>(BASE);

export const getTask = (id: string) => apiFetch<Task>(`${BASE}/${id}`);

export const createTask = (draft: TaskDraft) =>
  apiFetch<Task>(BASE, { method: 'POST', body: JSON.stringify(draft) });

export const updateTask = (id: string, patch: UpdateTaskPatch) =>
  apiFetch<Task>(`${BASE}/${id}`, { method: 'PUT', body: JSON.stringify(patch) });

export const deleteTask = (id: string) =>
  apiFetch<void>(`${BASE}/${id}`, { method: 'DELETE' });
