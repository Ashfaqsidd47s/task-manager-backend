// src/utils/date-utils.ts
import { z } from 'zod';
import { format, parse } from 'date-fns';

// Preferred frontend format: DD-MM-YYYY (or with time)
export const FRONTEND_DATE_FORMAT = 'dd-MM-yyyy';
export const FRONTEND_DATETIME_FORMAT = 'dd-MM-yyyy HH:mm';

// Zod schema for frontend-friendly date
export const frontendDateSchema = z.string().refine(
    (val) => {
        try {
            const parsed = parse(val, FRONTEND_DATE_FORMAT, new Date());
            return !isNaN(parsed.getTime());
        } catch {
            return false;
        }
    },
    { message: 'Invalid date format. Use DD-MM-YYYY' }
);

// Optional: with time
export const frontendDateTimeSchema = z.string().refine(
    (val) => {
        try {
            const parsed = parse(val, FRONTEND_DATETIME_FORMAT, new Date());
            return !isNaN(parsed.getTime());
        } catch {
            return false;
        }
    },
    { message: 'Invalid date format. Use DD-MM-YYYY HH:mm' }
);

// Convert frontend string to ISO Date
export function parseFrontendDate(dateStr: string, withTime = false): Date {
    const format = withTime ? FRONTEND_DATETIME_FORMAT : FRONTEND_DATE_FORMAT;
    const parsed = parse(dateStr, format, new Date());
    if (isNaN(parsed.getTime())) {
        throw new Error(`Invalid date: ${dateStr}`);
    }
    return parsed;
}

// Optional: Format ISO date back to frontend format (for responses)
export function formatForFrontend(date: Date | string): string {
    const d = typeof date === 'string' ? new Date(date) : date;
    return format(d, FRONTEND_DATE_FORMAT);
}
