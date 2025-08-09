import React, { useEffect, useState } from 'react'
import { Product } from '../../types'
import { ProductAPI } from '../../services/api'

export default function ProductManager(){
  const [products, setProducts] = useState<Product[]>([])
  const [name, setName] = useState('')
  const [price, setPrice] = useState<number>(0)
  useEffect(()=>{ ProductAPI.list().then(setProducts) },[])
  const create = async ()=>{
    const p = await ProductAPI.create({ name, price, description: '', stock: 0 })
    setProducts(prev => [...prev, p])
    setName(''); setPrice(0)
  }
  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Manage Products</h2>
      <div className="bg-white p-4 rounded shadow mb-4">
        <input value={name} onChange={e=>setName(e.target.value)} placeholder="Name" className="border p-2 rounded w-full mb-2" />
        <input type="number" value={price} onChange={e=>setPrice(Number(e.target.value))} placeholder="Price" className="border p-2 rounded w-full mb-2" />
        <button onClick={create} className="bg-green-600 text-white px-3 py-1 rounded">Create</button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {products.map(p=> (
          <div key={p.id} className="bg-white p-3 rounded shadow">
            <div className="font-semibold">{p.name}</div>
            <div>${p.price.toFixed(2)}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
