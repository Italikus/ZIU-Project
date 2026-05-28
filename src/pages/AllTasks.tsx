import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import AddRoundedIcon from '@mui/icons-material/AddRounded';
import { useNavigate, useLocation } from 'react-router-dom';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';
import { TaskListSection } from '../components/tasks/TaskListSection';

export default function AllTasks() {
  const navigate = useNavigate();
  const location = useLocation();
  const theme = useTheme();
  const isDesktop = useMediaQuery(theme.breakpoints.up('md'));

  return (
    <Box>
      <Box
        sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2, gap: 2 }}
      >
        <Typography variant="h1" sx={{ fontSize: '1.5rem' }}>
          All Tasks
        </Typography>
        {isDesktop && (
          <Button
            variant="contained"
            startIcon={<AddRoundedIcon />}
            onClick={() => navigate('/tasks/new', { state: { backgroundLocation: location } })}
          >
            New Task
          </Button>
        )}
      </Box>
      <TaskListSection />
    </Box>
  );
}
