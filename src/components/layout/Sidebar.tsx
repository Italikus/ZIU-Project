import { NavLink } from 'react-router-dom';
import Box from '@mui/material/Box';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Typography from '@mui/material/Typography';
import { alpha } from '@mui/material/styles';
import { navItems } from './navItems';
import { TOPBAR_HEIGHT } from './TopBar';
import { tokens } from '../../theme';

export const SIDEBAR_WIDTH = 220;

export function Sidebar() {
  return (
    <Box
      component="nav"
      aria-label="Main navigation"
      sx={{
        width: SIDEBAR_WIDTH,
        flexShrink: 0,
        bgcolor: tokens.surface,
        borderRight: '1px solid',
        borderColor: 'divider',
        position: 'sticky',
        top: `${TOPBAR_HEIGHT}px`,
        alignSelf: 'flex-start',
        height: `calc(100vh - ${TOPBAR_HEIGHT}px)`,
        overflowY: 'auto',
      }}
    >
      <Typography
        variant="overline"
        component="h2"
        sx={{ px: 2.5, pt: 2.5, pb: 1, display: 'block', color: 'text.secondary' }}
      >
        Menu
      </Typography>
      <List sx={{ px: 1 }}>
        {navItems.map((item) => (
          <ListItem key={item.to} disablePadding sx={{ mb: 0.5 }}>
            <ListItemButton
              component={NavLink}
              to={item.to}
              end={item.to === '/'}
              sx={{
                borderRadius: 2,
                color: 'text.secondary',
                '&.active': {
                  bgcolor: alpha(tokens.brand, 0.16),
                  color: 'primary.light',
                  '& .MuiListItemIcon-root': { color: 'primary.light' },
                },
              }}
            >
              <ListItemIcon sx={{ minWidth: 36, color: 'inherit' }}>
                <item.icon fontSize="small" />
              </ListItemIcon>
              <ListItemText
                primary={item.desktopLabel}
                slotProps={{ primary: { sx: { fontWeight: 600 } } }}
              />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Box>
  );
}
