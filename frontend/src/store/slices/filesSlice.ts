import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit'
import { File } from '@tms/shared'
import filesService from '../../services/filesService'

interface FilesState {
  files: File[]
  currentFile: File | null
  loading: boolean
  error: string | null
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}

const initialState: FilesState = {
  files: [],
  currentFile: null,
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
export const fetchFiles = createAsyncThunk(
  'files/fetchFiles',
  async (params: { page?: number; limit?: number; contextType?: string; contextId?: string }, { rejectWithValue }) => {
    try {
      const response = await filesService.getFiles(params)
      return response
    } catch (error: any) {
      return rejectWithValue(error.message || 'Failed to fetch files')
    }
  }
)

export const uploadFile = createAsyncThunk(
  'files/uploadFile',
  async (fileData: FormData, { rejectWithValue }) => {
    try {
      const response = await filesService.uploadFile(fileData)
      return response
    } catch (error: any) {
      return rejectWithValue(error.message || 'Failed to upload file')
    }
  }
)

const filesSlice = createSlice({
  name: 'files',
  initialState,
  reducers: {
    setCurrentFile: (state, action: PayloadAction<File | null>) => {
      state.currentFile = action.payload
    },
    clearCurrentFile: (state) => {
      state.currentFile = null
    },
    addFileToList: (state, action: PayloadAction<File>) => {
      state.files.unshift(action.payload)
    },
    updateFileInList: (state, action: PayloadAction<File>) => {
      const index = state.files.findIndex(file => file.id === action.payload.id)
      if (index !== -1) {
        state.files[index] = action.payload
      }
    },
    removeFileFromList: (state, action: PayloadAction<string>) => {
      state.files = state.files.filter(file => file.id !== action.payload)
    },
    setPagination: (state, action: PayloadAction<Partial<FilesState['pagination']>>) => {
      state.pagination = { ...state.pagination, ...action.payload }
    },
    clearError: (state) => {
      state.error = null
    },
  },
  extraReducers: (builder) => {
    // Fetch Files
    builder
      .addCase(fetchFiles.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchFiles.fulfilled, (state, action) => {
        state.loading = false
        state.files = action.payload.data
        state.pagination = action.payload.pagination
        state.error = null
      })
      .addCase(fetchFiles.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })

    // Upload File
    builder
      .addCase(uploadFile.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(uploadFile.fulfilled, (state, action) => {
        state.loading = false
        state.files.unshift(action.payload)
        state.error = null
      })
      .addCase(uploadFile.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })
  },
})

export const {
  setCurrentFile,
  clearCurrentFile,
  addFileToList,
  updateFileInList,
  removeFileFromList,
  setPagination,
  clearError,
} = filesSlice.actions

export default filesSlice.reducer

// Selectors
export const selectFiles = (state: { files: FilesState }) => state.files.files
export const selectCurrentFile = (state: { files: FilesState }) => state.files.currentFile
export const selectFilesLoading = (state: { files: FilesState }) => state.files.loading
export const selectFilesError = (state: { files: FilesState }) => state.files.error
export const selectFilesPagination = (state: { files: FilesState }) => state.files.pagination

// Memoized selectors
export const selectFilesByContext = (contextType: string, contextId?: string) => (state: { files: FilesState }) =>
  state.files.files.filter(file =>
    file.contextType === contextType && (!contextId || file.contextId === contextId)
  )

export const selectFilesByVisibility = (visibility: File['visibility']) => (state: { files: FilesState }) =>
  state.files.files.filter(file => file.visibility === visibility)