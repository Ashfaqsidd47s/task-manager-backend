import { prisma } from '../lib/prisma.js';
import { userFilterSchema, type UserFilter } from '../schemas/user-schema.js';
import { NotFoundError } from '../utils/error.js';

export const getMyDetails = async (userId: number) => {
    const user = await prisma.user.findUnique({
        where: { id: userId },
        select: {
            id: true,
            name: true,
            email: true,
        },
    });

    if (!user) {
        throw new NotFoundError('User not found'); // Just in case
    }

    return user;
};

export const getUsers = async (filters: UserFilter) => {
    const parsedResult = userFilterSchema.safeParse(filters);
    if (!parsedResult.success) {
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

    const skip = (parsed.page - 1) * parsed.limit;
    const take = parsed.limit;

    const [users, total] = await Promise.all([
        prisma.user.findMany({
            skip,
            take,
            select: {
                id: true,
                name: true,
                email: true,
            },
        }),
        prisma.user.count(),
    ]);

    const totalPages = Math.ceil(total / parsed.limit);

    return {
        results: users,
        total,
        page: parsed.page, // or use default from schema
        limit: parsed.limit, // or use default from schema
        totalPages,
        next: parsed.page < totalPages ? parsed.page + 1 : null,
        previous: parsed.page > 1 ? parsed.page - 1 : null,
    };
};
