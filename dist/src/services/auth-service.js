import { prisma } from "../lib/prisma";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
const JWT_SECRET = process.env.JWT_SECRET;
export const registerUser = async (name, email, password) => {
    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser)
        throw new Error("Email already in use");
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await prisma.user.create({
        data: {
            name,
            email,
            password: hashedPassword,
        },
        select: { id: true, name: true, email: true }, // Exclude password
    });
    return user;
};
export const loginUser = async (email, password) => {
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user)
        throw new Error("User not found");
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
        throw new Error("Incorrect password");
    const token = jwt.sign({ userId: user.id, email: user.email }, JWT_SECRET, { expiresIn: "7d" });
    return {
        token,
        user: { id: user.id, name: user.name, email: user.email }, // Exclude password
    };
};
