import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import * as api from '../api/tasks';
import type { Task, TaskDraft, UpdateTaskPatch } from '../types/task';
import { usePushToast } from '../store/uiStore';

export const taskKeys = {
  all: ['tasks'] as const,
  detail: (id: string) => ['tasks', id] as const,
};

function errorMessage(error: unknown): string {
  return error instanceof Error ? error.message : 'Something went wrong.';
}

export function useTasks() {
  return useQuery({ queryKey: taskKeys.all, queryFn: api.getTasks });
}

export function useTask(id: string | undefined) {
  return useQuery({
    queryKey: taskKeys.detail(id ?? ''),
    queryFn: () => api.getTask(id as string),
    enabled: Boolean(id),
  });
}

export function useCreateTask() {
  const queryClient = useQueryClient();
  const pushToast = usePushToast();
  return useMutation({
    mutationFn: (draft: TaskDraft) => api.createTask(draft),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: taskKeys.all }),
    onError: (error) => pushToast(errorMessage(error), 'error'),
  });
}

export function useUpdateTask() {
  const queryClient = useQueryClient();
  const pushToast = usePushToast();
  return useMutation({
    mutationFn: ({ id, patch }: { id: string; patch: UpdateTaskPatch }) => api.updateTask(id, patch),
    onSuccess: (task: Task) => {
      queryClient.invalidateQueries({ queryKey: taskKeys.all });
      queryClient.setQueryData(taskKeys.detail(task.id), task);
    },
    onError: (error) => pushToast(errorMessage(error), 'error'),
  });
}

export function useDeleteTask() {
  const queryClient = useQueryClient();
  const pushToast = usePushToast();
  return useMutation({
    mutationFn: (id: string) => api.deleteTask(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: taskKeys.all }),
    onError: (error) => pushToast(errorMessage(error), 'error'),
  });
}
