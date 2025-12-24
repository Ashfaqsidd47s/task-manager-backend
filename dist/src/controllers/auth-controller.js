// src/controllers/auth-controller.ts
// No more validation mess – fully typed!
import { registerUser, loginUser } from "../services/auth-service";
import z from "zod";
// Define schemas once
export const registerSchema = z.object({
    name: z.string().min(1, "Name is required"),
    email: z.string().email("Invalid email format"),
    password: z.string().min(8, "Password must be at least 8 characters"),
});
export const loginSchema = z.object({
    email: z.string().email("Invalid email format"),
    password: z.string().min(8, "Password must be at least 8 characters"),
});
// Controllers – clean, typed, no try/catch for validation
export const register = async (req, // Fully typed body!
res) => {
    const { name, email, password } = req.body; // TypeScript knows the shape
    try {
        const user = await registerUser(name, email, password);
        res.status(201).json({ data: user });
    }
    catch (err) {
        res.status(400).json({ error: { message: err.message } });
    }
};
export const login = async (req, res) => {
    const { email, password } = req.body; // Fully typed
    try {
        const data = await loginUser(email, password);
        res.json({ data });
    }
    catch (err) {
        res.status(401).json({ error: { message: err.message } });
    }
};
