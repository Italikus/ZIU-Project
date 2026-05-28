import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { TaskListSection } from '../components/tasks/TaskListSection';

export default function AllTasks() {
  return (
    <Box>
      <Typography variant="h1" sx={{ fontSize: '1.5rem', mb: 2 }}>
        All Tasks
      </Typography>
      <TaskListSection />
    </Box>
  );
}
