import { useEffect, useMemo, useState } from 'react'
import { NavLink, useLocation, useNavigate } from 'react-router-dom'
import { getCurrentUser, signOut } from '../lib/mockAuth'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [user, setUser] = useState(getCurrentUser())
  const [unread, setUnread] = useState(0)
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    setUser(getCurrentUser())
    const notif = JSON.parse(localStorage.getItem('notifications') || '[]')
    setUnread(notif.filter(n => !n.read).length)
  }, [location])

  const linkClass = ({ isActive }) =>
    `px-3 py-2 rounded hover:bg-gray-100 ${isActive ? 'text-blue-600 font-semibold' : 'text-gray-700'}`

  return (
    <header className="border-b bg-white">
      <nav className="max-w-7xl mx-auto px-4 h-14 flex items-center justify-between" aria-label="Primary">
        {/* Left: Logo */}
        <button className="font-bold text-green-700" onClick={() => navigate('/')} aria-label="Go Home">
          🌾 Agri-Connect
        </button>

        {/* Center: primary links */}
        <div className="hidden md:flex gap-2" role="menubar">
          <NavLink to="/" className={linkClass}>Home</NavLink>
          <NavLink to="/browse" className={linkClass}>Browse</NavLink>
          <NavLink to="/news" className={linkClass}>News</NavLink>
        </div>

        {/* Right: role-aware */}
        <div className="flex items-center gap-3">
          <NavLink to="/browse" className={linkClass}>Browse</NavLink>

          {user && (
            <div className="relative">
              <button
                className="px-3 py-2 rounded hover:bg-gray-100"
                aria-haspopup="true"
                aria-expanded={open}
                onClick={() => setOpen(v => !v)}
              >
                Dashboard ▾
              </button>
              {open && (
                <div className="absolute right-0 mt-2 w-48 bg-white border rounded shadow" role="menu">
                  <button className="block w-full text-left px-3 py-2 hover:bg-gray-50" onClick={() => navigate('/dashboard')}>My Dashboard</button>
                  <button className="block w-full text-left px-3 py-2 hover:bg-gray-50" onClick={() => navigate('/profile')}>Profile</button>
                  <button className="block w-full text-left px-3 py-2 hover:bg-gray-50" onClick={() => { signOut(); navigate('/signin') }}>Sign Out</button>
                </div>
              )}
            </div>
          )}

          <NavLink to="/cart" className={linkClass} aria-label="Cart">🛒</NavLink>
          <button className="relative px-3 py-2 rounded hover:bg-gray-100" onClick={() => navigate('/dashboard/buyer') } aria-label="Notifications">
            🔔
            {unread > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-600 text-white text-xs rounded-full px-1">{unread}</span>
            )}
          </button>

          {!user ? (
            <NavLink to="/signin" className="px-3 py-2 bg-blue-600 text-white rounded">Sign In</NavLink>
          ) : (
            <NavLink to="/profile" className={linkClass} aria-label="User menu">👤</NavLink>
          )}

          {/* Mobile hamburger */}
          <button className="md:hidden px-3 py-2 border rounded" aria-label="Open menu" aria-controls="mobile-drawer" aria-expanded={open} onClick={() => setOpen(v => !v)}>☰</button>
        </div>
      </nav>

      {/* Accessible drawer */}
      <div id="mobile-drawer" className={`md:hidden ${open ? 'block' : 'hidden'} border-t`}>
        <div className="px-4 py-2 flex flex-col">
          <NavLink to="/" className={linkClass} onClick={() => setOpen(false)}>Home</NavLink>
          <NavLink to="/browse" className={linkClass} onClick={() => setOpen(false)}>Browse</NavLink>
          <NavLink to="/news" className={linkClass} onClick={() => setOpen(false)}>News</NavLink>
          {!user ? (
            <NavLink to="/signin" className="mt-2 px-3 py-2 bg-blue-600 text-white rounded" onClick={() => setOpen(false)}>Sign In</NavLink>
          ) : (
            <>
              <NavLink to="/dashboard" className={linkClass} onClick={() => setOpen(false)}>Dashboard</NavLink>
              <NavLink to="/cart" className={linkClass} onClick={() => setOpen(false)}>Cart</NavLink>
              <NavLink to="/profile" className={linkClass} onClick={() => setOpen(false)}>Profile</NavLink>
            </>
          )}
        </div>
      </div>
    </header>
  )
}
