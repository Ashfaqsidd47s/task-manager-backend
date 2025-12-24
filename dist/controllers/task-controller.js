import { createTask, getTaskById, updateTask, deleteTask, getTasks, } from '../services/task-service.js';
import {} from '../schemas/task-schema.js';
// Use plain Request – no custom AuthenticatedRequest
export const createTaskCtrl = async (req, res) => {
    const creatorId = req.user.userId;
    const data = req.validatedBody;
    const task = await createTask(creatorId, data);
    res.status(201).json({
        message: 'Task created successfully',
        data: task,
    });
};
export const getTask = async (req, res) => {
    const taskId = Number(req.params['id']);
    const userId = req.user.userId;
    const task = await getTaskById(taskId, userId);
    res.json({ data: task });
};
export const getAllTasks = async (req, res) => {
    const userId = req.user.userId;
    const filters = req.query; // Zod will validate inside service
    const result = await getTasks(userId, filters);
    res.json(result);
};
export const updateTaskCtrl = async (req, res) => {
    const taskId = Number(req.params['id']);
    const userId = req.user.userId;
    const data = req.validatedBody;
    const updatedTask = await updateTask(taskId, userId, data);
    res.json({
        message: 'Task updated successfully',
        data: updatedTask,
    });
};
export const deleteTaskCtrl = async (req, res) => {
    const taskId = Number(req.params['id']);
    const userId = req.user.userId;
    await deleteTask(taskId, userId);
    res.json({ message: 'Task deleted successfully' });
};
//# sourceMappingURL=task-controller.js.map