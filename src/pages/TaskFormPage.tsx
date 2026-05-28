import { useNavigate, useParams, useLocation } from 'react-router-dom';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import IconButton from '@mui/material/IconButton';
import Box from '@mui/material/Box';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';
import { TaskForm } from '../components/tasks/TaskForm';
import { LoadingSpinner } from '../components/feedback/LoadingSpinner';
import { ErrorState } from '../components/feedback/ErrorState';
import { useTask, useCreateTask, useUpdateTask } from '../hooks/useTasks';
import { usePushToast } from '../store/uiStore';
import type { TaskDraft } from '../types/task';

export default function TaskFormPage({ mode }: { mode: 'create' | 'edit' }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { id } = useParams();
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down('md'));
  const pushToast = usePushToast();

  const taskQuery = useTask(mode === 'edit' ? id : undefined);
  const createTask = useCreateTask();
  const updateTask = useUpdateTask();

  const close = () => {
    if (location.key !== 'default') navigate(-1);
    else navigate('/');
  };

  const handleSubmit = (draft: TaskDraft) => {
    if (mode === 'create') {
      createTask.mutate(draft, {
        onSuccess: () => {
          pushToast('Task added successfully!', 'success');
          close();
        },
      });
    } else if (id) {
      updateTask.mutate(
        { id, patch: draft },
        {
          onSuccess: () => {
            pushToast('Task updated successfully!', 'success');
            close();
          },
        },
      );
    }
  };

  const loadingEdit = mode === 'edit' && taskQuery.isLoading;
  const erroredEdit = mode === 'edit' && taskQuery.isError;

  return (
    <Dialog
      open
      onClose={close}
      fullScreen={fullScreen}
      fullWidth
      maxWidth="sm"
      aria-labelledby="task-form-title"
    >
      <DialogTitle
        id="task-form-title"
        sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}
      >
        {mode === 'create' ? 'New Task' : 'Edit Task'}
        <IconButton onClick={close} aria-label="Close" edge="end">
          <CloseRoundedIcon />
        </IconButton>
      </DialogTitle>
      <DialogContent dividers>
        {loadingEdit ? (
          <LoadingSpinner label="Loading task…" />
        ) : erroredEdit ? (
          <ErrorState
            message={taskQuery.error instanceof Error ? taskQuery.error.message : undefined}
            onRetry={() => taskQuery.refetch()}
            retrying={taskQuery.isFetching}
          />
        ) : (
          <Box sx={{ pt: 1 }}>
            <TaskForm
              task={mode === 'edit' ? taskQuery.data : undefined}
              submitLabel={mode === 'create' ? 'Add Task' : 'Save Changes'}
              submitting={createTask.isPending || updateTask.isPending}
              onSubmit={handleSubmit}
              onCancel={close}
            />
          </Box>
        )}
      </DialogContent>
    </Dialog>
  );
}
