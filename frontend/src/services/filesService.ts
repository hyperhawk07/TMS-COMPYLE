import { File } from '@tms/shared'

// Mock implementation for development
const mockFilesService = {
  getFiles: async (params: any) => {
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

  uploadFile: async (fileData: FormData): Promise<File> => {
    await new Promise(resolve => setTimeout(resolve, 1000))
    throw new Error('Not implemented')
  },
}

export default mockFilesService