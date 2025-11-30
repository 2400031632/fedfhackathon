import { NavLink } from 'react-router-dom'
import { getCurrentUser } from '../lib/mockAuth'

export default function Sidebar() {
  const user = getCurrentUser()
  const role = user?.role
  const linkClass = ({ isActive }) => `block px-3 py-2 rounded ${isActive ? 'bg-blue-50 text-blue-700' : 'hover:bg-gray-50'}`

  return (
    <div className="p-3">
      <h3 className="text-sm text-gray-500 mb-2">{role ? role.toUpperCase() : 'GUEST'}</h3>
      <nav className="space-y-1">
        <NavLink to="/dashboard" className={linkClass}>Overview</NavLink>
        {role === 'buyer' && (
          <>
            <NavLink to="/dashboard/buyer" className={linkClass}>Buyer Dashboard</NavLink>
            <NavLink to="/orders" className={linkClass}>Orders</NavLink>
            <NavLink to="/cart" className={linkClass}>Cart</NavLink>
          </>
        )}
        {role === 'farmer' && (
          <>
            <NavLink to="/dashboard/farmer" className={linkClass}>Farmer Dashboard</NavLink>
            <NavLink to="/dashboard/farmer/products" className={linkClass}>My Products</NavLink>
            <NavLink to="/dashboard/farmer/orders" className={linkClass}>Orders</NavLink>
          </>
        )}
        {role === 'admin' && (
          <>
            <NavLink to="/dashboard/admin" className={linkClass}>Admin Dashboard</NavLink>
            <NavLink to="/dashboard/admin/users" className={linkClass}>Users</NavLink>
            <NavLink to="/dashboard/admin/products" className={linkClass}>Products</NavLink>
            <NavLink to="/dashboard/admin/reports" className={linkClass}>Reports</NavLink>
          </>
        )}
      </nav>
    </div>
  )
}
