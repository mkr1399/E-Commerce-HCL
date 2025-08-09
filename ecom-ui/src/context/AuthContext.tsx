import React, { createContext, useContext, useEffect, useState } from 'react'
import { User } from '../types'

type AuthState = { user: User | null; login: (u: User) => void; logout: () => void }

const AuthContext = createContext<AuthState | undefined>(undefined)

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    const raw = localStorage.getItem('ecom_current_user')
    return raw ? JSON.parse(raw) : null
  })

  useEffect(() => {
    if (user) localStorage.setItem('ecom_current_user', JSON.stringify(user))
    else localStorage.removeItem('ecom_current_user')
  }, [user])

  const login = (u: User) => setUser(u)
  const logout = () => setUser(null)

  return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>
}

export const useAuth = () => {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
