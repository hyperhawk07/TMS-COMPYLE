import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit'
import { Task, TaskFilters } from '@tms/shared'
import tasksService from '../../services/tasksService'

interface TasksState {
  tasks: Task[]
  currentTask: Task | null
  filters: TaskFilters
  loading: boolean
  error: string | null
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}

const initialState: TasksState = {
  tasks: [],
  currentTask: null,
  filters: {
    status: undefined,
    priority: undefined,
    projectId: undefined,
    assigneeId: undefined,
    tag: undefined,
    search: '',
  },
  loading: false,
  error: null,
  pagination: {
    page: 1,
    limit: 20,
    total: 0,
    totalPages: 0,
  },
}

// Async thunks
export const fetchTasks = createAsyncThunk(
  'tasks/fetchTasks',
  async (params: { page?: number; limit?: number; filters?: TaskFilters }, { rejectWithValue }) => {
    try {
      const response = await tasksService.getTasks(params)
      return response
    } catch (error: any) {
      return rejectWithValue(error.message || 'Failed to fetch tasks')
    }
  }
)

export const fetchTaskById = createAsyncThunk(
  'tasks/fetchTaskById',
  async (taskId: string, { rejectWithValue }) => {
    try {
      const task = await tasksService.getTaskById(taskId)
      return task
    } catch (error: any) {
      return rejectWithValue(error.message || 'Failed to fetch task')
    }
  }
)

export const createTask = createAsyncThunk(
  'tasks/createTask',
  async (taskData: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>, { rejectWithValue }) => {
    try {
      const task = await tasksService.createTask(taskData)
      return task
    } catch (error: any) {
      return rejectWithValue(error.message || 'Failed to create task')
    }
  }
)

export const updateTask = createAsyncThunk(
  'tasks/updateTask',
  async ({ id, ...taskData }: Partial<Task> & { id: string }, { rejectWithValue }) => {
    try {
      const task = await tasksService.updateTask(id, taskData)
      return task
    } catch (error: any) {
      return rejectWithValue(error.message || 'Failed to update task')
    }
  }
)

export const deleteTask = createAsyncThunk(
  'tasks/deleteTask',
  async (taskId: string, { rejectWithValue }) => {
    try {
      await tasksService.deleteTask(taskId)
      return taskId
    } catch (error: any) {
      return rejectWithValue(error.message || 'Failed to delete task')
    }
  }
)

export const updateTaskStatus = createAsyncThunk(
  'tasks/updateTaskStatus',
  async ({ taskId, status }: { taskId: string; status: Task['status'] }, { rejectWithValue }) => {
    try {
      const task = await tasksService.updateTaskStatus(taskId, status)
      return task
    } catch (error: any) {
      return rejectWithValue(error.message || 'Failed to update task status')
    }
  }
)

const tasksSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    setFilters: (state, action: PayloadAction<Partial<TaskFilters>>) => {
      state.filters = { ...state.filters, ...action.payload }
    },
    clearFilters: (state) => {
      state.filters = initialState.filters
    },
    setCurrentTask: (state, action: PayloadAction<Task | null>) => {
      state.currentTask = action.payload
    },
    clearCurrentTask: (state) => {
      state.currentTask = null
    },
    updateTaskInList: (state, action: PayloadAction<Task>) => {
      const index = state.tasks.findIndex(task => task.id === action.payload.id)
      if (index !== -1) {
        state.tasks[index] = action.payload
      }
    },
    removeTaskFromList: (state, action: PayloadAction<string>) => {
      state.tasks = state.tasks.filter(task => task.id !== action.payload)
    },
    addTaskToList: (state, action: PayloadAction<Task>) => {
      state.tasks.unshift(action.payload)
    },
    setPagination: (state, action: PayloadAction<Partial<TasksState['pagination']>>) => {
      state.pagination = { ...state.pagination, ...action.payload }
    },
    clearError: (state) => {
      state.error = null
    },
  },
  extraReducers: (builder) => {
    // Fetch Tasks
    builder
      .addCase(fetchTasks.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchTasks.fulfilled, (state, action) => {
        state.loading = false
        state.tasks = action.payload.data
        state.pagination = action.payload.pagination
        state.error = null
      })
      .addCase(fetchTasks.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })

    // Fetch Task by ID
    builder
      .addCase(fetchTaskById.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchTaskById.fulfilled, (state, action) => {
        state.loading = false
        state.currentTask = action.payload
        state.error = null
      })
      .addCase(fetchTaskById.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })

    // Create Task
    builder
      .addCase(createTask.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(createTask.fulfilled, (state, action) => {
        state.loading = false
        state.tasks.unshift(action.payload)
        state.error = null
      })
      .addCase(createTask.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })

    // Update Task
    builder
      .addCase(updateTask.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(updateTask.fulfilled, (state, action) => {
        state.loading = false
        const index = state.tasks.findIndex(task => task.id === action.payload.id)
        if (index !== -1) {
          state.tasks[index] = action.payload
        }
        if (state.currentTask?.id === action.payload.id) {
          state.currentTask = action.payload
        }
        state.error = null
      })
      .addCase(updateTask.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })

    // Delete Task
    builder
      .addCase(deleteTask.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(deleteTask.fulfilled, (state, action) => {
        state.loading = false
        state.tasks = state.tasks.filter(task => task.id !== action.payload)
        if (state.currentTask?.id === action.payload) {
          state.currentTask = null
        }
        state.error = null
      })
      .addCase(deleteTask.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })

    // Update Task Status
    builder
      .addCase(updateTaskStatus.pending, (state) => {
        state.error = null
      })
      .addCase(updateTaskStatus.fulfilled, (state, action) => {
        const index = state.tasks.findIndex(task => task.id === action.payload.id)
        if (index !== -1) {
          state.tasks[index] = action.payload
        }
        if (state.currentTask?.id === action.payload.id) {
          state.currentTask = action.payload
        }
        state.error = null
      })
      .addCase(updateTaskStatus.rejected, (state, action) => {
        state.error = action.payload as string
      })
  },
})

export const {
  setFilters,
  clearFilters,
  setCurrentTask,
  clearCurrentTask,
  updateTaskInList,
  removeTaskFromList,
  addTaskToList,
  setPagination,
  clearError,
} = tasksSlice.actions

export default tasksSlice.reducer

// Selectors
export const selectTasks = (state: { tasks: TasksState }) => state.tasks.tasks
export const selectCurrentTask = (state: { tasks: TasksState }) => state.tasks.currentTask
export const selectTasksFilters = (state: { tasks: TasksState }) => state.tasks.filters
export const selectTasksLoading = (state: { tasks: TasksState }) => state.tasks.loading
export const selectTasksError = (state: { tasks: TasksState }) => state.tasks.error
export const selectTasksPagination = (state: { tasks: TasksState }) => state.tasks.pagination

// Memoized selectors
export const selectTasksByStatus = (status: Task['status']) => (state: { tasks: TasksState }) =>
  state.tasks.tasks.filter(task => task.status === status)

export const selectTasksByPriority = (priority: Task['priority']) => (state: { tasks: TasksState }) =>
  state.tasks.tasks.filter(task => task.priority === priority)

export const selectTasksByProject = (projectId: string) => (state: { tasks: TasksState }) =>
  state.tasks.tasks.filter(task => task.projectId === projectId)

export const selectFilteredTasks = (state: { tasks: TasksState }) => {
  const { tasks, filters } = state.tasks
  return tasks.filter(task => {
    if (filters.status && task.status !== filters.status) return false
    if (filters.priority && task.priority !== filters.priority) return false
    if (filters.projectId && task.projectId !== filters.projectId) return false
    if (filters.assigneeId && task.assigneeId !== filters.assigneeId) return false
    if (filters.tag && task.tag !== filters.tag) return false
    if (filters.search) {
      const searchTerm = filters.search.toLowerCase()
      return (
        task.title.toLowerCase().includes(searchTerm) ||
        (task.description && task.description.toLowerCase().includes(searchTerm))
      )
    }
    return true
  })
}