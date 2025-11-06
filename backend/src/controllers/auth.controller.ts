import { Request, Response } from 'express';
import authService from '../services/auth.service';
import logger from '../config/logger';
import {
  ApiResponse,
  LoginRequest,
  RefreshTokenRequest,
  ChangePasswordRequest,
  AppError,
} from '../types/api';

class AuthController {
  /**
   * POST /api/auth/login
   * User login
   */
  async login(req: Request, res: Response): Promise<void> {
    try {
      const loginData: LoginRequest = req.body;
      const result = await authService.login(loginData);

      const response: ApiResponse = {
        success: true,
        data: result,
        meta: {
          timestamp: new Date().toISOString(),
        },
      };

      res.status(200).json(response);
    } catch (error) {
      logger.error('Login controller error:', error);

      if (error instanceof AppError) {
        const response: ApiResponse = {
          success: false,
          error: error.message,
          meta: {
            timestamp: new Date().toISOString(),
          },
        };
        res.status(error.statusCode).json(response);
      } else {
        const response: ApiResponse = {
          success: false,
          error: 'Internal server error',
          meta: {
            timestamp: new Date().toISOString(),
          },
        };
        res.status(500).json(response);
      }
    }
  }

  /**
   * POST /api/auth/refresh
   * Refresh access token
   */
  async refreshToken(req: Request, res: Response): Promise<void> {
    try {
      const refreshTokenData: RefreshTokenRequest = req.body;
      const result = await authService.refreshToken(refreshTokenData);

      const response: ApiResponse = {
        success: true,
        data: result,
        meta: {
          timestamp: new Date().toISOString(),
        },
      };

      res.status(200).json(response);
    } catch (error) {
      logger.error('Refresh token controller error:', error);

      if (error instanceof AppError) {
        const response: ApiResponse = {
          success: false,
          error: error.message,
          meta: {
            timestamp: new Date().toISOString(),
          },
        };
        res.status(error.statusCode).json(response);
      } else {
        const response: ApiResponse = {
          success: false,
          error: 'Internal server error',
          meta: {
            timestamp: new Date().toISOString(),
          },
        };
        res.status(500).json(response);
      }
    }
  }

  /**
   * POST /api/auth/change-password
   * Change user password
   */
  async changePassword(req: Request, res: Response): Promise<void> {
    try {
      if (!req.user) {
        const response: ApiResponse = {
          success: false,
          error: 'Authentication required',
          meta: {
            timestamp: new Date().toISOString(),
          },
        };
        res.status(401).json(response);
        return;
      }

      const passwordData: ChangePasswordRequest = req.body;
      await authService.changePassword(req.user.id, passwordData);

      const response: ApiResponse = {
        success: true,
        message: 'Password changed successfully',
        meta: {
          timestamp: new Date().toISOString(),
        },
      };

      res.status(200).json(response);
    } catch (error) {
      logger.error('Change password controller error:', error);

      if (error instanceof AppError) {
        const response: ApiResponse = {
          success: false,
          error: error.message,
          meta: {
            timestamp: new Date().toISOString(),
          },
        };
        res.status(error.statusCode).json(response);
      } else {
        const response: ApiResponse = {
          success: false,
          error: 'Internal server error',
          meta: {
            timestamp: new Date().toISOString(),
          },
        };
        res.status(500).json(response);
      }
    }
  }

  /**
   * GET /api/auth/profile
   * Get user profile
   */
  async getProfile(req: Request, res: Response): Promise<void> {
    try {
      if (!req.user) {
        const response: ApiResponse = {
          success: false,
          error: 'Authentication required',
          meta: {
            timestamp: new Date().toISOString(),
          },
        };
        res.status(401).json(response);
        return;
      }

      const user = await authService.getUserProfile(req.user.id);

      const response: ApiResponse = {
        success: true,
        data: user,
        meta: {
          timestamp: new Date().toISOString(),
        },
      };

      res.status(200).json(response);
    } catch (error) {
      logger.error('Get profile controller error:', error);

      if (error instanceof AppError) {
        const response: ApiResponse = {
          success: false,
          error: error.message,
          meta: {
            timestamp: new Date().toISOString(),
          },
        };
        res.status(error.statusCode).json(response);
      } else {
        const response: ApiResponse = {
          success: false,
          error: 'Internal server error',
          meta: {
            timestamp: new Date().toISOString(),
          },
        };
        res.status(500).json(response);
      }
    }
  }

  /**
   * PUT /api/auth/profile
   * Update user profile
   */
  async updateProfile(req: Request, res: Response): Promise<void> {
    try {
      if (!req.user) {
        const response: ApiResponse = {
          success: false,
          error: 'Authentication required',
          meta: {
            timestamp: new Date().toISOString(),
          },
        };
        res.status(401).json(response);
        return;
      }

      const updateData = {
        firstName: req.body.firstName,
        lastName: req.body.lastName,
        avatarUrl: req.body.avatarUrl,
      };

      const user = await authService.updateUserProfile(req.user.id, updateData);

      const response: ApiResponse = {
        success: true,
        data: user,
        message: 'Profile updated successfully',
        meta: {
          timestamp: new Date().toISOString(),
        },
      };

      res.status(200).json(response);
    } catch (error) {
      logger.error('Update profile controller error:', error);

      if (error instanceof AppError) {
        const response: ApiResponse = {
          success: false,
          error: error.message,
          meta: {
            timestamp: new Date().toISOString(),
          },
        };
        res.status(error.statusCode).json(response);
      } else {
        const response: ApiResponse = {
          success: false,
          error: 'Internal server error',
          meta: {
            timestamp: new Date().toISOString(),
          },
        };
        res.status(500).json(response);
      }
    }
  }

  /**
   * POST /api/auth/logout
   * User logout
   */
  async logout(req: Request, res: Response): Promise<void> {
    try {
      if (!req.user) {
        const response: ApiResponse = {
          success: false,
          error: 'Authentication required',
          meta: {
            timestamp: new Date().toISOString(),
          },
        };
        res.status(401).json(response);
        return;
      }

      await authService.logout(req.user.id);

      const response: ApiResponse = {
        success: true,
        message: 'Logged out successfully',
        meta: {
          timestamp: new Date().toISOString(),
        },
      };

      res.status(200).json(response);
    } catch (error) {
      logger.error('Logout controller error:', error);

      const response: ApiResponse = {
        success: false,
        error: 'Internal server error',
        meta: {
          timestamp: new Date().toISOString(),
        },
      };
      res.status(500).json(response);
    }
  }

  /**
   * GET /api/auth/permissions
   * Get user permissions
   */
  async getPermissions(req: Request, res: Response): Promise<void> {
    try {
      if (!req.user) {
        const response: ApiResponse = {
          success: false,
          error: 'Authentication required',
          meta: {
            timestamp: new Date().toISOString(),
          },
        };
        res.status(401).json(response);
        return;
      }

      const permissions = await authService.getUserPermissions(req.user.id);

      const response: ApiResponse = {
        success: true,
        data: { permissions },
        meta: {
          timestamp: new Date().toISOString(),
        },
      };

      res.status(200).json(response);
    } catch (error) {
      logger.error('Get permissions controller error:', error);

      const response: ApiResponse = {
        success: false,
        error: 'Internal server error',
        meta: {
          timestamp: new Date().toISOString(),
        },
      };
      res.status(500).json(response);
    }
  }

  /**
   * POST /api/auth/verify-token
   * Verify if token is valid
   */
  async verifyToken(req: Request, res: Response): Promise<void> {
    try {
      if (!req.user) {
        const response: ApiResponse = {
          success: false,
          error: 'Invalid token',
          meta: {
            timestamp: new Date().toISOString(),
          },
        };
        res.status(401).json(response);
        return;
      }

      const response: ApiResponse = {
        success: true,
        data: {
          valid: true,
          userId: req.user.id,
          email: req.user.email,
          roleHierarchy: req.user.roleHierarchy,
        },
        meta: {
          timestamp: new Date().toISOString(),
        },
      };

      res.status(200).json(response);
    } catch (error) {
      logger.error('Verify token controller error:', error);

      const response: ApiResponse = {
        success: false,
        error: 'Invalid token',
        meta: {
          timestamp: new Date().toISOString(),
        },
      };
      res.status(401).json(response);
    }
  }
}

export default new AuthController();