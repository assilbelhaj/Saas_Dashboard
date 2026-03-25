import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { FullScreenLoader } from '../ui/FullScreenLoader'

export function RequireAuth({ children }: { children: React.ReactNode }) {
  const { token, ready } = useAuth()
  const location = useLocation()

  if (!ready) return <FullScreenLoader />
  if (!token) return <Navigate to="/login" replace state={{ from: location.pathname }} />
  return children
}

