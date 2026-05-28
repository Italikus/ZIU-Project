import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Card from '@mui/material/Card';
import CardActionArea from '@mui/material/CardActionArea';
import Box from '@mui/material/Box';
import Checkbox from '@mui/material/Checkbox';
import Typography from '@mui/material/Typography';
import type { Task } from '../../types/task';
import { CategoryChip } from './CategoryChip';
import { PriorityBadge } from './PriorityBadge';
import { formatShort } from '../../lib/date';

interface TaskListItemProps {
  task: Task;
  onToggle: (task: Task) => void;
}

export function TaskListItem({ task, onToggle }: TaskListItemProps) {
  const navigate = useNavigate();
  const done = task.status === 'completed';

  return (
    <Card
      component={motion.div}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      sx={{ mb: 1.5 }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', pr: 1 }}>
        <Checkbox
          checked={done}
          onChange={() => onToggle(task)}
          sx={{ ml: 0.5 }}
          slotProps={{
            input: {
              'aria-label': done
                ? `Mark "${task.title}" as not done`
                : `Mark "${task.title}" as done`,
            },
          }}
        />
        <CardActionArea
          onClick={() => navigate(`/tasks/${task.id}`)}
          sx={{ py: 1.5, pr: 1.5, pl: 0.5, borderRadius: 0 }}
        >
          <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 1 }}>
            <Box sx={{ minWidth: 0 }}>
              <Typography
                sx={{
                  fontWeight: 700,
                  textDecoration: done ? 'line-through' : 'none',
                  color: done ? 'text.secondary' : 'text.primary',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                }}
              >
                {task.title}
              </Typography>
              <Box sx={{ display: 'flex', gap: 0.75, mt: 0.75, alignItems: 'center', flexWrap: 'wrap' }}>
                <CategoryChip category={task.category} />
                <PriorityBadge priority={task.priority} />
              </Box>
            </Box>
            <Typography
              variant="caption"
              sx={{ color: 'text.secondary', whiteSpace: 'nowrap', flexShrink: 0, mt: 0.5 }}
            >
              {formatShort(task.dueDate)}
            </Typography>
          </Box>
        </CardActionArea>
      </Box>
    </Card>
  );
}
