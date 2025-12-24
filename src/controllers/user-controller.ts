import type { Request, Response } from 'express';
import { prisma } from '../lib/prisma.js';
import { NotFoundError, ValidationError } from '../utils/error.js';
import type z from 'zod';
import bcrypt from 'bcrypt';
import type { updatePasswordSchema, updateUserSchema, UserFilter } from '../schemas/user-schema.js';
import { getUsers } from '../services/user-service.js';

export const getMe = async (req: Request, res: Response) => {
    const userId = req.user!.userId; // From auth middleware

    const user = await prisma.user.findUnique({
        where: { id: userId },
        select: {
            id: true,
            name: true,
            email: true,
            // Add more fields if needed (but NEVER password!)
        },
    });

    if (!user) {
        throw new NotFoundError('User not found'); // Just in case
    }

    res.status(200).json({
        data: user,
    });
};

export const getAllUsers = async (req: Request, res: Response) => {
    const filters = req.query as unknown as UserFilter; // Zod will validate inside service

    const result = await getUsers(filters);

    res.json(result);
};

export const updateMe = async (req: Request, res: Response) => {
    const userId = req.user!.userId;

    // Get validated data from middleware
    const { name, email } = req.validatedBody as z.infer<typeof updateUserSchema>;

    // Optional: Extra business logic (e.g., check if email is already taken)
    if (email) {
        const existingUser = await prisma.user.findUnique({ where: { email } });
        if (existingUser && existingUser.id !== userId) {
            throw new ValidationError({
                email: ['Email already in use'],
            });
        }
    }

    // Update user
    const updatedUser = await prisma.user.update({
        where: { id: userId },
        data: {
            ...(name && { name }),
            ...(email && { email }),
        },
        select: {
            id: true,
            name: true,
            email: true,
        },
    });

    res.status(200).json({
        message: 'Profile updated successfully',
        data: updatedUser,
    });
};

export const updatePassword = async (req: Request, res: Response) => {
    const userId = req.user!.userId;
    const { currentPassword, newPassword } = req.validatedBody as z.infer<
        typeof updatePasswordSchema
    >;

    const user = await prisma.user.findUnique({ where: { id: userId } });
    if (!user) throw new NotFoundError('User not found');

    const isMatch = await bcrypt.compare(currentPassword, user.password);
    if (!isMatch) {
        throw new ValidationError({ currentPassword: ['Incorrect current password'] });
    }

    const hashedNew = await bcrypt.hash(newPassword, 10);

    await prisma.user.update({
        where: { id: userId },
        data: { password: hashedNew },
    });

    res.json({ message: 'Password updated successfully' });
};
