import { prisma } from '../lib/prisma.js';
import { NotFoundError, ValidationError } from '../utils/error.js';
import bcrypt from 'bcrypt';
import { getUsers } from '../services/user-service.js';
export const getMe = async (req, res) => {
    const userId = req.user.userId; // From auth middleware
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
export const getAllUsers = async (req, res) => {
    const filters = req.query; // Zod will validate inside service
    const result = await getUsers(filters);
    res.json(result);
};
export const updateMe = async (req, res) => {
    const userId = req.user.userId;
    // Get validated data from middleware
    const { name, email } = req.validatedBody;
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
export const updatePassword = async (req, res) => {
    const userId = req.user.userId;
    const { currentPassword, newPassword } = req.validatedBody;
    const user = await prisma.user.findUnique({ where: { id: userId } });
    if (!user)
        throw new NotFoundError('User not found');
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
//# sourceMappingURL=user-controller.js.map