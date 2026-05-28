import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Skeleton from '@mui/material/Skeleton';

export function TaskSkeleton({ count = 5 }: { count?: number }) {
  return (
    <Box aria-hidden>
      {Array.from({ length: count }).map((_, i) => (
        <Card key={i} sx={{ display: 'flex', alignItems: 'center', gap: 1.5, p: 2, mb: 1.5 }}>
          <Skeleton variant="circular" width={20} height={20} />
          <Box sx={{ flexGrow: 1 }}>
            <Skeleton variant="text" width="55%" height={20} />
            <Skeleton variant="text" width="30%" height={14} />
          </Box>
        </Card>
      ))}
    </Box>
  );
}
