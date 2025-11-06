import { Request, Response, NextFunction } from 'express';
import logger from '../config/logger';
import { ApiResponse, AppError } from '../types/api';
import { config } from '../config/env';

/**
 * 404 Not Found handler
 */
export const notFoundHandler = (req: Request, res: Response): void => {
  const response: ApiResponse = {
    success: false,
    error: `Route ${req.originalUrl} not found`,
    meta: {
      timestamp: new Date().toISOString(),
    },
  };

  res.status(404).json(response);
};

/**
 * Global error handler
 */
export const errorHandler = (
  error: Error,
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  let statusCode = 500;
  let message = 'Internal server error';
  let details: any = undefined;

  // Handle known application errors
  if (error instanceof AppError) {
    statusCode = error.statusCode;
    message = error.message;
    details = (error as any).details;
  }
  // Handle Prisma errors
  else if (error.name === 'PrismaClientKnownRequestError') {
    const prismaError = error as any;
    switch (prismaError.code) {
      case 'P2002':
        statusCode = 409;
        message = 'Resource already exists';
        details = {
          field: prismaError.meta?.target?.[0],
          code: prismaError.code,
        };
        break;
      case 'P2025':
        statusCode = 404;
        message = 'Resource not found';
        details = {
          code: prismaError.code,
        };
        break;
      case 'P2003':
        statusCode = 400;
        message = 'Invalid reference';
        details = {
          field: prismaError.meta?.field_name,
          code: prismaError.code,
        };
        break;
      default:
        statusCode = 500;
        message = 'Database error';
        details = {
          code: prismaError.code,
        };
    }
  }
  // Handle JWT errors
  else if (error.name === 'JsonWebTokenError') {
    statusCode = 401;
    message = 'Invalid token';
  }
  else if (error.name === 'TokenExpiredError') {
    statusCode = 401;
    message = 'Token expired';
  }
  // Handle validation errors
  else if (error.name === 'ValidationError') {
    statusCode = 400;
    message = error.message;
    details = (error as any).details;
  }
  // Handle multer errors (file upload)
  else if (error.name === 'MulterError') {
    const multerError = error as any;
    switch (multerError.code) {
      case 'LIMIT_FILE_SIZE':
        statusCode = 413;
        message = 'File too large';
        break;
      case 'LIMIT_FILE_COUNT':
        statusCode = 400;
        message = 'Too many files';
        break;
      case 'LIMIT_UNEXPECTED_FILE':
        statusCode = 400;
        message = 'Unexpected file field';
        break;
      default:
        statusCode = 400;
        message = 'File upload error';
    }
    details = {
      code: multerError.code,
      limit: multerError.limit,
    };
  }

  // Log error details
  const logData = {
    error: {
      name: error.name,
      message: error.message,
      stack: error.stack,
      statusCode,
    },
    request: {
      method: req.method,
      url: req.originalUrl,
      headers: req.headers,
      body: req.body,
      params: req.params,
      query: req.query,
      user: req.user,
    },
    timestamp: new Date().toISOString(),
  };

  if (statusCode >= 500) {
    logger.error('Server error:', logData);
  } else {
    logger.warn('Client error:', logData);
  }

  // Prepare error response
  const response: ApiResponse = {
    success: false,
    error: message,
    meta: {
      timestamp: new Date().toISOString(),
      requestId: req.headers['x-request-id'] as string || undefined,
    },
  };

  // Include details in development or for specific error types
  if (config.NODE_ENV === 'development' || details) {
    response.message = details ? JSON.stringify(details) : undefined;
  }

  // Include stack trace in development
  if (config.NODE_ENV === 'development' && error.stack) {
    (response as any).stack = error.stack;
  }

  res.status(statusCode).json(response);
};

/**
 * Async error wrapper for route handlers
 */
export const asyncHandler = (fn: Function) => {
  return (req: Request, res: Response, next: NextFunction) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};

/**
 * Custom error class for API errors
 */
export class APIError extends AppError {
  public details?: any;

  constructor(message: string, statusCode: number = 500, details?: any) {
    super(message, statusCode);
    this.details = details;
    this.name = 'APIError';
  }
}

/**
 * Validation error class
 */
export class ValidationError extends APIError {
  constructor(message: string, details?: any) {
    super(message, 400, details);
    this.name = 'ValidationError';
  }
}

/**
 * Authentication error class
 */
export class AuthenticationError extends APIError {
  constructor(message: string = 'Authentication failed') {
    super(message, 401);
    this.name = 'AuthenticationError';
  }
}

/**
 * Authorization error class
 */
export class AuthorizationError extends APIError {
  constructor(message: string = 'Access denied') {
    super(message, 403);
    this.name = 'AuthorizationError';
  }
}

/**
 * Not found error class
 */
export class NotFoundError extends APIError {
  constructor(resource: string = 'Resource') {
    super(`${resource} not found`, 404);
    this.name = 'NotFoundError';
  }
}

/**
 * Conflict error class
 */
export class ConflictError extends APIError {
  constructor(message: string = 'Resource conflict') {
    super(message, 409);
    this.name = 'ConflictError';
  }
}

/**
 * Rate limit error class
 */
export class RateLimitError extends APIError {
  constructor(message: string = 'Rate limit exceeded') {
    super(message, 429);
    this.name = 'RateLimitError';
  }
}

export default {
  notFoundHandler,
  errorHandler,
  asyncHandler,
  APIError,
  ValidationError,
  AuthenticationError,
  AuthorizationError,
  NotFoundError,
  ConflictError,
  RateLimitError,
};