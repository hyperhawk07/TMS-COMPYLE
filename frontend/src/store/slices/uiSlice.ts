import { createSlice, PayloadAction } from '@reduxjs/toolkit'

interface UIState {
  sidebarOpen: boolean
  theme: 'light' | 'dark'
  loading: Record<string, boolean>
  notifications: Array<{
    id: string
    type: 'success' | 'error' | 'warning' | 'info'
    title: string
    message?: string
    timestamp: number
  }>
  modals: Record<string, boolean>
  currentPage: string
  breadcrumbs: Array<{
    label: string
    path?: string
  }>
}

const initialState: UIState = {
  sidebarOpen: true,
  theme: 'light',
  loading: {},
  notifications: [],
  modals: {},
  currentPage: '',
  breadcrumbs: [],
}

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    toggleSidebar: (state) => {
      state.sidebarOpen = !state.sidebarOpen
    },
    setSidebarOpen: (state, action: PayloadAction<boolean>) => {
      state.sidebarOpen = action.payload
    },
    setTheme: (state, action: PayloadAction<'light' | 'dark'>) => {
      state.theme = action.payload
    },
    setLoading: (state, action: PayloadAction<{ key: string; isLoading: boolean }>) => {
      const { key, isLoading } = action.payload
      state.loading[key] = isLoading
    },
    clearLoading: (state, action: PayloadAction<string>) => {
      delete state.loading[action.payload]
    },
    addNotification: (state, action: PayloadAction<{
      id: string
      type: 'success' | 'error' | 'warning' | 'info'
      title: string
      message?: string
    }>) => {
      state.notifications.unshift({
        ...action.payload,
        timestamp: Date.now(),
      })
      // Keep only last 50 notifications
      if (state.notifications.length > 50) {
        state.notifications = state.notifications.slice(0, 50)
      }
    },
    removeNotification: (state, action: PayloadAction<string>) => {
      state.notifications = state.notifications.filter(n => n.id !== action.payload)
    },
    clearNotifications: (state) => {
      state.notifications = []
    },
    openModal: (state, action: PayloadAction<string>) => {
      state.modals[action.payload] = true
    },
    closeModal: (state, action: PayloadAction<string>) => {
      state.modals[action.payload] = false
    },
    closeAllModals: (state) => {
      state.modals = {}
    },
    setCurrentPage: (state, action: PayloadAction<string>) => {
      state.currentPage = action.payload
    },
    setBreadcrumbs: (state, action: PayloadAction<Array<{ label: string; path?: string }>>) => {
      state.breadcrumbs = action.payload
    },
    addBreadcrumb: (state, action: PayloadAction<{ label: string; path?: string }>) => {
      state.breadcrumbs.push(action.payload)
    },
  },
})

export const {
  toggleSidebar,
  setSidebarOpen,
  setTheme,
  setLoading,
  clearLoading,
  addNotification,
  removeNotification,
  clearNotifications,
  openModal,
  closeModal,
  closeAllModals,
  setCurrentPage,
  setBreadcrumbs,
  addBreadcrumb,
} = uiSlice.actions

export default uiSlice.reducer

// Selectors
export const selectUI = (state: { ui: UIState }) => state.ui
export const selectSidebarOpen = (state: { ui: UIState }) => state.ui.sidebarOpen
export const selectTheme = (state: { ui: UIState }) => state.ui.theme
export const selectLoading = (state: { ui: UIState }) => state.ui.loading
export const selectNotifications = (state: { ui: UIState }) => state.ui.notifications
export const selectModals = (state: { ui: UIState }) => state.ui.modals
export const selectCurrentPage = (state: { ui: UIState }) => state.ui.currentPage
export const selectBreadcrumbs = (state: { ui: UIState }) => state.ui.breadcrumbs

// Memoized selectors for specific loading states
export const selectIsLoading = (key: string) => (state: { ui: UIState }) => state.ui.loading[key] || false
export const selectIsModalOpen = (modal: string) => (state: { ui: UIState }) => state.ui.modals[modal] || false