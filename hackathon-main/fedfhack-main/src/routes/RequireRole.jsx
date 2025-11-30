import { Navigate, useLocation } from 'react-router-dom'
import { getCurrentUser } from '../lib/mockAuth'

export default function RequireRole({ role, children }) {
  const location = useLocation()
  const user = getCurrentUser()
  if (!user) {
    return <Navigate to="/signin" replace state={{ from: location }} />
  }
  if (user.role !== role) {
    return (
      <div className="p-6">
        <h2 className="text-xl font-semibold">Access Denied</h2>
        <p className="mt-2">You are signed in as <strong>{user.role}</strong>. This page is restricted to <strong>{role}</strong> users.</p>
        <a href="/dashboard" className="inline-block mt-4 px-4 py-2 bg-blue-600 text-white rounded">Go to my dashboard</a>
      </div>
    )
  }
  return children
}
