import { useLocation, useNavigate } from 'react-router-dom';
import Fab from '@mui/material/Fab';
import AddRoundedIcon from '@mui/icons-material/AddRounded';
import { BOTTOMNAV_HEIGHT } from './BottomNav';

export function AddFab() {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <Fab
      color="primary"
      aria-label="Add task"
      onClick={() => navigate('/tasks/new', { state: { backgroundLocation: location } })}
      sx={{ position: 'fixed', right: 16, bottom: BOTTOMNAV_HEIGHT + 16, zIndex: (t) => t.zIndex.appBar }}
    >
      <AddRoundedIcon />
    </Fab>
  );
}
