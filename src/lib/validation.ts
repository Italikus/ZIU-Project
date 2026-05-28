import { z } from 'zod';

export const taskSchema = z.object({
  title: z.string().trim().min(1, 'Title is required').max(120, 'Title must be 120 characters or fewer'),
  description: z.string().trim().max(1000, 'Description is too long').optional(),
  dueDate: z
    .string()
    .min(1, 'Due date is required')
    .refine((value) => !Number.isNaN(Date.parse(value)), 'Enter a valid date'),
  priority: z.enum(['low', 'medium', 'high']),
  category: z.string().min(1, 'Category is required'),
  reminder: z.string().optional(),
});

export type TaskFormValues = z.infer<typeof taskSchema>;
