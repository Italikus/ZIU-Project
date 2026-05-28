import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Typography from '@mui/material/Typography';
import LinearProgress from '@mui/material/LinearProgress';
import Switch from '@mui/material/Switch';
import FormControlLabel from '@mui/material/FormControlLabel';
import { useQueryClient } from '@tanstack/react-query';
import { useTasks, taskKeys } from '../hooks/useTasks';
import { computeStats } from '../lib/taskUtils';
import { StatCard } from '../components/tasks/StatCard';
import { TaskSkeleton } from '../components/feedback/TaskSkeleton';
import { ErrorState } from '../components/feedback/ErrorState';
import { priorityColor, priorityLabel } from '../components/tasks/taskVisuals';
import { CATEGORIES } from '../types/task';
import type { Priority } from '../types/task';
import { useSimulateError } from '../store/uiStore';
import { tokens } from '../theme';

function BreakdownBar({ label, count, total, color }: { label: string; count: number; total: number; color?: string }) {
  const pct = total > 0 ? Math.round((count / total) * 100) : 0;
  return (
    <Box sx={{ mb: 1.5 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
        <Typography variant="body2">{label}</Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>{count}</Typography>
      </Box>
      <LinearProgress
        variant="determinate"
        value={pct}
        aria-label={`${label}: ${count} of ${total}`}
        sx={color ? { '& .MuiLinearProgress-bar': { backgroundColor: color } } : undefined}
      />
    </Box>
  );
}

export default function Stats() {
  const queryClient = useQueryClient();
  const { data, isLoading, isError, error, refetch, isFetching } = useTasks();
  const { simulateError, setSimulateError } = useSimulateError();

  const handleToggle = (value: boolean) => {
    setSimulateError(value);
    void queryClient.invalidateQueries({ queryKey: taskKeys.all });
  };

  const tasks = data ?? [];
  const stats = computeStats(tasks);
  const completionRate = stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0;
  const priorities: Priority[] = ['high', 'medium', 'low'];

  return (
    <Box sx={{ maxWidth: 900, mx: 'auto' }}>
      <Typography variant="h1" sx={{ fontSize: '1.5rem', mb: 3 }}>
        Statistics
      </Typography>

      <Card sx={{ p: 2, mb: 3, bgcolor: tokens.surfaceAlt, border: 'none' }}>
        <FormControlLabel
          control={
            <Switch
              checked={simulateError}
              onChange={(e) => handleToggle(e.target.checked)}
              slotProps={{ input: { 'aria-label': 'Simulate network errors' } }}
            />
          }
          label="Simulate network errors"
        />
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          When on, the mock API returns errors so you can see the error states, toasts and retry.
        </Typography>
      </Card>

      {isLoading ? (
        <TaskSkeleton count={4} />
      ) : isError ? (
        <ErrorState
          message={error instanceof Error ? error.message : undefined}
          onRetry={() => refetch()}
          retrying={isFetching}
        />
      ) : (
        <>
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' },
              gap: 2,
              mb: 3,
            }}
          >
            <StatCard label="Total" value={stats.total} />
            <StatCard label="Completed" value={stats.completed} color={tokens.green} />
            <StatCard label="In Progress" value={stats.inProgress} color={tokens.blue} />
            <StatCard label="Overdue" value={stats.overdue} color={tokens.orange} />
          </Box>

          <Box
            sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 3 }}
          >
            <Card sx={{ p: 2.5 }}>
              <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 2 }}>
                Completion rate
              </Typography>
              <Typography sx={{ fontSize: '2.5rem', fontWeight: 700, color: tokens.green, lineHeight: 1 }}>
                {completionRate}%
              </Typography>
              <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2 }}>
                {stats.completed} of {stats.total} tasks done
              </Typography>
              <LinearProgress
                variant="determinate"
                value={completionRate}
                aria-label={`Completion rate ${completionRate}%`}
              />
            </Card>

            <Card sx={{ p: 2.5 }}>
              <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 2 }}>
                By priority
              </Typography>
              {priorities.map((p) => (
                <BreakdownBar
                  key={p}
                  label={priorityLabel[p]}
                  count={tasks.filter((t) => t.priority === p).length}
                  total={stats.total}
                  color={priorityColor[p]}
                />
              ))}
            </Card>

            <Card sx={{ p: 2.5 }}>
              <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 2 }}>
                By category
              </Typography>
              {CATEGORIES.map((category) => (
                <BreakdownBar
                  key={category}
                  label={category}
                  count={tasks.filter((t) => t.category === category).length}
                  total={stats.total}
                />
              ))}
            </Card>

            <Card sx={{ p: 2.5 }}>
              <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 2 }}>
                By status
              </Typography>
              <BreakdownBar label="Completed" count={stats.completed} total={stats.total} color={tokens.green} />
              <BreakdownBar label="In Progress" count={stats.inProgress} total={stats.total} color={tokens.blue} />
              <BreakdownBar label="Pending" count={stats.pending} total={stats.total} />
            </Card>
          </Box>
        </>
      )}
    </Box>
  );
}
