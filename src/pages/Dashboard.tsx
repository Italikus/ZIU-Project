import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Skeleton from '@mui/material/Skeleton';
import { useTasks } from '../hooks/useTasks';
import { computeStats } from '../lib/taskUtils';
import { StatCard } from '../components/tasks/StatCard';
import { TaskListSection } from '../components/tasks/TaskListSection';
import { tokens } from '../theme';

function greeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 18) return 'Good afternoon';
  return 'Good evening';
}

export default function Dashboard() {
  const { data, isLoading } = useTasks();
  const stats = computeStats(data ?? []);

  return (
    <Box>
      <Typography variant="h1" sx={{ fontSize: '1.5rem' }}>
        {greeting()}, Jan
      </Typography>
      <Typography sx={{ color: 'text.secondary', mb: 3 }}>
        {isLoading
          ? 'Loading your tasks…'
          : `${stats.dueToday} ${stats.dueToday === 1 ? 'task' : 'tasks'} due today`}
      </Typography>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' },
          gap: 2,
          mb: 4,
        }}
      >
        {isLoading ? (
          Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} variant="rounded" height={88} />
          ))
        ) : (
          <>
            <StatCard label="Total" value={stats.total} />
            <StatCard label="Completed" value={stats.completed} color={tokens.green} />
            <StatCard label="In Progress" value={stats.inProgress} color={tokens.blue} />
            <StatCard label="Overdue" value={stats.overdue} color={tokens.orange} />
          </>
        )}
      </Box>

      <TaskListSection />
    </Box>
  );
}
