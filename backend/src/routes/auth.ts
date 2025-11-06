import { Router } from 'express';
import authController from '../controllers/auth.controller';
import { authenticate } from '../middleware/auth';
import { validate, validationRules } from '../middleware/validation';

const router = Router();

/**
 * @route POST /api/auth/login
 * @desc User login
 * @access Public
 */
router.post('/login',
  validate(validationRules.login),
  authController.login
);

/**
 * @route POST /api/auth/refresh
 * @desc Refresh access token
 * @access Public
 */
router.post('/refresh',
  validate([
    validationRules.login[0], // refreshToken validation (similar to email)
    validationRules.login[1], // refreshToken validation (similar to password)
  ]),
  authController.refreshToken
);

/**
 * @route POST /api/auth/change-password
 * @desc Change user password
 * @access Private
 */
router.post('/change-password',
  authenticate,
  validate(validationRules.changePassword),
  authController.changePassword
);

/**
 * @route GET /api/auth/profile
 * @desc Get user profile
 * @access Private
 */
router.get('/profile',
  authenticate,
  authController.getProfile
);

/**
 * @route PUT /api/auth/profile
 * @desc Update user profile
 * @access Private
 */
router.put('/profile',
  authenticate,
  validate([
    validationRules.register[2], // firstName validation
    validationRules.register[3], // lastName validation
    // Add avatarUrl validation if needed
  ]),
  authController.updateProfile
);

/**
 * @route POST /api/auth/logout
 * @desc User logout
 * @access Private
 */
router.post('/logout',
  authenticate,
  authController.logout
);

/**
 * @route GET /api/auth/permissions
 * @desc Get user permissions
 * @access Private
 */
router.get('/permissions',
  authenticate,
  authController.getPermissions
);

/**
 * @route POST /api/auth/verify-token
 * @desc Verify if token is valid
 * @access Private
 */
router.post('/verify-token',
  authenticate,
  authController.verifyToken
);

export default router;