import { Outlet, useLocation } from 'react-router-dom';
import type { Location } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';
import { TopBar, TOPBAR_HEIGHT } from './TopBar';
import { Sidebar } from './Sidebar';
import { BottomNav, BOTTOMNAV_HEIGHT } from './BottomNav';
import { AddFab } from './AddFab';

function PageTransition({ transitionKey, children }: { transitionKey: string; children: React.ReactNode }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      key={transitionKey}
      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  );
}

function SkipLink() {
  return (
    <Link
      href="#main"
      sx={{
        position: 'absolute',
        left: 8,
        top: -48,
        zIndex: (t) => t.zIndex.tooltip + 1,
        px: 2,
        py: 1,
        borderRadius: 1,
        bgcolor: 'primary.main',
        color: 'primary.contrastText',
        transition: 'top 0.2s',
        '&:focus': { top: 8 },
      }}
    >
      Skip to content
    </Link>
  );
}

export function AppLayout() {
  const theme = useTheme();
  const isDesktop = useMediaQuery(theme.breakpoints.up('md'));
  const location = useLocation();
  const state = location.state as { backgroundLocation?: Location } | null;
  const transitionKey = (state?.backgroundLocation ?? location).pathname;
  const showFab = location.pathname === '/' || location.pathname === '/tasks';

  if (isDesktop) {
    return (
      <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
        <SkipLink />
        <TopBar />
        <Box sx={{ display: 'flex', pt: `${TOPBAR_HEIGHT}px`, minHeight: '100vh' }}>
          <Sidebar />
          <Box
            component="main"
            id="main"
            sx={{ flexGrow: 1, p: 3, width: '100%', maxWidth: 1320, mx: 'auto' }}
          >
            <PageTransition transitionKey={transitionKey}>
              <Outlet />
            </PageTransition>
          </Box>
        </Box>
      </Box>
    );
  }

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default', pb: `${BOTTOMNAV_HEIGHT + 16}px` }}>
      <SkipLink />
      <Box component="main" id="main" sx={{ px: 2, py: 2 }}>
        <PageTransition transitionKey={transitionKey}>
          <Outlet />
        </PageTransition>
      </Box>
      {showFab && <AddFab />}
      <BottomNav />
    </Box>
  );
}
