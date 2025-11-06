import { configureStore } from '@reduxjs/toolkit'
import { useDispatch, useSelector, TypedUseSelectorHook } from 'react-redux'

import authReducer from './slices/authSlice'
import uiReducer from './slices/uiSlice'
import tasksReducer from './slices/tasksSlice'
import projectsReducer from './slices/projectsSlice'
import teamsReducer from './slices/teamsSlice'
import meetingsReducer from './slices/meetingsSlice'
import notificationsReducer from './slices/notificationsSlice'
import filesReducer from './slices/filesSlice'

export const store = configureStore({
  reducer: {
    auth: authReducer,
    ui: uiReducer,
    tasks: tasksReducer,
    projects: projectsReducer,
    teams: teamsReducer,
    meetings: meetingsReducer,
    notifications: notificationsReducer,
    files: filesReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST', 'persist/REHYDRATE'],
        ignoredPaths: ['register', 'rehydrate'],
      },
    }),
  devTools: process.env.NODE_ENV !== 'production',
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch

// Typed hooks
export const useAppDispatch = () => useDispatch<AppDispatch>()
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector

export default store