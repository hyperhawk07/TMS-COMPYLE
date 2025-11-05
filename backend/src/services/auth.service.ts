import prisma from '../config/database';
import passwordService from '../utils/password';
import jwtService from '../utils/jwt';
import logger from '../config/logger';
import {
  LoginRequest,
  LoginResponse,
  RefreshTokenRequest,
  RefreshTokenResponse,
  ChangePasswordRequest,
  UserWithRole,
  NotFoundError,
  UnauthorizedError,
  ConflictError
} from '../types/api';

class AuthService {
  /**
   * Authenticate user with email and password
   */
  async login(credentials: LoginRequest): Promise<LoginResponse> {
    try {
      const { email, password, clientDomain } = credentials;

      // Find user with their role and client
      const user = await prisma.user.findUnique({
        where: { email },
        include: {
          role: {
            select: {
              id: true,
              name: true,
              permissions: true,
              hierarchyLevel: true,
            },
          },
          client: {
            select: {
              id: true,
              name: true,
              domain: true,
              isActive: true,
            },
          },
        },
      });

      if (!user) {
        throw new UnauthorizedError('Invalid credentials');
      }

      // Check if user is active
      if (!user.isActive) {
        throw new UnauthorizedError('User account is inactive');
      }

      // Check if client is active
      if (!user.client.isActive) {
        throw new UnauthorizedError('Client account is inactive');
      }

      // Verify client domain
      if (user.client.domain.toLowerCase() !== clientDomain.toLowerCase()) {
        throw new UnauthorizedError('Invalid client domain');
      }

      // Verify password
      if (!user.passwordHash) {
        throw new UnauthorizedError('Invalid credentials');
      }

      const isPasswordValid = await passwordService.comparePassword(password, user.passwordHash);
      if (!isPasswordValid) {
        throw new UnauthorizedError('Invalid credentials');
      }

      // Update last login
      await prisma.user.update({
        where: { id: user.id },
        data: { lastLogin: new Date() },
      });

      // Generate tokens
      const tokens = jwtService.generateTokenPair(user);

      // Prepare user data for response
      const userResponse = {
        id: user.id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        avatarUrl: user.avatarUrl,
        role: {
          name: user.role.name,
          hierarchyLevel: user.role.hierarchyLevel,
        },
        client: {
          name: user.client.name,
          domain: user.client.domain,
        },
      };

      logger.info(`User logged in: ${email} from client: ${clientDomain}`);

      return {
        user: userResponse,
        tokens,
      };
    } catch (error) {
      if (error instanceof UnauthorizedError) {
        logger.warn(`Login failed for email: ${credentials.email} - ${error.message}`);
        throw error;
      }
      logger.error('Login error:', error);
      throw error;
    }
  }

  /**
   * Refresh access token using refresh token
   */
  async refreshToken(refreshTokenData: RefreshTokenRequest): Promise<RefreshTokenResponse> {
    try {
      const { refreshToken } = refreshTokenData;

      // Verify refresh token
      const tokenData = jwtService.verifyRefreshToken(refreshToken);

      // Get user from database
      const user = await prisma.user.findUnique({
        where: { id: tokenData.userId },
        include: {
          role: {
            select: {
              id: true,
              permissions: true,
              hierarchyLevel: true,
            },
          },
        },
      });

      if (!user || !user.isActive) {
        throw new UnauthorizedError('Invalid refresh token');
      }

      // Generate new token pair
      const tokens = jwtService.generateTokenPair(user);

      logger.info(`Token refreshed for user: ${user.email}`);

      return { tokens };
    } catch (error) {
      if (error instanceof UnauthorizedError) {
        logger.warn('Token refresh failed:', error.message);
        throw error;
      }
      logger.error('Token refresh error:', error);
      throw error;
    }
  }

  /**
   * Change user password
   */
  async changePassword(userId: string, passwordData: ChangePasswordRequest): Promise<void> {
    try {
      const { currentPassword, newPassword } = passwordData;

      // Get user with current password
      const user = await prisma.user.findUnique({
        where: { id: userId },
        select: {
          id: true,
          email: true,
          passwordHash: true,
          isActive: true,
        },
      });

      if (!user) {
        throw new NotFoundError('User');
      }

      if (!user.isActive) {
        throw new UnauthorizedError('User account is inactive');
      }

      // Verify current password
      if (!user.passwordHash) {
        throw new UnauthorizedError('No password set for user');
      }

      const isCurrentPasswordValid = await passwordService.comparePassword(
        currentPassword,
        user.passwordHash
      );

      if (!isCurrentPasswordValid) {
        throw new UnauthorizedError('Current password is incorrect');
      }

      // Validate new password strength
      const passwordValidation = passwordService.validatePasswordStrength(newPassword);
      if (!passwordValidation.isValid) {
        throw new ConflictError(passwordValidation.errors.join(', '));
      }

      // Check if new password is same as current
      const isSamePassword = await passwordService.comparePassword(newPassword, user.passwordHash);
      if (isSamePassword) {
        throw new ConflictError('New password must be different from current password');
      }

      // Hash new password
      const newPasswordHash = await passwordService.hashPassword(newPassword);

      // Update password
      await prisma.user.update({
        where: { id: userId },
        data: { passwordHash: newPasswordHash },
      });

      logger.info(`Password changed for user: ${user.email}`);
    } catch (error) {
      if (error instanceof UnauthorizedError || error instanceof ConflictError || error instanceof NotFoundError) {
        logger.warn(`Password change failed for user ${userId}: ${error.message}`);
        throw error;
      }
      logger.error('Password change error:', error);
      throw error;
    }
  }

  /**
   * Get user profile
   */
  async getUserProfile(userId: string): Promise<UserWithRole> {
    try {
      const user = await prisma.user.findUnique({
        where: { id: userId },
        include: {
          role: {
            select: {
              id: true,
              name: true,
              permissions: true,
              hierarchyLevel: true,
              description: true,
            },
          },
          client: {
            select: {
              id: true,
              name: true,
              domain: true,
            },
          },
        },
      });

      if (!user) {
        throw new NotFoundError('User');
      }

      return user as UserWithRole;
    } catch (error) {
      if (error instanceof NotFoundError) {
        throw error;
      }
      logger.error('Get user profile error:', error);
      throw error;
    }
  }

  /**
   * Update user profile
   */
  async updateUserProfile(
    userId: string,
    updateData: {
      firstName?: string;
      lastName?: string;
      avatarUrl?: string;
    }
  ): Promise<UserWithRole> {
    try {
      const user = await prisma.user.update({
        where: { id: userId },
        data: updateData,
        include: {
          role: {
            select: {
              id: true,
              name: true,
              permissions: true,
              hierarchyLevel: true,
              description: true,
            },
          },
          client: {
            select: {
              id: true,
              name: true,
              domain: true,
            },
          },
        },
      });

      logger.info(`Profile updated for user: ${user.email}`);

      return user as UserWithRole;
    } catch (error) {
      logger.error('Update user profile error:', error);
      throw error;
    }
  }

  /**
   * Logout user (invalidate refresh token if needed)
   * In a real implementation, you might want to maintain a blacklist of invalidated tokens
   */
  async logout(userId: string): Promise<void> {
    try {
      // For now, we'll just log the logout
      // In a production environment, you might want to:
      // 1. Add the refresh token to a blacklist
      // 2. Clear any user sessions from cache
      // 3. Update user's last activity timestamp

      const user = await prisma.user.findUnique({
        where: { id: userId },
        select: { email: true },
      });

      if (user) {
        logger.info(`User logged out: ${user.email}`);
      }
    } catch (error) {
      logger.error('Logout error:', error);
      // Don't throw error for logout as it should always succeed
    }
  }

  /**
   * Validate if user has specific permission
   */
  async hasPermission(userId: string, permission: string): Promise<boolean> {
    try {
      const user = await prisma.user.findUnique({
        where: { id: userId },
        include: {
          role: {
            select: {
              permissions: true,
            },
          },
        },
      });

      if (!user || !user.isActive) {
        return false;
      }

      const permissions = user.role.permissions as Record<string, boolean>;
      return permissions[permission] === true;
    } catch (error) {
      logger.error('Permission check error:', error);
      return false;
    }
  }

  /**
   * Get user permissions
   */
  async getUserPermissions(userId: string): Promise<Record<string, boolean>> {
    try {
      const user = await prisma.user.findUnique({
        where: { id: userId },
        include: {
          role: {
            select: {
              permissions: true,
            },
          },
        },
      });

      if (!user || !user.isActive) {
        return {};
      }

      return user.role.permissions as Record<string, boolean>;
    } catch (error) {
      logger.error('Get user permissions error:', error);
      return {};
    }
  }
}

export default new AuthService();