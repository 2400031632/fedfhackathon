import { Outlet } from 'react-router-dom'
import Breadcrumbs from '../components/Breadcrumbs'
import Sidebar from '../components/Sidebar'

export default function DashboardLayout() {
  return (
    <div className="min-h-screen grid grid-cols-12">
      <aside className="col-span-12 md:col-span-3 lg:col-span-2 border-r">
        <Sidebar />
      </aside>
      <section className="col-span-12 md:col-span-9 lg:col-span-10">
        <div className="border-b p-3 bg-gray-50">
          <Breadcrumbs />
        </div>
        <div className="p-4">
          <Outlet />
        </div>
      </section>
    </div>
  )
}
