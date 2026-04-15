import type { ReactNode } from 'react'
import { Navigate, Routes, Route } from 'react-router-dom'
import LandingPage from './pages/LandingPage'
import Login from './pages/Login'
import Register from './pages/Register'
import RestaurantDashboard from './pages/RestaurantDashboard'
import ClientDashboard from './pages/ClientDashboard'
import { useAuth } from './context/AuthContext'
// @ts-ignore: CSS imports are handled by the bundler
import './index.css'

function ProtectedRoute({ children, role }: { children: ReactNode; role?: string }) {
  const { user, isAuthenticated } = useAuth()

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  if (role && user?.role !== role) {
    return <Navigate to={user?.role === 'RESTAURANT' ? '/restaurant-dashboard' : '/client-dashboard'} replace />
  }

  return children
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route
        path="/client-dashboard"
        element={
          <ProtectedRoute role="CLIENT">
            <ClientDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/restaurant-dashboard"
        element={
          <ProtectedRoute role="RESTAURANT">
            <RestaurantDashboard />
          </ProtectedRoute>
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App
