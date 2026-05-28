import { useLocation, useNavigate } from 'react-router-dom';
import Paper from '@mui/material/Paper';
import BottomNavigation from '@mui/material/BottomNavigation';
import BottomNavigationAction from '@mui/material/BottomNavigationAction';
import { navItems, activeNavIndex } from './navItems';
import { tokens } from '../../theme';

export const BOTTOMNAV_HEIGHT = 64;

export function BottomNav() {
  const location = useLocation();
  const navigate = useNavigate();
  const index = activeNavIndex(location.pathname);

  return (
    <Paper
      component="footer"
      elevation={0}
      square
      sx={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: (t) => t.zIndex.appBar,
        bgcolor: tokens.surface,
        borderTop: '1px solid',
        borderColor: 'divider',
      }}
    >
      <BottomNavigation
        component="nav"
        aria-label="Main navigation"
        showLabels
        value={index === -1 ? false : index}
        onChange={(_, next) => navigate(navItems[next].to)}
        sx={{
          bgcolor: 'transparent',
          height: BOTTOMNAV_HEIGHT,
          '& .Mui-selected, & .Mui-selected .MuiBottomNavigationAction-label': {
            color: 'primary.light',
          },
        }}
      >
        {navItems.map((item) => (
          <BottomNavigationAction key={item.to} label={item.label} icon={<item.icon />} />
        ))}
      </BottomNavigation>
    </Paper>
  );
}
