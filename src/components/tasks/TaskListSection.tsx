import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import AddRoundedIcon from '@mui/icons-material/AddRounded';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';
import { useNavigate, useLocation } from 'react-router-dom';
import { useTasks, useUpdateTask } from '../../hooks/useTasks';
import { useFilter, useSearch } from '../../store/uiStore';
import type { FilterTab } from '../../store/uiStore';
import { filterTasks } from '../../lib/taskUtils';
import type { Task } from '../../types/task';
import { FilterTabs } from './FilterTabs';
import { TaskListItem } from './TaskListItem';
import { TaskTable } from './TaskTable';
import { EmptyState } from './EmptyState';
import { TaskSkeleton } from '../feedback/TaskSkeleton';
import { ErrorState } from '../feedback/ErrorState';

function emptyMessage(filter: FilterTab, search: string): string {
  if (search.trim()) return 'No tasks match your search.';
  switch (filter) {
    case 'today':
      return 'Nothing due today. Enjoy the calm!';
    case 'upcoming':
      return 'No upcoming tasks.';
    case 'done':
      return 'No completed tasks yet.';
    default:
      return 'No tasks yet. Create your first one!';
  }
}

export function TaskListSection() {
  const theme = useTheme();
  const isDesktop = useMediaQuery(theme.breakpoints.up('md'));
  const navigate = useNavigate();
  const location = useLocation();
  const { data, isLoading, isError, error, refetch, isFetching } = useTasks();
  const { filter } = useFilter();
  const { search } = useSearch();
  const updateTask = useUpdateTask();

  const handleToggle = (task: Task) => {
    const done = task.status === 'completed';
    updateTask.mutate({
      id: task.id,
      patch: { status: done ? 'pending' : 'completed', progress: done ? 0 : 100 },
    });
  };

  const filtered = data ? filterTasks(data, filter, search) : [];

  return (
    <Box>
      <Box
        sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 2 }}
      >
        <FilterTabs />
        {isDesktop && (
          <Button
            variant="contained"
            startIcon={<AddRoundedIcon />}
            onClick={() => navigate('/tasks/new', { state: { backgroundLocation: location } })}
            sx={{ flexShrink: 0 }}
          >
            New Task
          </Button>
        )}
      </Box>
      <Box sx={{ mt: 2 }}>
        {isLoading ? (
          <TaskSkeleton count={5} />
        ) : isError ? (
          <ErrorState
            message={error instanceof Error ? error.message : undefined}
            onRetry={() => refetch()}
            retrying={isFetching}
          />
        ) : filtered.length === 0 ? (
          <EmptyState message={emptyMessage(filter, search)} />
        ) : isDesktop ? (
          <TaskTable tasks={filtered} onToggle={handleToggle} />
        ) : (
          filtered.map((task) => (
            <TaskListItem key={task.id} task={task} onToggle={handleToggle} />
          ))
        )}
      </Box>
    </Box>
  );
}
