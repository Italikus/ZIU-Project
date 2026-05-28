import { useNavigate, Link as RouterLink } from 'react-router-dom';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import Checkbox from '@mui/material/Checkbox';
import Link from '@mui/material/Link';
import type { Task } from '../../types/task';
import { CategoryChip } from './CategoryChip';
import { PriorityBadge } from './PriorityBadge';
import { StatusBadge } from './StatusBadge';
import { formatShort } from '../../lib/date';
import { tokens } from '../../theme';

interface TaskTableProps {
  tasks: Task[];
  onToggle: (task: Task) => void;
}

export function TaskTable({ tasks, onToggle }: TaskTableProps) {
  const navigate = useNavigate();

  return (
    <TableContainer component={Paper} sx={{ bgcolor: tokens.surface }}>
      <Table aria-label="Tasks">
        <TableHead>
          <TableRow>
            <TableCell padding="checkbox" />
            <TableCell>Title</TableCell>
            <TableCell>Category</TableCell>
            <TableCell>Due Date</TableCell>
            <TableCell>Priority</TableCell>
            <TableCell>Status</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {tasks.map((task) => {
            const done = task.status === 'completed';
            return (
              <TableRow
                key={task.id}
                hover
                onClick={() => navigate(`/tasks/${task.id}`)}
                sx={{ cursor: 'pointer', '&:last-child td': { border: 0 } }}
              >
                <TableCell padding="checkbox" onClick={(e) => e.stopPropagation()}>
                  <Checkbox
                    checked={done}
                    onChange={() => onToggle(task)}
                    slotProps={{
                      input: {
                        'aria-label': done
                          ? `Mark "${task.title}" as not done`
                          : `Mark "${task.title}" as done`,
                      },
                    }}
                  />
                </TableCell>
                <TableCell>
                  <Link
                    component={RouterLink}
                    to={`/tasks/${task.id}`}
                    onClick={(e) => e.stopPropagation()}
                    underline="hover"
                    sx={{
                      fontWeight: 600,
                      color: done ? 'text.secondary' : 'text.primary',
                      textDecoration: done ? 'line-through' : 'none',
                    }}
                  >
                    {task.title}
                  </Link>
                </TableCell>
                <TableCell>
                  <CategoryChip category={task.category} />
                </TableCell>
                <TableCell sx={{ color: 'text.secondary' }}>{formatShort(task.dueDate)}</TableCell>
                <TableCell>
                  <PriorityBadge priority={task.priority} />
                </TableCell>
                <TableCell>
                  <StatusBadge status={task.status} />
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
