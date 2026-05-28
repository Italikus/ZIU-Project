import { create } from 'zustand';

export type FilterTab = 'all' | 'today' | 'upcoming' | 'done';

interface UiState {
  search: string;
  setSearch: (value: string) => void;
  filter: FilterTab;
  setFilter: (filter: FilterTab) => void;
}

export const useUiStore = create<UiState>((set) => ({
  search: '',
  setSearch: (search) => set({ search }),
  filter: 'all',
  setFilter: (filter) => set({ filter }),
}));

// Select primitives individually (Zustand v5) to avoid re-render loops.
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
