export class UnauthorizedError extends Error {
    constructor(message = 'Unauthorized') {
        super(message);
        this.name = 'UnauthorizedError';
    }
}

export class ValidationError extends Error {
    public readonly fieldErrors: Record<string, string[]>;

    constructor(fieldErrors: Record<string, string[]>) {
        super('Validation failed');
        this.name = 'ValidationError';
        this.fieldErrors = fieldErrors;
    }
}

export class ForbiddenError extends Error {
    constructor(message = 'Forbidden') {
        super(message);
        this.name = 'ForbiddenError';
    }
}

export class NotFoundError extends Error {
    constructor(message = 'Not found') {
        super(message);
        this.name = 'NotFoundError';
    }
}
