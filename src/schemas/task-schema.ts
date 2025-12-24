// src/schemas/task.ts
import { z } from 'zod';
import { taskPriorityValues, taskStatusValues } from '../types/prisma.js';
import { frontendDateSchema } from '../utils/date-utils.js';

// Now Zod enums are 100% identical to Prisma
const taskPrioritySchema = z.enum(taskPriorityValues);
const taskStatusSchema = z.enum(taskStatusValues);

export const createTaskSchema = z.object({
    title: z.string().min(1, 'Title is required'),
    description: z.string().min(1, 'Description is required'),
    dueDate: z.iso.datetime({ message: 'Invalid date format' }),
    priority: taskPrioritySchema,
    status: taskStatusSchema,
    assignedToId: z.number().int().positive('Invalid assignee ID'),
});

export const updateTaskSchema = z.object({
    title: z.string().min(1).optional(),
    description: z.string().min(1).optional(),
    dueDate: z.iso.datetime({ message: 'Invalid date format' }).optional(),
    priority: taskPrioritySchema.default('MEDIUM'),
    status: taskStatusSchema.default('TO_DO'),
    assignedToId: z.number().int().positive('Invalid assignee ID').optional(),
});

export const taskFilterSchema = z.object({
    search: z.string().optional(),
    status: z.enum(['PENDING', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED']).optional(),
    statusIn: z
        .string()
        .transform((val) => val.split(','))
        .pipe(z.array(z.enum(['PENDING', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED'])))
        .optional(),
    priority: z.enum(['LOW', 'MEDIUM', 'HIGH', 'URGENT']).optional(),
    priorityIn: z
        .string()
        .transform((val) => val.split(','))
        .pipe(z.array(z.enum(['LOW', 'MEDIUM', 'HIGH', 'URGENT'])))
        .optional(),
    dueDateFrom: frontendDateSchema.optional(),
    dueDateTo: frontendDateSchema.optional(),
    page: z.coerce.number().int().min(1).default(1),
    limit: z.coerce.number().int().min(1).max(100).default(20),
    sortBy: z.enum(['createdAt', 'dueDate', 'title', 'priority', 'status']).optional(),
    sortOrder: z.enum(['asc', 'desc']).optional().default('desc'),
    myTasks: z.enum(['created', 'assigned', 'both']).optional(),
});

export type TaskSortField = 'createdAt' | 'dueDate' | 'title' | 'priority' | 'status';

export type GetTasksFilter = z.infer<typeof taskFilterSchema>;
export type CreateTaskInput = z.infer<typeof createTaskSchema>;
export type UpdateTaskInput = z.infer<typeof updateTaskSchema>;
