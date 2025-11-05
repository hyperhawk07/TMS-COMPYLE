import jwt from 'jsonwebtoken';
import { config } from '../config/env';
import logger from '../config/logger';
import { User } from '@prisma/client';

export interface JwtPayload {
  userId: string;
  email: string;
  roleId: string;
  clientId: string;
  roleHierarchy: number;
  iat?: number;
  exp?: number;
}

export interface TokenPair {
  accessToken: string;
  refreshToken: string;
}

class JwtService {
  private accessTokenSecret: string;
  private refreshTokenSecret: string;
  private accessTokenExpiry: string;
  private refreshTokenExpiry: string;

  constructor() {
    this.accessTokenSecret = config.JWT_SECRET;
    this.refreshTokenSecret = config.JWT_REFRESH_SECRET;
    this.accessTokenExpiry = config.JWT_EXPIRES_IN;
    this.refreshTokenExpiry = config.JWT_REFRESH_EXPIRES_IN;
  }

  /**
   * Generate access token for a user
   */
  generateAccessToken(user: User & { role: { hierarchyLevel: number } }): string {
    try {
      const payload: JwtPayload = {
        userId: user.id,
        email: user.email,
        roleId: user.roleId,
        clientId: user.clientId,
        roleHierarchy: user.role.hierarchyLevel,
      };

      return jwt.sign(payload, this.accessTokenSecret, {
        expiresIn: this.accessTokenExpiry,
        issuer: 'tms-backend',
        audience: 'tms-frontend',
      });
    } catch (error) {
      logger.error('Error generating access token:', error);
      throw new Error('Failed to generate access token');
    }
  }

  /**
   * Generate refresh token for a user
   */
  generateRefreshToken(user: User): string {
    try {
      const payload = {
        userId: user.id,
        email: user.email,
        type: 'refresh',
      };

      return jwt.sign(payload, this.refreshTokenSecret, {
        expiresIn: this.refreshTokenExpiry,
        issuer: 'tms-backend',
        audience: 'tms-frontend',
      });
    } catch (error) {
      logger.error('Error generating refresh token:', error);
      throw new Error('Failed to generate refresh token');
    }
  }

  /**
   * Generate both access and refresh tokens
   */
  generateTokenPair(
    user: User & { role: { hierarchyLevel: number } }
  ): TokenPair {
    try {
      const accessToken = this.generateAccessToken(user);
      const refreshToken = this.generateRefreshToken(user);

      return {
        accessToken,
        refreshToken,
      };
    } catch (error) {
      logger.error('Error generating token pair:', error);
      throw new Error('Failed to generate token pair');
    }
  }

  /**
   * Verify access token
   */
  verifyAccessToken(token: string): JwtPayload {
    try {
      const decoded = jwt.verify(token, this.accessTokenSecret, {
        issuer: 'tms-backend',
        audience: 'tms-frontend',
      }) as JwtPayload;

      return decoded;
    } catch (error) {
      if (error instanceof jwt.TokenExpiredError) {
        throw new Error('Access token expired');
      } else if (error instanceof jwt.JsonWebTokenError) {
        throw new Error('Invalid access token');
      } else {
        logger.error('Error verifying access token:', error);
        throw new Error('Failed to verify access token');
      }
    }
  }

  /**
   * Verify refresh token
   */
  verifyRefreshToken(token: string): { userId: string; email: string } {
    try {
      const decoded = jwt.verify(token, this.refreshTokenSecret, {
        issuer: 'tms-backend',
        audience: 'tms-frontend',
      }) as { userId: string; email: string; type: string };

      if (decoded.type !== 'refresh') {
        throw new Error('Invalid token type');
      }

      return {
        userId: decoded.userId,
        email: decoded.email,
      };
    } catch (error) {
      if (error instanceof jwt.TokenExpiredError) {
        throw new Error('Refresh token expired');
      } else if (error instanceof jwt.JsonWebTokenError) {
        throw new Error('Invalid refresh token');
      } else {
        logger.error('Error verifying refresh token:', error);
        throw new Error('Failed to verify refresh token');
      }
    }
  }

  /**
   * Extract token from Authorization header
   */
  extractTokenFromHeader(authHeader?: string): string | null {
    if (!authHeader) {
      return null;
    }

    const parts = authHeader.split(' ');
    if (parts.length !== 2 || parts[0] !== 'Bearer') {
      return null;
    }

    return parts[1];
  }

  /**
   * Get time until token expires (in seconds)
   */
  getTokenExpiryTime(token: string): number | null {
    try {
      const decoded = jwt.decode(token) as any;
      if (!decoded || !decoded.exp) {
        return null;
      }

      const currentTime = Math.floor(Date.now() / 1000);
      return Math.max(0, decoded.exp - currentTime);
    } catch (error) {
      logger.error('Error getting token expiry time:', error);
      return null;
    }
  }

  /**
   * Check if token is expired
   */
  isTokenExpired(token: string): boolean {
    const expiryTime = this.getTokenExpiryTime(token);
    return expiryTime === null || expiryTime <= 0;
  }
}

export default new JwtService();