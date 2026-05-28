import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Skeleton from '@mui/material/Skeleton';
import { motion } from 'framer-motion';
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

  const statItems = [
    { label: 'Total', value: stats.total },
    { label: 'Completed', value: stats.completed, color: tokens.green },
    { label: 'In Progress', value: stats.inProgress, color: tokens.blue },
    { label: 'Overdue', value: stats.overdue, color: tokens.orange },
  ];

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
        {isLoading
          ? Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} variant="rounded" height={88} />
            ))
          : statItems.map((item, i) => (
              <Box
                key={item.label}
                component={motion.div}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06, duration: 0.25 }}
              >
                <StatCard label={item.label} value={item.value} color={item.color} />
              </Box>
            ))}
      </Box>

      <TaskListSection />
    </Box>
  );
}
