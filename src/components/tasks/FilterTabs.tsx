import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import { useFilter } from '../../store/uiStore';
import type { FilterTab } from '../../store/uiStore';

const TABS: { value: FilterTab; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'today', label: 'Today' },
  { value: 'upcoming', label: 'Upcoming' },
  { value: 'done', label: 'Done' },
];

export function FilterTabs() {
  const { filter, setFilter } = useFilter();
  return (
    <Tabs
      value={filter}
      onChange={(_, value: FilterTab) => setFilter(value)}
      variant="scrollable"
      scrollButtons={false}
      aria-label="Filter tasks"
      sx={{
        minHeight: 40,
        '& .MuiTab-root': { minHeight: 40, textTransform: 'none', fontWeight: 600 },
        '& .MuiTab-root.Mui-selected': { color: 'primary.light' },
        '& .MuiTabs-indicator': { backgroundColor: 'primary.light' },
      }}
    >
      {TABS.map((tab) => (
        <Tab key={tab.value} value={tab.value} label={tab.label} />
      ))}
    </Tabs>
  );
}
