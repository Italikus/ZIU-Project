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
    // Fire-and-forget the refetch so the mutation settles immediately and
    // callers' onSuccess (navigate/toast) is not blocked on the background fetch.
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: taskKeys.all });
    },
    onError: (error) => pushToast(errorMessage(error), 'error'),
  });
}

export function useUpdateTask() {
  const queryClient = useQueryClient();
  const pushToast = usePushToast();
  return useMutation({
    mutationFn: ({ id, patch }: { id: string; patch: UpdateTaskPatch }) => api.updateTask(id, patch),
    // Optimistically reflect the change in the list so toggles feel instant.
    onMutate: async ({ id, patch }) => {
      await queryClient.cancelQueries({ queryKey: taskKeys.all });
      const previous = queryClient.getQueryData<Task[]>(taskKeys.all);
      queryClient.setQueryData<Task[]>(taskKeys.all, (old) =>
        old?.map((t) => (t.id === id ? { ...t, ...patch } : t)),
      );
      return { previous };
    },
    onError: (error, _vars, context) => {
      if (context?.previous) queryClient.setQueryData(taskKeys.all, context.previous);
      pushToast(errorMessage(error), 'error');
    },
    onSuccess: (task: Task) => {
      queryClient.setQueryData(taskKeys.detail(task.id), task);
    },
    onSettled: () => {
      void queryClient.invalidateQueries({ queryKey: taskKeys.all });
    },
  });
}

export function useDeleteTask() {
  const queryClient = useQueryClient();
  const pushToast = usePushToast();
  return useMutation({
    mutationFn: (id: string) => api.deleteTask(id),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: taskKeys.all });
    },
    onError: (error) => pushToast(errorMessage(error), 'error'),
  });
}
