import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { Notification } from '@tms/shared'

interface NotificationsState {
  notifications: Notification[]
  unreadCount: number
  loading: boolean
}

const initialState: NotificationsState = {
  notifications: [],
  unreadCount: 0,
  loading: false,
}

const notificationsSlice = createSlice({
  name: 'notifications',
  initialState,
  reducers: {
    setNotifications: (state, action: PayloadAction<Notification[]>) => {
      state.notifications = action.payload
      state.unreadCount = action.payload.filter(n => !n.isRead).length
    },
    addNotification: (state, action: PayloadAction<Notification>) => {
      state.notifications.unshift(action.payload)
      if (!action.payload.isRead) {
        state.unreadCount += 1
      }
    },
    markAsRead: (state, action: PayloadAction<string>) => {
      const notification = state.notifications.find(n => n.id === action.payload)
      if (notification && !notification.isRead) {
        notification.isRead = true
        state.unreadCount = Math.max(0, state.unreadCount - 1)
      }
    },
    markAllAsRead: (state) => {
      state.notifications.forEach(notification => {
        notification.isRead = true
      })
      state.unreadCount = 0
    },
    removeNotification: (state, action: PayloadAction<string>) => {
      const index = state.notifications.findIndex(n => n.id === action.payload)
      if (index !== -1) {
        const notification = state.notifications[index]
        if (!notification.isRead) {
          state.unreadCount = Math.max(0, state.unreadCount - 1)
        }
        state.notifications.splice(index, 1)
      }
    },
    clearNotifications: (state) => {
      state.notifications = []
      state.unreadCount = 0
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload
    },
  },
})

export const {
  setNotifications,
  addNotification,
  markAsRead,
  markAllAsRead,
  removeNotification,
  clearNotifications,
  setLoading,
} = notificationsSlice.actions

export default notificationsSlice.reducer

// Selectors
export const selectNotifications = (state: { notifications: NotificationsState }) => state.notifications.notifications
export const selectUnreadCount = (state: { notifications: NotificationsState }) => state.notifications.unreadCount
export const selectNotificationsLoading = (state: { notifications: NotificationsState }) => state.notifications.loading

// Memoized selectors
export const selectUnreadNotifications = (state: { notifications: NotificationsState }) =>
  state.notifications.notifications.filter(n => !n.isRead)

export const selectRecentNotifications = (limit: number = 10) => (state: { notifications: NotificationsState }) =>
  state.notifications.notifications.slice(0, limit)