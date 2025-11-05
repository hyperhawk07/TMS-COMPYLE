import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit'
import { Team } from '@tms/shared'
import teamsService from '../../services/teamsService'

interface TeamsState {
  teams: Team[]
  currentTeam: Team | null
  loading: boolean
  error: string | null
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}

const initialState: TeamsState = {
  teams: [],
  currentTeam: null,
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
export const fetchTeams = createAsyncThunk(
  'teams/fetchTeams',
  async (params: { page?: number; limit?: number }, { rejectWithValue }) => {
    try {
      const response = await teamsService.getTeams(params)
      return response
    } catch (error: any) {
      return rejectWithValue(error.message || 'Failed to fetch teams')
    }
  }
)

export const fetchTeamById = createAsyncThunk(
  'teams/fetchTeamById',
  async (teamId: string, { rejectWithValue }) => {
    try {
      const team = await teamsService.getTeamById(teamId)
      return team
    } catch (error: any) {
      return rejectWithValue(error.message || 'Failed to fetch team')
    }
  }
)

const teamsSlice = createSlice({
  name: 'teams',
  initialState,
  reducers: {
    setCurrentTeam: (state, action: PayloadAction<Team | null>) => {
      state.currentTeam = action.payload
    },
    clearCurrentTeam: (state) => {
      state.currentTeam = null
    },
    updateTeamInList: (state, action: PayloadAction<Team>) => {
      const index = state.teams.findIndex(team => team.id === action.payload.id)
      if (index !== -1) {
        state.teams[index] = action.payload
      }
    },
    setPagination: (state, action: PayloadAction<Partial<TeamsState['pagination']>>) => {
      state.pagination = { ...state.pagination, ...action.payload }
    },
    clearError: (state) => {
      state.error = null
    },
  },
  extraReducers: (builder) => {
    // Fetch Teams
    builder
      .addCase(fetchTeams.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchTeams.fulfilled, (state, action) => {
        state.loading = false
        state.teams = action.payload.data
        state.pagination = action.payload.pagination
        state.error = null
      })
      .addCase(fetchTeams.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })

    // Fetch Team by ID
    builder
      .addCase(fetchTeamById.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchTeamById.fulfilled, (state, action) => {
        state.loading = false
        state.currentTeam = action.payload
        state.error = null
      })
      .addCase(fetchTeamById.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })
  },
})

export const {
  setCurrentTeam,
  clearCurrentTeam,
  updateTeamInList,
  setPagination,
  clearError,
} = teamsSlice.actions

export default teamsSlice.reducer

// Selectors
export const selectTeams = (state: { teams: TeamsState }) => state.teams.teams
export const selectCurrentTeam = (state: { teams: TeamsState }) => state.teams.currentTeam
export const selectTeamsLoading = (state: { teams: TeamsState }) => state.teams.loading
export const selectTeamsError = (state: { teams: TeamsState }) => state.teams.error
export const selectTeamsPagination = (state: { teams: TeamsState }) => state.teams.pagination

// Memoized selectors
export const selectTeamsByProject = (projectId: string) => (state: { teams: TeamsState }) =>
  state.teams.teams.filter(team => team.projectId === projectId)