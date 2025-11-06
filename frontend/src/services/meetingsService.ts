import { Meeting } from '@tms/shared'

// Mock implementation for development
const mockMeetingsService = {
  getMeetings: async (params: any) => {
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

  getMeetingById: async (meetingId: string): Promise<Meeting> => {
    await new Promise(resolve => setTimeout(resolve, 500))
    throw new Error('Meeting not found')
  },
}

export default mockMeetingsService