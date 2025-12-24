// src/types/prisma.ts
import { TaskPriority, TaskStatus } from '../generated/prisma/enums.js';
// Extract values as readonly tuples (works everywhere)
export const taskPriorityValues = [
    TaskPriority.LOW,
    TaskPriority.MEDIUM,
    TaskPriority.HIGH,
    TaskPriority.URGENT,
];
export const taskStatusValues = [
    TaskStatus.TO_DO,
    TaskStatus.IN_PROGRESS,
    TaskStatus.COMPLETED,
    TaskStatus.REVIEW,
];
// Zod schemas
import { z } from 'zod';
export const taskPrioritySchema = z.enum(taskPriorityValues);
export const taskStatusSchema = z.enum(taskStatusValues);
//# sourceMappingURL=prisma.js.map