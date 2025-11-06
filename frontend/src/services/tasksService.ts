import { Task } from '@tms/shared'

// Mock implementation for development
const mockTasksService = {
  getTasks: async (params: any) => {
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

  getTaskById: async (taskId: string): Promise<Task> => {
    await new Promise(resolve => setTimeout(resolve, 500))
    throw new Error('Task not found')
  },

  createTask: async (taskData: any): Promise<Task> => {
    await new Promise(resolve => setTimeout(resolve, 500))
    throw new Error('Not implemented')
  },

  updateTask: async (taskId: string, taskData: any): Promise<Task> => {
    await new Promise(resolve => setTimeout(resolve, 500))
    throw new Error('Not implemented')
  },

  deleteTask: async (taskId: string): Promise<void> => {
    await new Promise(resolve => setTimeout(resolve, 500))
  },

  updateTaskStatus: async (taskId: string, status: Task['status']): Promise<Task> => {
    await new Promise(resolve => setTimeout(resolve, 500))
    throw new Error('Not implemented')
  },
}

export default mockTasksService