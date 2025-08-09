import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AuthAPI } from '../services/api'
import { useAuth } from '../context/AuthContext'

export default function Signup(){
  const [name,setName]=useState('')
  const [email,setEmail]=useState('')
  const [role,setRole]=useState<'ADMIN'|'CUSTOMER'>('CUSTOMER')
  const {login}=useAuth()
  const nav=useNavigate()
  const [err,setErr]=useState<string|null>(null)
  const handle=async(e:React.FormEvent)=>{
    e.preventDefault()
    try{
      const user=await AuthAPI.signup(name,email,role)
      login(user)
      nav('/')
    }catch(e:any){setErr(e.message)}
  }
  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-xl font-bold mb-4">Sign up</h2>
      <form onSubmit={handle} className="flex flex-col gap-3">
        <input value={name} onChange={e=>setName(e.target.value)} placeholder="Full name" className="border p-2 rounded" />
        <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" className="border p-2 rounded" />
        <select value={role} onChange={e=>setRole(e.target.value as any)} className="border p-2 rounded">
          <option value="CUSTOMER">Customer</option>
          <option value="ADMIN">Admin</option>
        </select>
        {err && <div className="text-red-500">{err}</div>}
        <button className="bg-green-600 text-white px-4 py-2 rounded">Create account</button>
      </form>
    </div>
  )
}
