// src/routes/task.ts
import express from 'express';
import { authenticate } from '../middlewares/auth-middleware';
import { validateBody } from '../middlewares/validate-body';
import { createTaskSchema, updateTaskSchema } from '../schemas/task-schema';
import {
    createTaskCtrl,
    deleteTaskCtrl,
    getAllTasks,
    getTask,
    updateTaskCtrl,
} from '../controllers/task-controller';

const router = express.Router();

router.use(authenticate);

router.post('/', validateBody(createTaskSchema), createTaskCtrl);
router.get('/', getAllTasks);
router.get('/:id', getTask);
router.patch('/:id', validateBody(updateTaskSchema), updateTaskCtrl);
router.delete('/:id', deleteTaskCtrl);

export default router;
