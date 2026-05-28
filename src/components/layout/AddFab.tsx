import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Box from '@mui/material/Box';
import Fab from '@mui/material/Fab';
import AddRoundedIcon from '@mui/icons-material/AddRounded';
import { BOTTOMNAV_HEIGHT } from './BottomNav';

export function AddFab() {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <Box
      component={motion.div}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.92 }}
      sx={{
        position: 'fixed',
        right: 16,
        bottom: BOTTOMNAV_HEIGHT + 16,
        zIndex: (t) => t.zIndex.appBar,
      }}
    >
      <Fab
        color="primary"
        aria-label="Add task"
        onClick={() => navigate('/tasks/new', { state: { backgroundLocation: location } })}
      >
        <AddRoundedIcon />
      </Fab>
    </Box>
  );
}
