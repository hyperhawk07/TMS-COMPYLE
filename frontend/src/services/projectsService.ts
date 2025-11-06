import { Project } from '@tms/shared'

// Mock implementation for development
const mockProjectsService = {
  getProjects: async (params: any) => {
    await new Promise(resolve => setTimeout(resolve, 500))
    return {
      data: [],
      pagination: {
        page: 1,
        limit: 20,
        total: 0,
        totalPages: 0,
      },
    }
  },

  getProjectById: async (projectId: string): Promise<Project> => {
    await new Promise(resolve => setTimeout(resolve, 500))
    throw new Error('Project not found')
  },
}

export default mockProjectsService