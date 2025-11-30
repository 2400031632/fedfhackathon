import { lazy, Suspense, useEffect } from 'react'
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom'
import Layout from '../layouts/Layout'
import DashboardLayout from '../layouts/DashboardLayout'
import RequireAuth from './RequireAuth'
import RequireRole from './RequireRole'
import { seedIfDemo } from '../tools/demoSeed'

// Pages (lazy for perf)
const Home = lazy(() => import('../pages/Home'))
const Browse = lazy(() => import('../pages/Browse'))
const ProductDetail = lazy(() => import('../pages/ProductDetail'))
const News = lazy(() => import('../pages/News'))
const SignIn = lazy(() => import('../pages/SignIn'))
const SignUp = lazy(() => import('../pages/SignUp'))
const Orders = lazy(() => import('../pages/Orders'))
const Profile = lazy(() => import('../pages/Profile'))
const Cart = lazy(() => import('../pages/Cart'))

// Dashboards
const BuyerDashboard = lazy(() => import('../pages/dashboard/BuyerDashboard'))
const FarmerDashboard = lazy(() => import('../pages/dashboard/FarmerDashboard'))
const AdminDashboard = lazy(() => import('../pages/dashboard/AdminDashboard'))
const AdminUsers = lazy(() => import('../pages/dashboard/AdminUsers'))
const AdminProducts = lazy(() => import('../pages/dashboard/AdminProducts'))
const AdminReports = lazy(() => import('../pages/dashboard/AdminReports'))
const FarmerProducts = lazy(() => import('../pages/dashboard/FarmerProducts'))
const FarmerOrders = lazy(() => import('../pages/dashboard/FarmerOrders'))

function DemoSeedBoot() {
  const location = useLocation()
  useEffect(() => {
    seedIfDemo()
  }, [])
  return null
}

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Suspense fallback={<div className="p-6">Loading…</div>}>
        <DemoSeedBoot />
        <Routes>
          {/* Public routes */}
          <Route element={<Layout />}> 
            <Route path="/" element={<Home />} />
            <Route path="/browse" element={<Browse />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/news" element={<News />} />
            <Route path="/signin" element={<SignIn />} />
            <Route path="/signup" element={<SignUp />} />
            <Route path="/forgot" element={<div className="p-6">Password recovery (demo)</div>} />
            <Route path="/reset" element={<div className="p-6">Reset password (demo)</div>} />

            {/* Buyer related public/semiprotected */}
            <Route path="/cart" element={<Cart />} />
          </Route>

          {/* Protected routes */}
          <Route 
            path="/dashboard"
            element={
              <RequireAuth>
                <DashboardLayout />
              </RequireAuth>
            }
          >
            {/* Role redirect for /dashboard root */}
            <Route index element={<DashboardRedirectByRole />} />

            {/* Buyer */}
            <Route 
              path="buyer" 
              element={<RequireRole role="buyer"><BuyerDashboard /></RequireRole>} 
            />
            <Route 
              path="buyer/orders" 
              element={<RequireRole role="buyer"><Orders /></RequireRole>} 
            />

            {/* Farmer */}
            <Route 
              path="farmer" 
              element={<RequireRole role="farmer"><FarmerDashboard /></RequireRole>} 
            />
            <Route 
              path="farmer/products" 
              element={<RequireRole role="farmer"><FarmerProducts /></RequireRole>} 
            />
            <Route 
              path="farmer/orders" 
              element={<RequireRole role="farmer"><FarmerOrders /></RequireRole>} 
            />

            {/* Admin */}
            <Route 
              path="admin" 
              element={<RequireRole role="admin"><AdminDashboard /></RequireRole>} 
            />
            <Route 
              path="admin/users" 
              element={<RequireRole role="admin"><AdminUsers /></RequireRole>} 
            />
            <Route 
              path="admin/products" 
              element={<RequireRole role="admin"><AdminProducts /></RequireRole>} 
            />
            <Route 
              path="admin/reports" 
              element={<RequireRole role="admin"><AdminReports /></RequireRole>} 
            />
          </Route>

          {/* Additional standalone protected routes */}
          <Route 
            path="/orders" 
            element={<RequireAuth><Orders /></RequireAuth>} 
          />
          <Route 
            path="/profile" 
            element={<RequireAuth><Profile /></RequireAuth>} 
          />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  )
}

import { getCurrentUser } from '../lib/mockAuth'
function DashboardRedirectByRole() {
  const user = getCurrentUser()
  if (!user) return <Navigate to="/signin" replace />
  const role = user.role
  if (role === 'buyer') return <Navigate to="/dashboard/buyer" replace />
  if (role === 'farmer') return <Navigate to="/dashboard/farmer" replace />
  if (role === 'admin') return <Navigate to="/dashboard/admin" replace />
  return <Navigate to="/" replace />
}
