import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Navbar() {
  const { user, logout } = useAuth()
  const nav = useNavigate()
  return (
    <header className="bg-white shadow">
      <div className="container mx-auto p-4 flex justify-between items-center">
        <Link to="/" className="font-bold text-xl">Keep Learning</Link>
        <nav className="flex items-center gap-4">
          <Link to="/">Home</Link>
          <Link to="/cart">Cart</Link>
          {user ? (
            <>
              {user.role === 'ADMIN' && <Link to="/admin">Admin</Link>}
              <span className="px-3">{user.name}</span>
              <button
                onClick={() => { logout(); nav('/') }}
                className="bg-red-500 text-white px-3 py-1 rounded"
              >Logout</button>
            </>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/signup" className="bg-blue-500 text-white px-3 py-1 rounded">Sign up</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  )
}
