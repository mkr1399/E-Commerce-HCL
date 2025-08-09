import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Home from './pages/Home'
import Login from './pages/Login'
import Signup from './pages/Signup'
import ProductDetail from './pages/ProductDetail'
import CartPage from './pages/Cart'
import Checkout from './pages/Checkout'
import AdminDashboard from './pages/admin/AdminDashboard'
import { AuthProvider, useAuth } from './context/AuthContext'
import Navbar from './components/Navbar'
import './index.css'


function Protected({ children, role }: { children: React.ReactNode; role?: 'ADMIN' | 'CUSTOMER' }) {
  const { user } = useAuth()
  if (!user) return <Navigate to="/login" replace />
  if (role && user.role !== role) return <Navigate to="/" replace />
  return <>{children}</>
}

export default function App() {
  return (
    <AuthProvider>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="container mx-auto p-4 flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/cart" element={<Protected><CartPage /></Protected>} />
            <Route path="/checkout" element={<Protected><Checkout /></Protected>} />
            <Route path="/admin/*" element={<Protected role="ADMIN"><AdminDashboard /></Protected>} />
          </Routes>
        </main>
      </div>
    </AuthProvider>
  )
}

