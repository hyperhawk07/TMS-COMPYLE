import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit'
import { Meeting } from '@tms/shared'
import meetingsService from '../../services/meetingsService'

interface MeetingsState {
  meetings: Meeting[]
  currentMeeting: Meeting | null
  loading: boolean
  error: string | null
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}

const initialState: MeetingsState = {
  meetings: [],
  currentMeeting: null,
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
export const fetchMeetings = createAsyncThunk(
  'meetings/fetchMeetings',
  async (params: { page?: number; limit?: number; startDate?: string; endDate?: string }, { rejectWithValue }) => {
    try {
      const response = await meetingsService.getMeetings(params)
      return response
    } catch (error: any) {
      return rejectWithValue(error.message || 'Failed to fetch meetings')
    }
  }
)

export const fetchMeetingById = createAsyncThunk(
  'meetings/fetchMeetingById',
  async (meetingId: string, { rejectWithValue }) => {
    try {
      const meeting = await meetingsService.getMeetingById(meetingId)
      return meeting
    } catch (error: any) {
      return rejectWithValue(error.message || 'Failed to fetch meeting')
    }
  }
)

const meetingsSlice = createSlice({
  name: 'meetings',
  initialState,
  reducers: {
    setCurrentMeeting: (state, action: PayloadAction<Meeting | null>) => {
      state.currentMeeting = action.payload
    },
    clearCurrentMeeting: (state) => {
      state.currentMeeting = null
    },
    updateMeetingInList: (state, action: PayloadAction<Meeting>) => {
      const index = state.meetings.findIndex(meeting => meeting.id === action.payload.id)
      if (index !== -1) {
        state.meetings[index] = action.payload
      }
    },
    setPagination: (state, action: PayloadAction<Partial<MeetingsState['pagination']>>) => {
      state.pagination = { ...state.pagination, ...action.payload }
    },
    clearError: (state) => {
      state.error = null
    },
  },
  extraReducers: (builder) => {
    // Fetch Meetings
    builder
      .addCase(fetchMeetings.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchMeetings.fulfilled, (state, action) => {
        state.loading = false
        state.meetings = action.payload.data
        state.pagination = action.payload.pagination
        state.error = null
      })
      .addCase(fetchMeetings.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })

    // Fetch Meeting by ID
    builder
      .addCase(fetchMeetingById.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchMeetingById.fulfilled, (state, action) => {
        state.loading = false
        state.currentMeeting = action.payload
        state.error = null
      })
      .addCase(fetchMeetingById.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })
  },
})

export const {
  setCurrentMeeting,
  clearCurrentMeeting,
  updateMeetingInList,
  setPagination,
  clearError,
} = meetingsSlice.actions

export default meetingsSlice.reducer

// Selectors
export const selectMeetings = (state: { meetings: MeetingsState }) => state.meetings.meetings
export const selectCurrentMeeting = (state: { meetings: MeetingsState }) => state.meetings.currentMeeting
export const selectMeetingsLoading = (state: { meetings: MeetingsState }) => state.meetings.loading
export const selectMeetingsError = (state: { meetings: MeetingsState }) => state.meetings.error
export const selectMeetingsPagination = (state: { meetings: MeetingsState }) => state.meetings.pagination

// Memoized selectors
export const selectUpcomingMeetings = (state: { meetings: MeetingsState }) =>
  state.meetings.meetings
    .filter(meeting => meeting.status === 'scheduled' && new Date(meeting.startTime) > new Date())
    .sort((a, b) => new Date(a.startTime).getTime() - new Date(b.startTime).getTime())

export const selectTodayMeetings = (state: { meetings: MeetingsState }) => {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const tomorrow = new Date(today)
  tomorrow.setDate(tomorrow.getDate() + 1)

  return state.meetings.meetings
    .filter(meeting => {
      const meetingDate = new Date(meeting.startTime)
      return meetingDate >= today && meetingDate < tomorrow
    })
    .sort((a, b) => new Date(a.startTime).getTime() - new Date(b.startTime).getTime())
}