import { create } from 'zustand';
import { getSimulateError, setSimulateError as persistSimulateError } from '../mocks/errorFlag';

export type FilterTab = 'all' | 'today' | 'upcoming' | 'done';
export type ToastSeverity = 'success' | 'error' | 'info';

export interface Toast {
  id: string;
  message: string;
  severity: ToastSeverity;
}

interface UiState {
  search: string;
  setSearch: (value: string) => void;
  filter: FilterTab;
  setFilter: (filter: FilterTab) => void;
  toasts: Toast[];
  pushToast: (message: string, severity?: ToastSeverity) => void;
  dismissToast: (id: string) => void;
  simulateError: boolean;
  setSimulateError: (value: boolean) => void;
}

export const useUiStore = create<UiState>((set) => ({
  search: '',
  setSearch: (search) => set({ search }),
  filter: 'all',
  setFilter: (filter) => set({ filter }),
  toasts: [],
  pushToast: (message, severity = 'info') =>
    set((state) => ({
      toasts: [...state.toasts, { id: crypto.randomUUID(), message, severity }],
    })),
  dismissToast: (id) => set((state) => ({ toasts: state.toasts.filter((t) => t.id !== id) })),
  simulateError: getSimulateError(),
  setSimulateError: (value) => {
    persistSimulateError(value);
    set({ simulateError: value });
  },
}));

// Select primitives/functions individually (Zustand v5) to avoid re-render loops.
export function useSearch() {
  const search = useUiStore((s) => s.search);
  const setSearch = useUiStore((s) => s.setSearch);
  return { search, setSearch };
}

export function useFilter() {
  const filter = useUiStore((s) => s.filter);
  const setFilter = useUiStore((s) => s.setFilter);
  return { filter, setFilter };
}

export function usePushToast() {
  return useUiStore((s) => s.pushToast);
}

export function useToasts() {
  const toasts = useUiStore((s) => s.toasts);
  const dismissToast = useUiStore((s) => s.dismissToast);
  return { toasts, dismissToast };
}

export function useSimulateError() {
  const simulateError = useUiStore((s) => s.simulateError);
  const setSimulateError = useUiStore((s) => s.setSimulateError);
  return { simulateError, setSimulateError };
}
