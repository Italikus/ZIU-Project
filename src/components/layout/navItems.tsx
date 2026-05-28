import HomeRoundedIcon from '@mui/icons-material/HomeRounded';
import ListAltRoundedIcon from '@mui/icons-material/ListAltRounded';
import BarChartRoundedIcon from '@mui/icons-material/BarChartRounded';
import type { SvgIconComponent } from '@mui/icons-material';

export interface NavItem {
  /** Short label used in the mobile bottom navigation. */
  label: string;
  /** Longer label used in the desktop sidebar. */
  desktopLabel: string;
  to: string;
  icon: SvgIconComponent;
}

export const navItems: NavItem[] = [
  { label: 'Home', desktopLabel: 'Dashboard', to: '/', icon: HomeRoundedIcon },
  { label: 'Tasks', desktopLabel: 'All Tasks', to: '/tasks', icon: ListAltRoundedIcon },
  { label: 'Stats', desktopLabel: 'Statistics', to: '/stats', icon: BarChartRoundedIcon },
];

/** Index of the nav item matching the current path, or -1 when none match. */
export function activeNavIndex(pathname: string): number {
  return navItems.findIndex((item) =>
    item.to === '/' ? pathname === '/' : pathname.startsWith(item.to),
  );
}
