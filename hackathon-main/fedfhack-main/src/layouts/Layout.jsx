import { Outlet } from 'react-router-dom'
import Navbar from '../components/Navbar'

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <footer className="border-t p-4 text-center text-sm text-gray-500">© 2025 Agri-Connect (Demo)</footer>
    </div>
  )
}
