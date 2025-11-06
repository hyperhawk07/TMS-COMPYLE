import { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { getCurrentUser } from '../store/slices/authSlice'

export const useAuthInitializer = () => {
  const dispatch = useDispatch()

  useEffect(() => {
    const token = localStorage.getItem('accessToken')
    if (token) {
      dispatch(getCurrentUser())
    }
  }, [dispatch])
}