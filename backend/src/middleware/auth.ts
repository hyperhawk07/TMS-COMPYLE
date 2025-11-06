import { Request, Response, NextFunction } from 'express';
import jwtService from '../utils/jwt';
import prisma from '../config/database';
import logger from '../config/logger';
import { ApiResponse } from '../types/api';

// Extend Request interface to include user
declare global {
  namespace Express {
    interface Request {
      user?: {
        id: string;
        email: string;
        roleId: string;
        clientId: string;
        roleHierarchy: number;
      };
    }
  }
}

/**
 * Authentication middleware to verify JWT token
 */
export const authenticate = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const token = jwtService.extractTokenFromHeader(req.headers.authorization);

    if (!token) {
      const response: ApiResponse = {
        success: false,
        error: 'Access token required',
      };
      res.status(401).json(response);
      return;
    }

    // Verify token
    const decoded = jwtService.verifyAccessToken(token);

    // Get user from database to ensure they're still active
    const user = await prisma.user.findUnique({
      where: { id: decoded.userId },
      select: {
        id: true,
        email: true,
        roleId: true,
        clientId: true,
        isActive: true,
        role: {
          select: {
            hierarchyLevel: true,
          },
        },
      },
    });

    if (!user || !user.isActive) {
      const response: ApiResponse = {
        success: false,
        error: 'User not found or inactive',
      };
      res.status(401).json(response);
      return;
    }

    // Attach user to request
    req.user = {
      id: user.id,
      email: user.email,
      roleId: user.roleId,
      clientId: user.clientId,
      roleHierarchy: user.role.hierarchyLevel,
    };

    next();
  } catch (error) {
    logger.error('Authentication error:', error);

    const response: ApiResponse = {
      success: false,
      error: error instanceof Error ? error.message : 'Authentication failed',
    };
    res.status(401).json(response);
  }
};

/**
 * Authorization middleware to check user permissions
 */
export const authorize = (requiredPermissions: string[]) => {
  return async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      if (!req.user) {
        const response: ApiResponse = {
          success: false,
          error: 'Authentication required',
        };
        res.status(401).json(response);
        return;
      }

      // Get user role with permissions
      const userRole = await prisma.role.findUnique({
        where: { id: req.user.roleId },
        select: {
          permissions: true,
          hierarchyLevel: true,
        },
      });

      if (!userRole) {
        const response: ApiResponse = {
          success: false,
          error: 'User role not found',
        };
        res.status(403).json(response);
        return;
      }

      // Check if user has required permissions
      const userPermissions = userRole.permissions as Record<string, boolean>;
      const hasPermission = requiredPermissions.every(
        permission => userPermissions[permission] === true
      );

      if (!hasPermission) {
        const response: ApiResponse = {
          success: false,
          error: 'Insufficient permissions',
        };
        res.status(403).json(response);
        return;
      }

      next();
    } catch (error) {
      logger.error('Authorization error:', error);

      const response: ApiResponse = {
        success: false,
        error: 'Authorization failed',
      };
      res.status(500).json(response);
    }
  };
};

/**
 * Role-based authorization middleware
 */
export const requireRole = (allowedRoles: string[]) => {
  return async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      if (!req.user) {
        const response: ApiResponse = {
          success: false,
          error: 'Authentication required',
        };
        res.status(401).json(response);
        return;
      }

      // Get user role
      const userRole = await prisma.role.findUnique({
        where: { id: req.user.roleId },
        select: {
          name: true,
          hierarchyLevel: true,
        },
      });

      if (!userRole) {
        const response: ApiResponse = {
          success: false,
          error: 'User role not found',
        };
        res.status(403).json(response);
        return;
      }

      // Check if user's role is in allowed roles
      if (!allowedRoles.includes(userRole.name)) {
        const response: ApiResponse = {
          success: false,
          error: 'Access denied for this role',
        };
        res.status(403).json(response);
        return;
      }

      next();
    } catch (error) {
      logger.error('Role authorization error:', error);

      const response: ApiResponse = {
        success: false,
        error: 'Role authorization failed',
      };
      res.status(500).json(response);
    }
  };
};

/**
 * Minimum hierarchy level authorization
 */
export const requireMinimumHierarchyLevel = (minimumLevel: number) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    try {
      if (!req.user) {
        const response: ApiResponse = {
          success: false,
          error: 'Authentication required',
        };
        res.status(401).json(response);
        return;
      }

      if (req.user.roleHierarchy < minimumLevel) {
        const response: ApiResponse = {
          success: false,
          error: 'Insufficient hierarchy level',
        };
        res.status(403).json(response);
        return;
      }

      next();
    } catch (error) {
      logger.error('Hierarchy level authorization error:', error);

      const response: ApiResponse = {
        success: false,
        error: 'Hierarchy level authorization failed',
      };
      res.status(500).json(response);
    }
  };
};

/**
 * Client access middleware to ensure user can only access their own client data
 */
export const requireClientAccess = (req: Request, res: Response, next: NextFunction): void => {
  try {
    if (!req.user) {
      const response: ApiResponse = {
        success: false,
        error: 'Authentication required',
      };
      res.status(401).json(response);
      return;
    }

    // Add client filter to query parameters
    req.query.clientId = req.user.clientId;

    next();
  } catch (error) {
    logger.error('Client access authorization error:', error);

    const response: ApiResponse = {
      success: false,
      error: 'Client access authorization failed',
    };
    res.status(500).json(response);
  }
};

/**
 * Optional authentication - doesn't fail if no token provided
 */
export const optionalAuth = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const token = jwtService.extractTokenFromHeader(req.headers.authorization);

    if (token) {
      const decoded = jwtService.verifyAccessToken(token);

      const user = await prisma.user.findUnique({
        where: { id: decoded.userId },
        select: {
          id: true,
          email: true,
          roleId: true,
          clientId: true,
          isActive: true,
          role: {
            select: {
              hierarchyLevel: true,
            },
          },
        },
      });

      if (user && user.isActive) {
        req.user = {
          id: user.id,
          email: user.email,
          roleId: user.roleId,
          clientId: user.clientId,
          roleHierarchy: user.role.hierarchyLevel,
        };
      }
    }

    next();
  } catch (error) {
    // Log error but don't fail the request for optional auth
    logger.warn('Optional authentication failed:', error);
    next();
  }
};

export default {
  authenticate,
  authorize,
  requireRole,
  requireMinimumHierarchyLevel,
  requireClientAccess,
  optionalAuth,
};