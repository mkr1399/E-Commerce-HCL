import React, { useEffect, useState } from 'react'
import { CartItem } from '../types'
import { CartAPI } from '../services/api'
import { useAuth } from '../context/AuthContext'
import { Link } from 'react-router-dom'

export default function CartPage(){
  const { user } = useAuth()
  const [items, setItems] = useState<CartItem[]>([])
  useEffect(()=>{ if(user) CartAPI.getCart(user.id).then(setItems) },[user])
  if(!user) return <div>Login to view cart</div>
  const total = items.reduce((s,i)=>s + i.product.price * i.quantity,0)
  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Your Cart</h2>
      <div className="space-y-3">
        {items.map(it=> (
          <div key={it.product.id} className="bg-white p-3 rounded shadow flex justify-between">
            <div>
              <div className="font-semibold">{it.product.name}</div>
              <div className="text-sm">Qty: {it.quantity}</div>
            </div>
            <div className="text-right">
              <div>${(it.product.price * it.quantity).toFixed(2)}</div>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-4 font-bold">Total: ${total.toFixed(2)}</div>
      <Link to="/checkout" className="inline-block mt-4 bg-green-600 text-white px-4 py-2 rounded">Checkout</Link>
    </div>
  )
}
