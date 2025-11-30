import { Navigate, useLocation } from 'react-router-dom'
import { getCurrentUser } from '../lib/mockAuth'

export default function RequireAuth({ children }) {
  const location = useLocation()
  const user = getCurrentUser()
  if (!user) {
    return <Navigate to="/signin" replace state={{ from: location }} />
  }
  return children
}
