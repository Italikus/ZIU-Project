import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import MenuItem from '@mui/material/MenuItem';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { taskSchema } from '../../lib/validation';
import type { TaskFormValues } from '../../lib/validation';
import { CATEGORIES } from '../../types/task';
import type { Task, TaskDraft } from '../../types/task';
import { isoDaysFromToday } from '../../lib/date';
import { PrioritySelector } from './PrioritySelector';

const REMINDERS = ['No reminder', '1 hour before', '1 day before', '1 week before'];

function toDefaults(task?: Task): TaskFormValues {
  return {
    title: task?.title ?? '',
    description: task?.description ?? '',
    dueDate: task?.dueDate ?? isoDaysFromToday(0),
    priority: task?.priority ?? 'medium',
    category: task?.category ?? 'Work',
    reminder: task?.reminder ?? 'No reminder',
  };
}

interface TaskFormProps {
  task?: Task;
  submitLabel: string;
  submitting?: boolean;
  onSubmit: (draft: TaskDraft) => void;
  onCancel: () => void;
}

export function TaskForm({ task, submitLabel, submitting, onSubmit, onCancel }: TaskFormProps) {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<TaskFormValues>({
    resolver: zodResolver(taskSchema),
    defaultValues: toDefaults(task),
  });

  const submit = handleSubmit((values) => {
    const draft: TaskDraft = {
      title: values.title.trim(),
      description: values.description?.trim() || undefined,
      dueDate: values.dueDate,
      priority: values.priority,
      category: values.category,
      reminder:
        values.reminder && values.reminder !== 'No reminder' ? values.reminder : undefined,
    };
    onSubmit(draft);
  });

  return (
    <Box
      component="form"
      onSubmit={submit}
      noValidate
      sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}
    >
      <TextField
        label="Title"
        required
        fullWidth
        autoFocus
        placeholder="Task title…"
        {...register('title')}
        error={Boolean(errors.title)}
        helperText={errors.title?.message}
      />

      <TextField
        label="Description"
        fullWidth
        multiline
        minRows={3}
        placeholder="Add description (optional)…"
        {...register('description')}
        error={Boolean(errors.description)}
        helperText={errors.description?.message}
      />

      <TextField
        label="Due date"
        type="date"
        required
        fullWidth
        {...register('dueDate')}
        error={Boolean(errors.dueDate)}
        helperText={errors.dueDate?.message}
        slotProps={{ inputLabel: { shrink: true } }}
      />

      <Box>
        <Typography
          component="label"
          variant="body2"
          sx={{ display: 'block', mb: 1, color: 'text.secondary', fontWeight: 600 }}
        >
          Priority
        </Typography>
        <Controller
          control={control}
          name="priority"
          render={({ field }) => (
            <PrioritySelector value={field.value} onChange={field.onChange} />
          )}
        />
      </Box>

      <Controller
        control={control}
        name="category"
        render={({ field }) => (
          <TextField
            select
            label="Category"
            required
            fullWidth
            value={field.value}
            onChange={field.onChange}
            error={Boolean(errors.category)}
            helperText={errors.category?.message}
          >
            {CATEGORIES.map((category) => (
              <MenuItem key={category} value={category}>
                {category}
              </MenuItem>
            ))}
          </TextField>
        )}
      />

      <Controller
        control={control}
        name="reminder"
        render={({ field }) => (
          <TextField
            select
            label="Reminder"
            fullWidth
            value={field.value}
            onChange={field.onChange}
          >
            {REMINDERS.map((reminder) => (
              <MenuItem key={reminder} value={reminder}>
                {reminder}
              </MenuItem>
            ))}
          </TextField>
        )}
      />

      <Stack direction="row" spacing={1.5} sx={{ mt: 1 }}>
        <Button onClick={onCancel} fullWidth color="inherit" disabled={submitting}>
          Cancel
        </Button>
        <Button type="submit" variant="contained" fullWidth loading={submitting}>
          {submitLabel}
        </Button>
      </Stack>
    </Box>
  );
}
