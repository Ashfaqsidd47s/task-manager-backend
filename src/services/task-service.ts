// src/services/task-service.ts
import { prisma } from '../lib/prisma.js';
import { NotFoundError, ForbiddenError, ValidationError } from '../utils/error.js';
import {
    taskFilterSchema,
    type CreateTaskInput,
    type GetTasksFilter,
    type TaskSortField,
    type UpdateTaskInput,
} from '../schemas/task-schema.js';
import { parseFrontendDate } from '../utils/date-utils.js';

export const createTask = async (creatorId: number, data: CreateTaskInput) => {
    // Optional: Check if assignedToId exists
    const assignee = await prisma.user.findUnique({
        where: { id: data.assignedToId },
    });
    if (!assignee) {
        throw new ValidationError({ assignedToId: ['User not found'] });
    }

    const task = await prisma.task.create({
        data: {
            title: data.title,
            description: data.description,
            dueDate: data.dueDate,
            priority: data.priority,
            status: data.status,
            creatorId,
            assignedToId: data.assignedToId,
        },
        select: {
            id: true,
            title: true,
            description: true,
            dueDate: true,
            priority: true,
            status: true,
            creatorId: true,
            assignedToId: true,
            createdAt: true,
            updatedAt: true,
        },
    });

    return task;
};

export const getTasks = async (userId: number, filters: GetTasksFilter) => {
    const parsedResult = taskFilterSchema.safeParse(filters);

    if (!parsedResult.success) {
        // Invalid filters → return empty results gracefully
        return {
            results: [],
            total: 0,
            page: 1, // or use default from schema
            limit: 20, // or use default from schema
            totalPages: 0,
            message: 'No tasks found matching criteria', // optional friendly message
        };
    }

    const parsed = parsedResult.data;
    const where: any = {};

    if (parsed.myTasks) {
        if (parsed.myTasks === 'created') {
            where.creatorId = userId;
        } else if (parsed.myTasks === 'assigned') {
            where.assignedToId = userId;
        } else if (parsed.myTasks === 'both') {
            where.OR = [{ creatorId: userId }, { assignedToId: userId }];
        }
    }

    if (parsed.search) {
        where.AND = where.AND || [];
        where.AND.push({
            OR: [
                { title: { contains: parsed.search, mode: 'insensitive' } },
                { description: { contains: parsed.search, mode: 'insensitive' } },
            ],
        });
    }

    if (parsed.status) {
        where.status = parsed.status;
    } else if (parsed.statusIn) {
        where.status = { in: parsed.statusIn };
    }

    if (parsed.priority) {
        where.priority = parsed.priority;
    } else if (parsed.priorityIn) {
        where.priority = { in: parsed.priorityIn };
    }

    if (parsed.dueDateFrom || parsed.dueDateTo) {
        where.dueDate = {};
        if (parsed.dueDateFrom) where.dueDate.gte = parseFrontendDate(parsed.dueDateFrom);
        if (parsed.dueDateTo) where.dueDate.lte = parseFrontendDate(parsed.dueDateTo);
    }

    //pagination
    const skip = (parsed.page - 1) * parsed.limit;
    const take = parsed.limit;

    //sorting
    const orderBy = parsed.sortBy
        ? { [parsed.sortBy as TaskSortField]: parsed.sortOrder ?? 'desc' }
        : ({ createdAt: 'desc' } as const);

    const [tasks, total] = await Promise.all([
        prisma.task.findMany({
            where,
            orderBy,
            skip,
            take,
            include: {
                creator: { select: { id: true, name: true, email: true } },
                assignedTo: { select: { id: true, name: true, email: true } },
            },
        }),
        prisma.task.count({ where }),
    ]);

    const totalPages = Math.ceil(total / parsed.limit);

    return {
        results: tasks,
        total,
        page: parsed.page,
        limit: parsed.limit,
        totalPages,
        next: parsed.page < totalPages ? parsed.page + 1 : null,
        previous: parsed.page > 1 ? parsed.page - 1 : null,
    };
};

export const getTaskById = async (taskId: number, userId: number) => {
    const task = await prisma.task.findUnique({
        where: { id: taskId },
        include: {
            creator: { select: { id: true, name: true, email: true } },
            assignedTo: { select: { id: true, name: true, email: true } },
        },
    });

    if (!task) {
        throw new NotFoundError('Task not found');
    }

    if (task.creatorId !== userId && task.assignedToId !== userId) {
        throw new ForbiddenError('You are not authorized to view this task');
    }

    return task;
};

export const updateTask = async (taskId: number, userId: number, data: UpdateTaskInput) => {
    const task = await prisma.task.findUnique({ where: { id: taskId } });

    if (!task) {
        throw new NotFoundError('Task not found');
    }

    const isCreator = task.creatorId === userId;
    const isAssignee = task.assignedToId === userId;

    // Must be either creator or assignee
    if (!isCreator && !isAssignee) {
        throw new ForbiddenError('You are not authorized to update this task');
    }

    // If changing assignee, check if new assignee exists
    if (data.assignedToId && data.assignedToId !== task.assignedToId) {
        if (!isCreator) {
            throw new ForbiddenError('Only the creator can change the assignee');
        }
        const newAssignee = await prisma.user.findUnique({
            where: { id: data.assignedToId },
        });
        if (!newAssignee) {
            throw new ValidationError({ assignedToId: ['User not found'] });
        }
    }

    // Use explicit object with optional fields (Prisma loves this)
    const updateData: any = {}; // Temporary any to bypass strict TS

    if (data.status !== undefined) {
        updateData.status = data.status;
    }

    // Restricted fields: only creator can update these
    if (isCreator) {
        if (data.title !== undefined) updateData.title = data.title;
        if (data.description !== undefined) updateData.description = data.description;
        if (data.dueDate !== undefined) updateData.dueDate = data.dueDate;
        if (data.priority !== undefined) updateData.priority = data.priority;
        if (data.assignedToId !== undefined) updateData.assignedToId = data.assignedToId;
    } else if (
        // Assignee tried to update restricted fields → reject
        data.title !== undefined ||
        data.description !== undefined ||
        data.dueDate !== undefined ||
        data.priority !== undefined ||
        data.assignedToId !== undefined
    ) {
        throw new ForbiddenError('You can only update the status of this task');
    }

    if (Object.keys(updateData).length === 0) {
        return task;
    }

    const updatedTask = await prisma.task.update({
        where: { id: taskId },
        data: updateData,
        select: {
            id: true,
            title: true,
            description: true,
            dueDate: true,
            priority: true,
            status: true,
            creatorId: true,
            assignedToId: true,
            createdAt: true,
            updatedAt: true,
            assignedTo: { select: { id: true, name: true, email: true } },
        },
    });
    return updatedTask;
};

export const deleteTask = async (taskId: number, userId: number) => {
    const task = await prisma.task.findUnique({ where: { id: taskId } });

    if (!task) {
        throw new NotFoundError('Task not found');
    }

    // Only creator can delete (or admin later)
    if (task.creatorId !== userId) {
        throw new ForbiddenError('Only the creator can delete this task');
    }

    await prisma.task.delete({ where: { id: taskId } });
    return { message: 'Task deleted successfully' };
};
