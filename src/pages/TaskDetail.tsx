import { useState } from 'react';
import type { ReactNode } from 'react';
import { useNavigate, useParams, useLocation } from 'react-router-dom';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import Divider from '@mui/material/Divider';
import ArrowBackRoundedIcon from '@mui/icons-material/ArrowBackRounded';
import EditRoundedIcon from '@mui/icons-material/EditRounded';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import DeleteOutlineRoundedIcon from '@mui/icons-material/DeleteOutlineRounded';
import { useTask, useUpdateTask, useDeleteTask } from '../hooks/useTasks';
import { usePushToast } from '../store/uiStore';
import { LoadingSpinner } from '../components/feedback/LoadingSpinner';
import { ErrorState } from '../components/feedback/ErrorState';
import { ConfirmDialog } from '../components/feedback/ConfirmDialog';
import { PriorityBadge } from '../components/tasks/PriorityBadge';
import { CategoryChip } from '../components/tasks/CategoryChip';
import { StatusBadge } from '../components/tasks/StatusBadge';
import { TaskProgress } from '../components/tasks/TaskProgress';
import { priorityLabel } from '../components/tasks/taskVisuals';
import { formatDate } from '../lib/date';

function MetaRow({ label, children, last }: { label: string; children: ReactNode; last?: boolean }) {
  return (
    <>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', py: 1.5, gap: 2 }}>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          {label}
        </Typography>
        <Box sx={{ textAlign: 'right' }}>{children}</Box>
      </Box>
      {!last && <Divider />}
    </>
  );
}

export default function TaskDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const pushToast = usePushToast();
  const { data: task, isLoading, isError, error, refetch, isFetching } = useTask(id);
  const updateTask = useUpdateTask();
  const deleteTask = useDeleteTask();
  const [confirmOpen, setConfirmOpen] = useState(false);

  const goBack = () => {
    if (location.key !== 'default') navigate(-1);
    else navigate('/');
  };

  if (isLoading) return <LoadingSpinner label="Loading task…" />;
  if (isError || !task) {
    return (
      <ErrorState
        message={error instanceof Error ? error.message : 'Task not found.'}
        onRetry={() => refetch()}
        retrying={isFetching}
      />
    );
  }

  const completed = task.status === 'completed';

  const toggleComplete = async () => {
    try {
      await updateTask.mutateAsync({
        id: task.id,
        patch: { status: completed ? 'pending' : 'completed', progress: completed ? 0 : 100 },
      });
      pushToast(completed ? 'Task reopened.' : 'Task completed!', 'success');
    } catch {
      // error toast handled by the mutation hook
    }
  };

  const handleDelete = async () => {
    try {
      await deleteTask.mutateAsync(task.id);
      pushToast('Task deleted.', 'success');
      navigate('/');
    } catch {
      // error toast handled by the mutation hook
    } finally {
      setConfirmOpen(false);
    }
  };

  return (
    <Box sx={{ maxWidth: 1100, mx: 'auto' }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
        <Button startIcon={<ArrowBackRoundedIcon />} onClick={goBack} color="inherit">
          Back
        </Button>
        <Button
          startIcon={<EditRoundedIcon />}
          onClick={() =>
            navigate(`/tasks/${task.id}/edit`, { state: { backgroundLocation: location } })
          }
        >
          Edit
        </Button>
      </Box>

      <Box sx={{ display: 'flex', gap: 1, mb: 1.5 }}>
        <PriorityBadge priority={task.priority} />
        <CategoryChip category={task.category} />
      </Box>
      <Typography
        variant="h1"
        sx={{ fontSize: '1.5rem', mb: 3, textDecoration: completed ? 'line-through' : 'none' }}
      >
        {task.title}
      </Typography>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
          gap: 3,
          alignItems: 'start',
        }}
      >
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          <Box>
            <Typography variant="subtitle2" sx={{ mb: 1, color: 'text.secondary' }}>
              Description
            </Typography>
            <Card sx={{ p: 2, minHeight: 80 }}>
              <Typography sx={{ color: task.description ? 'text.primary' : 'text.secondary' }}>
                {task.description || 'No description provided.'}
              </Typography>
            </Card>
          </Box>
          <TaskProgress value={task.progress} />
        </Box>

        <Card sx={{ p: 2 }}>
          <Typography variant="subtitle2" sx={{ mb: 0.5, color: 'text.secondary' }}>
            Task info
          </Typography>
          <MetaRow label="Due date">
            <Typography variant="body2">{formatDate(task.dueDate)}</Typography>
          </MetaRow>
          <MetaRow label="Priority">
            <Typography variant="body2">{priorityLabel[task.priority]}</Typography>
          </MetaRow>
          <MetaRow label="Category">
            <Typography variant="body2">{task.category}</Typography>
          </MetaRow>
          <MetaRow label="Status">
            <StatusBadge status={task.status} />
          </MetaRow>
          <MetaRow label="Reminder">
            <Typography variant="body2">{task.reminder ?? 'None'}</Typography>
          </MetaRow>
          <MetaRow label="Created" last>
            <Typography variant="body2">{formatDate(task.createdAt)}</Typography>
          </MetaRow>
        </Card>
      </Box>

      <Box
        sx={{
          display: 'flex',
          flexDirection: { xs: 'column', sm: 'row' },
          gap: 1.5,
          mt: 4,
          maxWidth: 520,
        }}
      >
        <Button
          fullWidth
          variant="contained"
          startIcon={<CheckCircleRoundedIcon />}
          onClick={toggleComplete}
          loading={updateTask.isPending}
        >
          {completed ? 'Mark as Incomplete' : 'Mark as Complete'}
        </Button>
        <Button
          fullWidth
          variant="outlined"
          color="error"
          startIcon={<DeleteOutlineRoundedIcon />}
          onClick={() => setConfirmOpen(true)}
        >
          Delete Task
        </Button>
      </Box>

      <ConfirmDialog
        open={confirmOpen}
        title="Delete task?"
        message="This action cannot be undone."
        confirmLabel="Delete"
        destructive
        loading={deleteTask.isPending}
        onConfirm={handleDelete}
        onClose={() => setConfirmOpen(false)}
      />
    </Box>
  );
}
