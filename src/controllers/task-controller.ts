// src/controllers/task-controller.ts
import type { Request, Response } from 'express';
import {
    createTask,
    getTaskById,
    updateTask,
    deleteTask,
    getTasks,
} from '../services/task-service.js';
import {
    type CreateTaskInput,
    type GetTasksFilter,
    type UpdateTaskInput,
} from '../schemas/task-schema.js';

// Use plain Request – no custom AuthenticatedRequest
export const createTaskCtrl = async (req: Request<{}, {}, CreateTaskInput>, res: Response) => {
    const creatorId = req.user!.userId;
    const data = req.validatedBody as CreateTaskInput;

    const task = await createTask(creatorId, data);
    res.status(201).json({
        message: 'Task created successfully',
        data: task,
    });
};

export const getTask = async (req: Request, res: Response) => {
    const taskId = Number(req.params['id']);
    const userId = req.user!.userId;

    const task = await getTaskById(taskId, userId);
    res.json({ data: task });
};

export const getAllTasks = async (req: Request, res: Response) => {
    const userId = req.user!.userId;
    const filters = req.query as unknown as GetTasksFilter; // Zod will validate inside service

    const result = await getTasks(userId, filters);

    res.json(result);
};

export const updateTaskCtrl = async (
    req: Request<{ id: string }, {}, UpdateTaskInput>,
    res: Response
) => {
    const taskId = Number(req.params['id']);
    const userId = req.user!.userId;
    const data = req.validatedBody as UpdateTaskInput;

    const updatedTask = await updateTask(taskId, userId, data);
    res.json({
        message: 'Task updated successfully',
        data: updatedTask,
    });
};

export const deleteTaskCtrl = async (req: Request, res: Response) => {
    const taskId = Number(req.params['id']);
    const userId = req.user!.userId;

    await deleteTask(taskId, userId);
    res.json({ message: 'Task deleted successfully' });
};
