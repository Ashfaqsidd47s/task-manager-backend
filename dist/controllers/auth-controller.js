import { registerUser, loginUser } from '../services/auth-service.js';
import { config } from '../config/index.js';
export const login = async (req, res) => {
    const { token, user } = await loginUser(req.body.email, req.body.password);
    // Set secure HTTP-only cookie
    res.cookie('auth_token', token, {
        httpOnly: true, // Prevents JavaScript access (anti-XSS)
        secure: config.nodeEnv === 'production', // HTTPS only in prod
        sameSite: 'strict', // Prevents CSRF
        maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days in ms
        path: '/', // Available site-wide
    });
    // Send user data (no token in body!)
    res.status(200).json({
        message: 'Login successful',
        user,
    });
};
export const register = async (req, res) => {
    const { token, user } = await registerUser(req.body.name, req.body.email, req.body.password);
    // Optional: auto-login after register (common UX)
    res.cookie('auth_token', token, {
        httpOnly: true,
        secure: config.nodeEnv === 'production',
        sameSite: 'strict',
        maxAge: 7 * 24 * 60 * 60 * 1000,
        path: '/',
    });
    res.status(201).json({
        message: 'User registered successfully',
        user,
    });
};
export const logout = (_req, res) => {
    res.clearCookie('auth_token', {
        httpOnly: true,
        secure: config.nodeEnv === 'production',
        sameSite: 'strict',
        path: '/', // must match the path you set it with
    });
    res.status(200).json({
        message: 'Logged out successfully',
    });
};
//# sourceMappingURL=auth-controller.js.map