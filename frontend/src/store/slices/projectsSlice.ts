import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit'
import { Project, ProjectFilters } from '@tms/shared'
import projectsService from '../../services/projectsService'

interface ProjectsState {
  projects: Project[]
  currentProject: Project | null
  filters: ProjectFilters
  loading: boolean
  error: string | null
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}

const initialState: ProjectsState = {
  projects: [],
  currentProject: null,
  filters: {
    status: undefined,
    priority: undefined,
    projectManagerId: undefined,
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
export const fetchProjects = createAsyncThunk(
  'projects/fetchProjects',
  async (params: { page?: number; limit?: number; filters?: ProjectFilters }, { rejectWithValue }) => {
    try {
      const response = await projectsService.getProjects(params)
      return response
    } catch (error: any) {
      return rejectWithValue(error.message || 'Failed to fetch projects')
    }
  }
)

export const fetchProjectById = createAsyncThunk(
  'projects/fetchProjectById',
  async (projectId: string, { rejectWithValue }) => {
    try {
      const project = await projectsService.getProjectById(projectId)
      return project
    } catch (error: any) {
      return rejectWithValue(error.message || 'Failed to fetch project')
    }
  }
)

const projectsSlice = createSlice({
  name: 'projects',
  initialState,
  reducers: {
    setFilters: (state, action: PayloadAction<Partial<ProjectFilters>>) => {
      state.filters = { ...state.filters, ...action.payload }
    },
    clearFilters: (state) => {
      state.filters = initialState.filters
    },
    setCurrentProject: (state, action: PayloadAction<Project | null>) => {
      state.currentProject = action.payload
    },
    clearCurrentProject: (state) => {
      state.currentProject = null
    },
    updateProjectInList: (state, action: PayloadAction<Project>) => {
      const index = state.projects.findIndex(project => project.id === action.payload.id)
      if (index !== -1) {
        state.projects[index] = action.payload
      }
    },
    setPagination: (state, action: PayloadAction<Partial<ProjectsState['pagination']>>) => {
      state.pagination = { ...state.pagination, ...action.payload }
    },
    clearError: (state) => {
      state.error = null
    },
  },
  extraReducers: (builder) => {
    // Fetch Projects
    builder
      .addCase(fetchProjects.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchProjects.fulfilled, (state, action) => {
        state.loading = false
        state.projects = action.payload.data
        state.pagination = action.payload.pagination
        state.error = null
      })
      .addCase(fetchProjects.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })

    // Fetch Project by ID
    builder
      .addCase(fetchProjectById.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchProjectById.fulfilled, (state, action) => {
        state.loading = false
        state.currentProject = action.payload
        state.error = null
      })
      .addCase(fetchProjectById.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })
  },
})

export const {
  setFilters,
  clearFilters,
  setCurrentProject,
  clearCurrentProject,
  updateProjectInList,
  setPagination,
  clearError,
} = projectsSlice.actions

export default projectsSlice.reducer

// Selectors
export const selectProjects = (state: { projects: ProjectsState }) => state.projects.projects
export const selectCurrentProject = (state: { projects: ProjectsState }) => state.projects.currentProject
export const selectProjectsFilters = (state: { projects: ProjectsState }) => state.projects.filters
export const selectProjectsLoading = (state: { projects: ProjectsState }) => state.projects.loading
export const selectProjectsError = (state: { projects: ProjectsState }) => state.projects.error
export const selectProjectsPagination = (state: { projects: ProjectsState }) => state.projects.pagination

// Memoized selectors
export const selectProjectsByStatus = (status: Project['status']) => (state: { projects: ProjectsState }) =>
  state.projects.projects.filter(project => project.status === status)

export const selectProjectsByPriority = (priority: Project['priority']) => (state: { projects: ProjectsState }) =>
  state.projects.projects.filter(project => project.priority === priority)

export const selectFilteredProjects = (state: { projects: ProjectsState }) => {
  const { projects, filters } = state.projects
  return projects.filter(project => {
    if (filters.status && project.status !== filters.status) return false
    if (filters.priority && project.priority !== filters.priority) return false
    if (filters.projectManagerId && project.projectManagerId !== filters.projectManagerId) return false
    if (filters.search) {
      const searchTerm = filters.search.toLowerCase()
      return (
        project.name.toLowerCase().includes(searchTerm) ||
        (project.description && project.description.toLowerCase().includes(searchTerm))
      )
    }
    return true
  })
}