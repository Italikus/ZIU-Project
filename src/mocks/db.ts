import type { Task, TaskDraft, UpdateTaskPatch } from '../types/task';
import { isoDaysFromToday } from '../lib/date';

const STORAGE_KEY = 'ziu-task-manager.tasks';

function seedTasks(): Task[] {
  return [
    {
      id: 'seed-1',
      title: 'Design lo-fi wireframes',
      description:
        'Create wireframes for all mobile screens including dashboard, add task and task detail views.',
      dueDate: isoDaysFromToday(0),
      priority: 'high',
      category: 'Work',
      status: 'in_progress',
      progress: 40,
      reminder: 'Tomorrow 9:00',
      createdAt: isoDaysFromToday(-8),
    },
    {
      id: 'seed-2',
      title: 'Review MUI components',
      description: 'Audit the component library for the dark theme.',
      dueDate: isoDaysFromToday(-2),
      priority: 'medium',
      category: 'Work',
      status: 'completed',
      progress: 100,
      createdAt: isoDaysFromToday(-9),
    },
    {
      id: 'seed-3',
      title: 'Buy groceries',
      dueDate: isoDaysFromToday(0),
      priority: 'low',
      category: 'Personal',
      status: 'pending',
      progress: 0,
      createdAt: isoDaysFromToday(-1),
    },
    {
      id: 'seed-4',
      title: 'Call dentist',
      dueDate: isoDaysFromToday(4),
      priority: 'medium',
      category: 'Personal',
      status: 'pending',
      progress: 0,
      createdAt: isoDaysFromToday(-1),
    },
    {
      id: 'seed-5',
      title: 'Write project report',
      description: 'Summarise the semester project and submit it for review.',
      dueDate: isoDaysFromToday(6),
      priority: 'high',
      category: 'Work',
      status: 'in_progress',
      progress: 20,
      reminder: 'In 3 days',
      createdAt: isoDaysFromToday(-3),
    },
    {
      id: 'seed-6',
      title: 'Fix overdue login bug',
      description: 'Investigate the regression reported by QA.',
      dueDate: isoDaysFromToday(-1),
      priority: 'high',
      category: 'Work',
      status: 'pending',
      progress: 0,
      createdAt: isoDaysFromToday(-5),
    },
    {
      id: 'seed-7',
      title: 'Morning run',
      dueDate: isoDaysFromToday(-3),
      priority: 'low',
      category: 'Health',
      status: 'completed',
      progress: 100,
      createdAt: isoDaysFromToday(-4),
    },
    {
      id: 'seed-8',
      title: 'Prepare presentation',
      description: 'Slides for the project defence.',
      dueDate: isoDaysFromToday(0),
      priority: 'medium',
      category: 'Work',
      status: 'pending',
      progress: 0,
      createdAt: isoDaysFromToday(-2),
    },
    {
      id: 'seed-9',
      title: 'Read WCAG guidelines',
      description: 'Focus on contrast and keyboard navigation requirements.',
      dueDate: isoDaysFromToday(2),
      priority: 'medium',
      category: 'Work',
      status: 'in_progress',
      progress: 60,
      createdAt: isoDaysFromToday(-2),
    },
    {
      id: 'seed-10',
      title: 'Water the plants',
      dueDate: isoDaysFromToday(1),
      priority: 'low',
      category: 'Personal',
      status: 'pending',
      progress: 0,
      createdAt: isoDaysFromToday(-1),
    },
    {
      id: 'seed-11',
      title: 'Order groceries online',
      dueDate: isoDaysFromToday(3),
      priority: 'low',
      category: 'Shopping',
      status: 'pending',
      progress: 0,
      createdAt: isoDaysFromToday(0),
    },
  ];
}

function load(): Task[] {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    const seed = seedTasks();
    persist(seed);
    return seed;
  }
  try {
    return JSON.parse(raw) as Task[];
  } catch {
    const seed = seedTasks();
    persist(seed);
    return seed;
  }
}

function persist(tasks: Task[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

export const db = {
  list(): Task[] {
    return load();
  },
  get(id: string): Task | undefined {
    return load().find((t) => t.id === id);
  },
  create(draft: TaskDraft): Task {
    const task: Task = {
      ...draft,
      id: crypto.randomUUID(),
      status: 'pending',
      progress: 0,
      createdAt: isoDaysFromToday(0),
    };
    persist([task, ...load()]);
    return task;
  },
  update(id: string, patch: UpdateTaskPatch): Task | undefined {
    const all = load();
    const index = all.findIndex((t) => t.id === id);
    if (index === -1) return undefined;
    const updated: Task = { ...all[index], ...patch, id };
    all[index] = updated;
    persist(all);
    return updated;
  },
  remove(id: string): boolean {
    const all = load();
    const next = all.filter((t) => t.id !== id);
    persist(next);
    return next.length < all.length;
  },
};
