import z from 'zod';

export const updateUserSchema = z.object({
    name: z.string().min(1, 'Name is required').optional(),
    email: z.string().email('Invalid email format').optional(),
});

export const updatePasswordSchema = z.object({
    currentPassword: z.string().min(1, 'Current password required'),
    newPassword: z.string().min(8, 'Password must be at least 8 characters'),
});

export const userFilterSchema = z.object({
    page: z.number().default(1),
    limit: z.number().default(20),
});

export type UserFilter = z.infer<typeof userFilterSchema>;
export type UpdateUserInput = z.infer<typeof updateUserSchema>;
export type UpdatePasswordInput = z.infer<typeof updatePasswordSchema>;
