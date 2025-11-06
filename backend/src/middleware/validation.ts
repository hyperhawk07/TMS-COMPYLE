import { Request, Response, NextFunction } from 'express';
import { body, param, query, validationResult } from 'express-validator';
import { ApiResponse } from '../types/api';

/**
 * Validation middleware factory
 */
export const validate = (validations: any[]) => {
  return async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    // Run all validations
    await Promise.all(validations.map(validation => validation.run(req)));

    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      const response: ApiResponse = {
        success: false,
        error: 'Validation failed',
        message: errors.array().map(error => `${error.param}: ${error.msg}`).join(', '),
      };
      res.status(400).json(response);
      return;
    }

    next();
  };
};

// Common validation rules
export const validationRules = {
  // User validations
  login: [
    body('email')
      .isEmail()
      .normalizeEmail()
      .withMessage('Valid email is required'),
    body('password')
      .isLength({ min: 1 })
      .withMessage('Password is required'),
    body('clientDomain')
      .isLength({ min: 1 })
      .withMessage('Client domain is required'),
  ],

  register: [
    body('email')
      .isEmail()
      .normalizeEmail()
      .withMessage('Valid email is required'),
    body('password')
      .isLength({ min: 8 })
      .withMessage('Password must be at least 8 characters long')
      .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/)
      .withMessage('Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character'),
    body('firstName')
      .isLength({ min: 1, max: 100 })
      .trim()
      .withMessage('First name is required and must be less than 100 characters'),
    body('lastName')
      .isLength({ min: 1, max: 100 })
      .trim()
      .withMessage('Last name is required and must be less than 100 characters'),
    body('clientDomain')
      .isLength({ min: 1 })
      .withMessage('Client domain is required'),
  ],

  changePassword: [
    body('currentPassword')
      .isLength({ min: 1 })
      .withMessage('Current password is required'),
    body('newPassword')
      .isLength({ min: 8 })
      .withMessage('New password must be at least 8 characters long')
      .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/)
      .withMessage('New password must contain at least one uppercase letter, one lowercase letter, one number, and one special character'),
  ],

  // Project validations
  createProject: [
    body('name')
      .isLength({ min: 1, max: 255 })
      .trim()
      .withMessage('Project name is required and must be less than 255 characters'),
    body('description')
      .optional()
      .isLength({ max: 1000 })
      .trim()
      .withMessage('Description must be less than 1000 characters'),
    body('projectManagerId')
      .isUUID()
      .withMessage('Valid project manager ID is required'),
    body('priority')
      .isIn(['very_high', 'high', 'medium', 'low'])
      .withMessage('Priority must be very_high, high, medium, or low'),
    body('startDate')
      .optional()
      .isISO8601()
      .toDate()
      .withMessage('Start date must be a valid date'),
    body('endDate')
      .optional()
      .isISO8601()
      .toDate()
      .withMessage('End date must be a valid date'),
  ],

  updateProject: [
    body('name')
      .optional()
      .isLength({ min: 1, max: 255 })
      .trim()
      .withMessage('Project name must be less than 255 characters'),
    body('description')
      .optional()
      .isLength({ max: 1000 })
      .trim()
      .withMessage('Description must be less than 1000 characters'),
    body('status')
      .optional()
      .isIn(['active', 'completed', 'on_hold', 'cancelled'])
      .withMessage('Status must be active, completed, on_hold, or cancelled'),
    body('priority')
      .optional()
      .isIn(['very_high', 'high', 'medium', 'low'])
      .withMessage('Priority must be very_high, high, medium, or low'),
    body('startDate')
      .optional()
      .isISO8601()
      .toDate()
      .withMessage('Start date must be a valid date'),
    body('endDate')
      .optional()
      .isISO8601()
      .toDate()
      .withMessage('End date must be a valid date'),
  ],

  // Task validations
  createTask: [
    body('title')
      .isLength({ min: 1, max: 255 })
      .trim()
      .withMessage('Task title is required and must be less than 255 characters'),
    body('description')
      .optional()
      .isLength({ max: 1000 })
      .trim()
      .withMessage('Description must be less than 1000 characters'),
    body('projectId')
      .isUUID()
      .withMessage('Valid project ID is required'),
    body('assigneeId')
      .optional()
      .isUUID()
      .withMessage('Valid assignee ID is required'),
    body('priority')
      .isIn(['very_high', 'high', 'medium', 'low'])
      .withMessage('Priority must be very_high, high, medium, or low'),
    body('tag')
      .isIn([
        'minor_issue',
        'major_issue',
        'bug_fix',
        'configuration',
        'enhancement',
        'minor_enhancement',
        'major_enhancement',
      ])
      .withMessage('Tag must be a valid task tag'),
    body('estimatedHours')
      .optional()
      .isInt({ min: 1, max: 1000 })
      .withMessage('Estimated hours must be between 1 and 1000'),
    body('dueDate')
      .optional()
      .isISO8601()
      .toDate()
      .withMessage('Due date must be a valid date'),
  ],

  updateTask: [
    body('title')
      .optional()
      .isLength({ min: 1, max: 255 })
      .trim()
      .withMessage('Task title must be less than 255 characters'),
    body('description')
      .optional()
      .isLength({ max: 1000 })
      .trim()
      .withMessage('Description must be less than 1000 characters'),
    body('status')
      .optional()
      .isIn(['todo', 'in_progress', 'done', 'cancelled'])
      .withMessage('Status must be todo, in_progress, done, or cancelled'),
    body('priority')
      .optional()
      .isIn(['very_high', 'high', 'medium', 'low'])
      .withMessage('Priority must be very_high, high, medium, or low'),
    body('tag')
      .optional()
      .isIn([
        'minor_issue',
        'major_issue',
        'bug_fix',
        'configuration',
        'enhancement',
        'minor_enhancement',
        'major_enhancement',
      ])
      .withMessage('Tag must be a valid task tag'),
    body('estimatedHours')
      .optional()
      .isInt({ min: 1, max: 1000 })
      .withMessage('Estimated hours must be between 1 and 1000'),
    body('actualHours')
      .optional()
      .isInt({ min: 0, max: 1000 })
      .withMessage('Actual hours must be between 0 and 1000'),
    body('dueDate')
      .optional()
      .isISO8601()
      .toDate()
      .withMessage('Due date must be a valid date'),
  ],

  // Team validations
  createTeam: [
    body('name')
      .isLength({ min: 1, max: 255 })
      .trim()
      .withMessage('Team name is required and must be less than 255 characters'),
    body('projectId')
      .isUUID()
      .withMessage('Valid project ID is required'),
    body('teamLeadId')
      .isUUID()
      .withMessage('Valid team lead ID is required'),
    body('description')
      .optional()
      .isLength({ max: 1000 })
      .trim()
      .withMessage('Description must be less than 1000 characters'),
  ],

  // Meeting validations
  createMeeting: [
    body('title')
      .isLength({ min: 1, max: 255 })
      .trim()
      .withMessage('Meeting title is required and must be less than 255 characters'),
    body('description')
      .optional()
      .isLength({ max: 1000 })
      .trim()
      .withMessage('Description must be less than 1000 characters'),
    body('startTime')
      .isISO8601()
      .toDate()
      .withMessage('Start time must be a valid date'),
    body('endTime')
      .isISO8601()
      .toDate()
      .withMessage('End time must be a valid date'),
    body('attendees')
      .isArray({ min: 1 })
      .withMessage('At least one attendee is required'),
    body('attendees.*.email')
      .isEmail()
      .normalizeEmail()
      .withMessage('Valid attendee email is required'),
    body('attendees.*.name')
      .isLength({ min: 1, max: 255 })
      .trim()
      .withMessage('Attendee name is required'),
  ],

  // File validations
  uploadFile: [
    body('contextType')
      .optional()
      .isIn(['task', 'project', 'team'])
      .withMessage('Context type must be task, project, or team'),
    body('contextId')
      .optional()
      .isUUID()
      .withMessage('Context ID must be a valid UUID'),
    body('visibility')
      .isIn(['private', 'team', 'project', 'organization'])
      .withMessage('Visibility must be private, team, project, or organization'),
    body('tags')
      .optional()
      .isArray()
      .withMessage('Tags must be an array'),
    body('tags.*')
      .optional()
      .isLength({ min: 1, max: 50 })
      .trim()
      .withMessage('Each tag must be between 1 and 50 characters'),
  ],

  // Query parameter validations
  pagination: [
    query('page')
      .optional()
      .isInt({ min: 1 })
      .withMessage('Page must be a positive integer'),
    query('limit')
      .optional()
      .isInt({ min: 1, max: 100 })
      .withMessage('Limit must be between 1 and 100'),
  ],

  searchQuery: [
    query('search')
      .optional()
      .isLength({ min: 1, max: 100 })
      .trim()
      .withMessage('Search query must be between 1 and 100 characters'),
  ],

  dateRange: [
    query('startDate')
      .optional()
      .isISO8601()
      .toDate()
      .withMessage('Start date must be a valid date'),
    query('endDate')
      .optional()
      .isISO8601()
      .toDate()
      .withMessage('End date must be a valid date'),
  ],

  // URL parameter validations
  uuidParam: (paramName: string) => [
    param(paramName)
      .isUUID()
      .withMessage(`${paramName} must be a valid UUID`),
  ],

  // Task filters
  taskFilters: [
    query('status')
      .optional()
      .isIn(['todo', 'in_progress', 'done', 'cancelled'])
      .withMessage('Status must be todo, in_progress, done, or cancelled'),
    query('priority')
      .optional()
      .isIn(['very_high', 'high', 'medium', 'low'])
      .withMessage('Priority must be very_high, high, medium, or low'),
    query('tag')
      .optional()
      .isIn([
        'minor_issue',
        'major_issue',
        'bug_fix',
        'configuration',
        'enhancement',
        'minor_enhancement',
        'major_enhancement',
      ])
      .withMessage('Tag must be a valid task tag'),
    query('projectId')
      .optional()
      .isUUID()
      .withMessage('Project ID must be a valid UUID'),
    query('assigneeId')
      .optional()
      .isUUID()
      .withMessage('Assignee ID must be a valid UUID'),
  ],

  // Project filters
  projectFilters: [
    query('status')
      .optional()
      .isIn(['active', 'completed', 'on_hold', 'cancelled'])
      .withMessage('Status must be active, completed, on_hold, or cancelled'),
    query('priority')
      .optional()
      .isIn(['very_high', 'high', 'medium', 'low'])
      .withMessage('Priority must be very_high, high, medium, or low'),
    query('projectManagerId')
      .optional()
      .isUUID()
      .withMessage('Project manager ID must be a valid UUID'),
  ],
};

export default { validate, validationRules };