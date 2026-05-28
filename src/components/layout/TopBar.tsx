import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Avatar from '@mui/material/Avatar';
import { tokens } from '../../theme';
import { SearchField } from './SearchField';

export const TOPBAR_HEIGHT = 56;

export function TopBar() {
  return (
    <AppBar
      position="fixed"
      elevation={0}
      sx={{
        bgcolor: tokens.surface,
        borderBottom: '1px solid',
        borderColor: 'divider',
        zIndex: (t) => t.zIndex.drawer + 1,
      }}
    >
      <Toolbar sx={{ minHeight: `${TOPBAR_HEIGHT}px !important`, gap: 2 }}>
        <Typography variant="h6" component="span" sx={{ fontWeight: 700, color: 'text.primary' }}>
          Task Manager
        </Typography>
        <Box sx={{ flexGrow: 1, display: 'flex', justifyContent: 'center' }}>
          <SearchField />
        </Box>
        <Avatar
          sx={{ bgcolor: 'primary.main', color: '#fff', width: 36, height: 36, fontSize: 13, fontWeight: 700 }}
        >
          JK
        </Avatar>
      </Toolbar>
    </AppBar>
  );
}
