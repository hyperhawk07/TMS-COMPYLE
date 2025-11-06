import { LoginRequest, LoginResponse, User } from '@tms/shared'

// Mock implementation for development
const mockAuthService = {
  login: async (credentials: LoginRequest): Promise<LoginResponse> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000))

    // Mock successful login
    return {
      user: {
        id: '1',
        email: credentials.email,
        firstName: 'John',
        lastName: 'Doe',
        avatarUrl: '',
        role: {
          name: 'employee',
          hierarchyLevel: 0,
        },
        client: {
          name: 'Demo Company',
          domain: credentials.clientDomain,
        },
      },
      tokens: {
        accessToken: 'mock-access-token',
        refreshToken: 'mock-refresh-token',
      },
    }
  },

  refreshToken: async (refreshToken: string) => {
    await new Promise(resolve => setTimeout(resolve, 500))
    return {
      tokens: {
        accessToken: 'mock-new-access-token',
        refreshToken: 'mock-new-refresh-token',
      },
    }
  },

  logout: async (): Promise<void> => {
    await new Promise(resolve => setTimeout(resolve, 500))
  },

  getCurrentUser: async (): Promise<User> => {
    await new Promise(resolve => setTimeout(resolve, 500))
    return {
      id: '1',
      email: 'john.doe@demo.com',
      firstName: 'John',
      lastName: 'Doe',
      avatarUrl: '',
      roleId: '1',
      clientId: '1',
      role: {
        id: '1',
        name: 'employee',
        permissions: {},
        hierarchyLevel: 0,
      },
      client: {
        id: '1',
        name: 'Demo Company',
        domain: 'demo.com',
      },
      isActive: true,
      lastLogin: new Date(),
      createdAt: new Date(),
      updatedAt: new Date(),
    }
  },

  updateProfile: async (profileData: Partial<User>): Promise<User> => {
    await new Promise(resolve => setTimeout(resolve, 500))
    return {
      id: '1',
      email: 'john.doe@demo.com',
      firstName: profileData.firstName || 'John',
      lastName: profileData.lastName || 'Doe',
      avatarUrl: profileData.avatarUrl || '',
      roleId: '1',
      clientId: '1',
      role: {
        id: '1',
        name: 'employee',
        permissions: {},
        hierarchyLevel: 0,
      },
      client: {
        id: '1',
        name: 'Demo Company',
        domain: 'demo.com',
      },
      isActive: true,
      lastLogin: new Date(),
      createdAt: new Date(),
      updatedAt: new Date(),
    }
  },

  changePassword: async (passwordData: { currentPassword: string; newPassword: string }): Promise<void> => {
    await new Promise(resolve => setTimeout(resolve, 500))
  },
}

export default mockAuthService