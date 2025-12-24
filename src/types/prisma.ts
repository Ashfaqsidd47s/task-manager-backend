// src/types/prisma.ts
import { TaskPriority, TaskStatus } from '../generated/prisma/enums.js';

export type { TaskPriority, TaskStatus };

// Extract values as readonly tuples (works everywhere)
export const taskPriorityValues = [
    TaskPriority.LOW,
    TaskPriority.MEDIUM,
    TaskPriority.HIGH,
    TaskPriority.URGENT,
] as const;

export const taskStatusValues = [
    TaskStatus.TO_DO,
    TaskStatus.IN_PROGRESS,
    TaskStatus.COMPLETED,
    TaskStatus.REVIEW,
] as const;

// Zod schemas
import { z } from 'zod';

export const taskPrioritySchema = z.enum(taskPriorityValues);
export const taskStatusSchema = z.enum(taskStatusValues);
