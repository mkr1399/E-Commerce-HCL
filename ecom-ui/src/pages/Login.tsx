import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AuthAPI } from '../services/api'
import { useAuth } from '../context/AuthContext'

export default function Login() {
  const [email, setEmail] = useState('')
  const { login } = useAuth()
  const nav = useNavigate()
  const [err, setErr] = useState<string | null>(null)
  const handle = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const user = await AuthAPI.login(email)
      login(user)
      nav('/')
    } catch (e:any) { setErr(e.message) }
  }
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 to-indigo-200">
      <div className="w-full max-w-md bg-white/90 p-8 rounded-2xl shadow-xl border border-blue-100">
        <h2 className="text-3xl font-extrabold text-center text-blue-700 mb-6">Login</h2>
        <form onSubmit={handle} className="flex flex-col gap-5">
          <input
            value={email}
            onChange={e=>setEmail(e.target.value)}
            placeholder="Email"
            className="border border-blue-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 p-3 rounded-lg outline-none transition"
            type="email"
            autoComplete="email"
            required
          />
          {err && <div className="text-red-500 text-center text-sm">{err}</div>}
          <button
            className="bg-gradient-to-r from-blue-600 to-indigo-500 hover:from-blue-700 hover:to-indigo-600 text-white font-semibold px-6 py-3 rounded-lg shadow transition"
            type="submit"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  )
}