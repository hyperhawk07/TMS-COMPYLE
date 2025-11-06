import { Team } from '@tms/shared'

// Mock implementation for development
const mockTeamsService = {
  getTeams: async (params: any) => {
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

  getTeamById: async (teamId: string): Promise<Team> => {
    await new Promise(resolve => setTimeout(resolve, 500))
    throw new Error('Team not found')
  },
}

export default mockTeamsService